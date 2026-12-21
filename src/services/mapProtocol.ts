import {
  BrowserBlockCache,
  currentBounds,
  defaultDerivationRules,
  defaultOmProtocolSettings,
  getProtocolInstance,
  getRanges,
  LruBlockCache,
  omProtocol,
  updateCurrentBounds,
  type BlockCache,
  type Bounds,
  type OmProtocolSettings,
  type VariableDerivationRule,
} from '@openmeteo/weather-map-layer';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';

let registered = false;
let fetchPatched = false;

const OM_S3_PREFIX = 'https://openmeteo.s3.amazonaws.com/data_spatial/';

/**
 * AWS S3 serves .om files over HTTP/1.1 without Cache-Control headers.
 * With cache: 'default', Chromium serializes concurrent Range GETs to the same URL
 * due to HTTP cache entry write locking (~3.3x slower). Since WeatherMapLayerFileReader
 * already caches 64 KB blocks in LruBlockCache and HEAD metadata in backendPool,
 * bypassing the browser HTTP cache for .om files lets Range requests run in parallel.
 */
function patchOmRangeFetch(): void {
  if (fetchPatched || typeof globalThis.fetch !== 'function') return;
  const nativeFetch = globalThis.fetch.bind(globalThis);
  globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.href
          : typeof Request !== 'undefined' && input instanceof Request
            ? input.url
            : '';
    if (url.startsWith(OM_S3_PREFIX) && url.endsWith('.om') && (!init || init.cache === undefined)) {
      return nativeFetch(input, { ...init, cache: 'no-store' });
    }
    return nativeFetch(input, init);
  }) as typeof fetch;
  fetchPatched = true;
}

/**
 * Some Open-Meteo spatial models (notably ecmwf_ifs) store pressure_msl in Pascals
 * (~101300 Pa) while the color scale & contour intervals expect hPa (~940–1060 hPa).
 * Auto-detect Pa vs hPa from the first finite sample so both conventions render accurately.
 */
const pressurePaToHpaRule: VariableDerivationRule = {
  pattern: /^pressure_msl$/,
  provides: { directions: false, barbs: false },
  scaleFactor: 10,
  getSourceVars: ({ stored }) => (stored.has('pressure_msl') ? ['pressure_msl'] : null),
  process: ([raw]) => {
    let isPascal = false;
    for (let i = 0; i < raw.length; i++) {
      const v = raw[i];
      if (Number.isFinite(v)) {
        isPascal = v > 5000;
        break;
      }
    }
    if (!isPascal) {
      return { values: raw, directions: undefined };
    }
    const out = new Float32Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      out[i] = raw[i] * 0.01;
    }
    return { values: out, directions: undefined };
  },
};

/**
 * Custom breakpoint color scale for PM2.5 (µg/m³) aligned with WHO / European AQI thresholds
 * (CAMS Global spatial air quality layer).
 */
export const CUSTOM_OM_COLOR_SCALES: OmProtocolSettings['colorScales'] = {
  ...defaultOmProtocolSettings.colorScales,
  pm2_5: {
    type: 'breakpoint',
    unit: 'µg/m³',
    breakpoints: [0, 5, 10, 15, 20, 25, 35, 50, 75, 100, 150, 250],
    colors: {
      dark: [
        [46, 204, 113, 0.2],
        [71, 209, 108, 0.45],
        [136, 224, 92, 0.6],
        [208, 224, 72, 0.68],
        [244, 208, 63, 0.75],
        [245, 166, 35, 0.82],
        [242, 113, 33, 0.87],
        [231, 76, 60, 0.91],
        [192, 57, 43, 0.94],
        [155, 89, 182, 0.96],
        [118, 42, 150, 0.97],
        [74, 20, 96, 0.98],
      ],
      light: [
        [46, 204, 113, 0.16],
        [52, 199, 89, 0.4],
        [120, 208, 76, 0.56],
        [196, 208, 52, 0.65],
        [235, 192, 36, 0.74],
        [240, 148, 24, 0.8],
        [232, 98, 24, 0.86],
        [220, 58, 48, 0.9],
        [182, 42, 36, 0.93],
        [142, 68, 173, 0.95],
        [106, 32, 136, 0.96],
        [68, 16, 88, 0.98],
      ],
    },
  },
};

const OM_BLOCK_SIZE_BYTES = 262_144; // 256 KB: cuts HTTP/1.1 Range waves ~3x vs 64 KB

function createOmBlockCache(): BlockCache<string | bigint> {
  if (typeof caches !== 'undefined') {
    try {
      return new BrowserBlockCache({
        blockSize: OM_BLOCK_SIZE_BYTES,
        cacheName: 'weatherly-om-blocks-v1',
        memCacheTtlMs: 5 * 60 * 1000,
        maxBytes: 192 * 1024 * 1024,
        evictionFraction: 0.2,
        maxConcurrentFetches: 6,
      });
    } catch {
      // Fall back to in-memory LRU when Cache API is restricted
    }
  }
  return new LruBlockCache(OM_BLOCK_SIZE_BYTES, 256);
}

const OM_PROTOCOL_SETTINGS: OmProtocolSettings = {
  ...defaultOmProtocolSettings,
  maxStatesWithData: 8,
  colorScales: CUSTOM_OM_COLOR_SCALES,
  fileReaderConfig: {
    ...defaultOmProtocolSettings.fileReaderConfig,
    cache: createOmBlockCache(),
    derivationRules: [pressurePaToHpaRule, ...defaultDerivationRules],
  },
};

/**
 * Prefetches an .om file's variable blocks for the current viewport bounds into the
 * shared block cache (RAM + Cache API), so stepping to adjacent hours becomes near-instant.
 */
export async function prefetchOmVariable(
  omFileUrl: string,
  modelId: string,
  variable: string,
  signal?: AbortSignal
): Promise<void> {
  ensureOmProtocol();
  if (signal?.aborted) return;
  const instance = getProtocolInstance(OM_PROTOCOL_SETTINGS);
  const domain = instance.domainOptions.find((d) => d.value === modelId);
  const ranges = domain ? getRanges(domain.grid, currentBounds) : null;
  await instance.omFileReader.prefetchVariable(omFileUrl, variable, ranges, signal);
}

export function ensureOmProtocol(): void {
  if (registered) return;
  patchOmRangeFetch();
  maplibregl.setWorkerUrl(maplibreWorkerUrl);
  maplibregl.addProtocol('om', (params, abortController) =>
    omProtocol(params, abortController, OM_PROTOCOL_SETTINGS)
  );
  registered = true;
}

export function getBaseStyleUrl(theme: 'dark' | 'light'): string {
  return theme === 'dark'
    ? 'https://tiles.openfreemap.org/styles/dark'
    : 'https://tiles.openfreemap.org/styles/positron';
}

function isBoundsIncluded(inner: Bounds, outer: Bounds): boolean {
  return (
    inner[0] >= outer[0] &&
    inner[1] >= outer[1] &&
    inner[2] <= outer[2] &&
    inner[3] <= outer[3]
  );
}

/**
 * Normalizes a MapLibre viewport to a generously padded [west, south, east, north] bbox
 * suitable for @openmeteo/weather-map-layer's updateCurrentBounds/snapBounds so small
 * pans and zooms do not trigger repeated source reloads.
 */
function buildPaddedViewportBounds(map: maplibregl.Map): Bounds {
  const b = map.getBounds();
  const rawWest = b.getWest();
  const rawEast = b.getEast();
  const rawSouth = b.getSouth();
  const rawNorth = b.getNorth();

  const latSpan = Math.max(0.2, rawNorth - rawSouth);
  const latPad = Math.max(1.5, latSpan * 0.35);
  const south = Math.max(-85, rawSouth - latPad);
  const north = Math.min(85, rawNorth + latPad);

  const lonSpan = rawEast - rawWest;
  if (!Number.isFinite(lonSpan) || lonSpan <= 0 || lonSpan >= 340) {
    return [-180, south, 180, north];
  }

  const lonPad = Math.max(1.5, lonSpan * 0.35);
  const paddedWest = rawWest - lonPad;
  const paddedEast = rawEast + lonPad;
  if (paddedEast - paddedWest >= 350 || paddedWest < -180 || paddedEast > 180) {
    return [-180, south, 180, north];
  }

  return [paddedWest, south, paddedEast, north];
}

/**
 * Updates @openmeteo/weather-map-layer's active bounds to match the visible map area.
 * Returns true if the newly snapped bounds extend outside the previously loaded bounds,
 * signaling that weather tiles should refresh for the new viewport.
 */
export function syncOmBoundsFromMap(map: maplibregl.Map): boolean {
  const prev = currentBounds ? ([...currentBounds] as Bounds) : undefined;
  const nextRaw = buildPaddedViewportBounds(map);
  updateCurrentBounds(nextRaw);
  const next = currentBounds;
  if (!prev || !next) return true;
  return !isBoundsIncluded(next, prev);
}
