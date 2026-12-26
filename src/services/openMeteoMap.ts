import { deltaTimeHoursAt, getColorScale } from '@openmeteo/weather-map-layer';
import type * as maplibregl from 'maplibre-gl';
import { fmt, getActiveLanguage, LANGUAGE_META_MAP, t } from '../i18n';
import type { LanguageCode, MapLayerId, PressureUnit, WindUnit } from '../types/weather';
import { convertPressure, convertTemp, formatDecimal } from '../utils/format';
import { CUSTOM_OM_COLOR_SCALES } from './mapProtocol';

export interface SpatialModelManifest {
  modelId: string;
  baseUrl: string;
  referenceTime: string;
  validTimes: string[];
  variables: string[];
}

export interface MapLayerMeta {
  id: MapLayerId;
  label: string;
  variable: string;
  opacity: number;
  contours?: boolean;
  arrows?: boolean;
  attributionNote?: string;
}

const MAP_LAYER_SPECS: Array<Omit<MapLayerMeta, 'label'>> = [
  { id: 'precipitation', variable: 'precipitation', opacity: 0.78 },
  { id: 'temperature', variable: 'temperature_2m', opacity: 0.62 },
  { id: 'wind', variable: 'wind_speed_10m', opacity: 0.56, arrows: false },
  { id: 'pressure', variable: 'pressure_msl', opacity: 0.54, contours: true },
  { id: 'snow_depth', variable: 'snow_depth', opacity: 0.72 },
  { id: 'air_quality', variable: 'pm2_5', opacity: 0.68 },
];

export function getMapLayers(): MapLayerMeta[] {
  return MAP_LAYER_SPECS.map((spec) => ({
    ...spec,
    label: t.map.layers[spec.id],
  }));
}

export function getMapLayerMeta(layerId: MapLayerId): MapLayerMeta {
  const spec = MAP_LAYER_SPECS.find((l) => l.id === layerId) ?? MAP_LAYER_SPECS[0];
  return { ...spec, label: t.map.layers[spec.id] };
}

const PRIMARY_MODEL = {
  modelId: 'ecmwf_ifs',
  baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/ecmwf_ifs',
};

const SUPPLEMENTARY_MODELS = [
  {
    modelId: 'ecmwf_ifs025',
    baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/ecmwf_ifs025',
  },
  {
    modelId: 'ncep_gfs013',
    baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/ncep_gfs013',
  },
];

const AIR_QUALITY_MODELS = [
  {
    modelId: 'cams_global',
    baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/cams_global',
  },
];

const FALLBACK_MODELS = [
  {
    modelId: 'ecmwf_ifs025',
    baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/ecmwf_ifs025',
  },
  {
    modelId: 'ncep_gfs025',
    baseUrl: 'https://openmeteo.s3.amazonaws.com/data_spatial/ncep_gfs025',
  },
];

const MANIFEST_TTL_MS = 15 * 60 * 1000;
const MANIFEST_TIMEOUT_MS = 10_000;

let manifestCache: { expiresAt: number; manifests: SpatialModelManifest[] } | null = null;
let inFlightManifests: Promise<SpatialModelManifest[]> | null = null;
const inFlightSupplementary = new Map<string, Promise<SpatialModelManifest[]>>();

interface RawManifest {
  reference_time?: unknown;
  valid_times?: unknown;
  variables?: unknown;
}

async function fetchOneManifest(spec: { modelId: string; baseUrl: string }): Promise<SpatialModelManifest> {
  const ctrl = new AbortController();
  const timer = globalThis.setTimeout(() => ctrl.abort(), MANIFEST_TIMEOUT_MS);
  try {
    const res = await fetch(`${spec.baseUrl}/latest.json`, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as RawManifest;
    if (
      typeof json?.reference_time !== 'string' ||
      !Number.isFinite(Date.parse(json.reference_time)) ||
      !Array.isArray(json.valid_times) ||
      json.valid_times.length === 0 ||
      !json.valid_times.every((t) => typeof t === 'string') ||
      !Array.isArray(json.variables) ||
      json.variables.length === 0 ||
      !json.variables.every((v) => typeof v === 'string')
    ) {
      throw new Error(fmt(t.map.invalidManifestError, { modelId: spec.modelId }));
    }
    return {
      modelId: spec.modelId,
      baseUrl: spec.baseUrl,
      referenceTime: json.reference_time,
      validTimes: json.valid_times as string[],
      variables: json.variables as string[],
    };
  } finally {
    globalThis.clearTimeout(timer);
  }
}

export async function fetchSpatialManifests(force = false): Promise<SpatialModelManifest[]> {
  if (!force && manifestCache && manifestCache.expiresAt > Date.now()) {
    return manifestCache.manifests;
  }

  if (inFlightManifests) {
    return inFlightManifests;
  }

  inFlightManifests = (async () => {
    const manifests: SpatialModelManifest[] = [];
    try {
      const primary = await fetchOneManifest(PRIMARY_MODEL);
      manifests.push(primary);
    } catch {
      // Only fetch fallback models when primary is unavailable
      for (const fallback of FALLBACK_MODELS) {
        try {
          const fb = await fetchOneManifest(fallback);
          manifests.push(fb);
          break;
        } catch {
          // try next fallback
        }
      }
    }

    if (manifests.length === 0) {
      throw new Error(t.map.manifestError);
    }

    manifestCache = {
      expiresAt: Date.now() + MANIFEST_TTL_MS,
      manifests,
    };
    return manifests;
  })().finally(() => {
    inFlightManifests = null;
  });

  return inFlightManifests;
}

export function resolveManifestForLayer(
  manifests: SpatialModelManifest[],
  layerId: MapLayerId
): SpatialModelManifest | null {
  const layer = MAP_LAYER_SPECS.find((l) => l.id === layerId) ?? MAP_LAYER_SPECS[0];
  const needs =
    layer.variable === 'wind_speed_10m'
      ? (m: SpatialModelManifest) =>
          m.variables.includes('wind_speed_10m') ||
          (m.variables.includes('wind_u_component_10m') && m.variables.includes('wind_v_component_10m'))
      : (m: SpatialModelManifest) => m.variables.includes(layer.variable);

  return manifests.find(needs) ?? null;
}

/**
 * Lazily fetches supplementary spatial model manifests (e.g. ecmwf_ifs025 / ncep_gfs013)
 * when the currently loaded primary model does not publish the requested layer variable
 * (such as snow_depth missing from ecmwf_ifs).
 */
export async function ensureManifestForLayer(
  existing: SpatialModelManifest[],
  layerId: MapLayerId
): Promise<SpatialModelManifest[]> {
  if (resolveManifestForLayer(existing, layerId)) {
    return existing;
  }

  const pending = inFlightSupplementary.get(layerId);
  if (pending) return pending;

  const task = (async () => {
    const combined = [...existing];
    const candidates = layerId === 'air_quality' ? AIR_QUALITY_MODELS : SUPPLEMENTARY_MODELS;
    for (const spec of candidates) {
      if (combined.some((m) => m.modelId === spec.modelId)) continue;
      try {
        const loaded = await fetchOneManifest(spec);
        combined.push(loaded);
        if (resolveManifestForLayer(combined, layerId)) {
          break;
        }
      } catch {
        // try next supplementary model
      }
    }
    if (combined.length > existing.length) {
      manifestCache = {
        expiresAt: Math.max(manifestCache?.expiresAt ?? 0, Date.now() + MANIFEST_TTL_MS),
        manifests: combined,
      };
    }
    return combined;
  })().finally(() => {
    inFlightSupplementary.delete(layerId);
  });

  inFlightSupplementary.set(layerId, task);
  return task;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function findClosestValidTimeIndex(validTimes: string[], targetMs: number): number {
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < validTimes.length; i++) {
    const diff = Math.abs(Date.parse(validTimes[i]) - targetMs);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}

const PRESSURE_CONTOUR_INTERVALS = [
  952, 956, 960, 964, 968, 972, 976, 980, 984, 988, 992, 996, 1000, 1004, 1008, 1012, 1016, 1020,
  1024, 1028, 1032, 1036, 1040, 1044, 1048, 1052,
];

export function buildOmFileUrl(manifest: SpatialModelManifest, validTimeIso: string): string {
  const ref = new Date(manifest.referenceTime);
  const valid = new Date(validTimeIso);

  const runPath = `${ref.getUTCFullYear()}/${pad2(ref.getUTCMonth() + 1)}/${pad2(ref.getUTCDate())}/${pad2(ref.getUTCHours())}00Z`;
  const fileName = `${valid.getUTCFullYear()}-${pad2(valid.getUTCMonth() + 1)}-${pad2(valid.getUTCDate())}T${pad2(valid.getUTCHours())}00.om`;
  return `${manifest.baseUrl}/${runPath}/${fileName}`;
}

export function buildOmLayerUrl(
  manifest: SpatialModelManifest,
  layerId: MapLayerId,
  validTimeIso: string,
  dark: boolean,
  options: { contours?: boolean } = {}
): string {
  const layer = MAP_LAYER_SPECS.find((l) => l.id === layerId) ?? MAP_LAYER_SPECS[0];
  const valid = new Date(validTimeIso);
  const fileUrl = buildOmFileUrl(manifest, validTimeIso);

  const params = new URLSearchParams({
    variable: layer.variable,
    dark: dark ? 'true' : 'false',
  });
  if (options.contours) {
    params.set('contours', 'true');
    if (layerId === 'pressure') {
      params.set('intervals', PRESSURE_CONTOUR_INTERVALS.join(','));
    }
  }
  if (layer.arrows) params.set('arrows', 'true');

  const delta = deltaTimeHoursAt(valid, manifest.validTimes);
  if (delta != null && Number.isFinite(delta)) {
    params.set('delta_time_hours', String(delta));
  }

  return `om://${fileUrl}?${params.toString()}`;
}

export interface LegendTick {
  label: string;
  pct: number;
}

export interface LegendConfig {
  unit: string;
  gradientCss: string;
  ticks: LegendTick[];
}

interface LayerLegendSpec {
  minBreakpoint: number;
  maxBreakpoint: number;
  tickValues: number[];
}

const LAYER_LEGEND_SPECS: Record<MapLayerId, LayerLegendSpec> = {
  precipitation: {
    minBreakpoint: 0.055,
    maxBreakpoint: 20,
    tickValues: [0.2, 2, 4.5, 8, 16],
  },
  temperature: {
    minBreakpoint: -32,
    maxBreakpoint: 36,
    tickValues: [-32, -15, 0, 16, 32],
  },
  wind: {
    minBreakpoint: 0,
    maxBreakpoint: 30,
    tickValues: [0, 3, 7, 14, 25],
  },
  pressure: {
    minBreakpoint: 960,
    maxBreakpoint: 1050,
    tickValues: [960, 986, 1000, 1020, 1040],
  },
  snow_depth: {
    minBreakpoint: 0.01,
    maxBreakpoint: 3,
    tickValues: [0.01, 0.1, 0.5, 1.5, 3],
  },
  air_quality: {
    minBreakpoint: 0,
    maxBreakpoint: 150,
    tickValues: [0, 15, 35, 75, 150],
  },
};

function formatLegendTickValue(
  layerId: MapLayerId,
  rawVal: number,
  units: { temp: 'c' | 'f'; wind: WindUnit; pressure: PressureUnit }
): string {
  switch (layerId) {
    case 'precipitation':
      return rawVal < 1 || !Number.isInteger(rawVal)
        ? formatDecimal(rawVal)
        : String(rawVal);
    case 'temperature': {
      const v = Math.round(convertTemp(rawVal, units.temp));
      if (v > 0 && units.temp === 'c') return `+${v}`;
      if (v < 0) return `−${Math.abs(v)}`;
      return '0';
    }
    case 'wind': {
      const v = units.wind === 'kmh' ? Math.round(rawVal * 3.6) : rawVal;
      return String(v);
    }
    case 'pressure':
      return String(Math.round(convertPressure(rawVal, units.pressure)));
    case 'snow_depth':
      return String(Math.round(rawVal * 100));
    case 'air_quality':
      return String(Math.round(rawVal));
  }
}

export function buildLegendForLayer(
  layerId: MapLayerId,
  dark: boolean,
  units: { temp: 'c' | 'f'; wind: WindUnit; pressure: PressureUnit }
): LegendConfig {
  const layer = MAP_LAYER_SPECS.find((l) => l.id === layerId) ?? MAP_LAYER_SPECS[0];
  const scale = getColorScale(layer.variable, dark, CUSTOM_OM_COLOR_SCALES);
  const spec = LAYER_LEGEND_SPECS[layerId];

  const unitLabel: Record<MapLayerId, string> = {
    precipitation: t.units.precipMmPerHour,
    temperature: units.temp === 'f' ? t.units.tempF : t.units.tempC,
    wind: units.wind === 'kmh' ? t.units.windKmh : t.units.windMs,
    pressure: units.pressure === 'mmhg' ? t.units.pressureMmhg : t.units.pressureHpa,
    snow_depth: t.units.snowCm,
    air_quality: t.units.airPmUnit,
  };

  if (scale.type !== 'breakpoint' || !scale.breakpoints.length) {
    return {
      unit: unitLabel[layerId],
      gradientCss: 'linear-gradient(90deg, rgba(120,160,220,0.8), rgba(120,160,220,0.8))',
      ticks: [],
    };
  }

  // Extract exact slice of breakpoints & colors rendered by color_blend=false (stepped buckets)
  const buckets: Array<{ bp: number; rgba: [number, number, number, number] }> = [];
  for (let i = 0; i < scale.breakpoints.length; i++) {
    const bp = scale.breakpoints[i];
    if (bp < spec.minBreakpoint - 1e-6 || bp > spec.maxBreakpoint + 1e-6) continue;
    const c = scale.colors[i] ?? scale.colors[scale.colors.length - 1] ?? [120, 160, 220, 1];
    buckets.push({ bp, rgba: [c[0], c[1], c[2], c[3] ?? 1] });
  }

  const count = Math.max(1, buckets.length);
  const stops: string[] = [];
  for (let i = 0; i < buckets.length; i++) {
    const [r, g, b, a] = buckets[i].rgba;
    const startPct = ((i / count) * 100).toFixed(2);
    const endPct = (((i + 1) / count) * 100).toFixed(2);
    const cssColor = `rgba(${r},${g},${b},${a.toFixed(2)})`;
    stops.push(`${cssColor} ${startPct}%`, `${cssColor} ${endPct}%`);
  }

  // Place each tick at the exact start boundary of its matching breakpoint bucket
  const ticks: LegendTick[] = [];
  for (const tv of spec.tickValues) {
    let matchIdx = -1;
    let bestDiff = Infinity;
    for (let i = 0; i < buckets.length; i++) {
      const diff = Math.abs(buckets[i].bp - tv);
      if (diff < bestDiff) {
        bestDiff = diff;
        matchIdx = i;
      }
    }
    if (matchIdx < 0) continue;
    ticks.push({
      label: formatLegendTickValue(layerId, buckets[matchIdx].bp, units),
      pct: (matchIdx / count) * 100,
    });
  }

  return {
    unit: unitLabel[layerId],
    gradientCss: `linear-gradient(90deg, ${stops.join(', ')})`,
    ticks,
  };
}

export function applyLocalizedLabels(map: maplibregl.Map, language?: LanguageCode): void {
  const style = map.getStyle();
  if (!style?.layers) return;
  const langMeta = LANGUAGE_META_MAP[language ?? getActiveLanguage()];
  const expr = [
    'coalesce',
    ...langMeta.mapLabelKeys.map((k) => ['get', k]),
  ] as unknown as maplibregl.ExpressionSpecification;
  for (const layer of style.layers) {
    if (layer.type !== 'symbol') continue;
    const textField = layer.layout && 'text-field' in layer.layout ? layer.layout['text-field'] : undefined;
    if (!textField) continue;
    const serialized = JSON.stringify(textField);
    if (serialized.includes('name')) {
      try {
        map.setLayoutProperty(layer.id, 'text-field', expr);
      } catch {
        // skip layers that reject custom expression
      }
    }
  }
}

const STATE_LABEL_RE = /(^|[_-])state([_-]|$)/i;

const BOUNDARY_PAINT_KEYS = [
  'line-color',
  'line-width',
  'line-opacity',
  'line-dasharray',
  'line-blur',
] as const;

const BOUNDARY_LAYOUT_DEFAULTS = {
  'line-cap': 'butt',
  'line-join': 'miter',
} as const;

const BOUNDARY_LAYOUT_KEYS = ['line-cap', 'line-join'] as const;

export function applyNeutralBasemap(map: maplibregl.Map): void {
  const style = map.getStyle();
  if (!style?.layers) return;

  const stateLayer = style.layers.find(
    (l) =>
      l.type === 'line' &&
      (l.id === 'boundary_state' || l.id.startsWith('boundary_state') || l.id === 'boundary_3')
  );
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const statePaint = (stateLayer?.paint ?? {}) as Record<string, any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stateLayout = (stateLayer?.layout ?? {}) as Record<string, any>;

  if (stateLayer && stateLayer.id === 'boundary_3') {
    try {
      map.setLayerZoomRange(stateLayer.id, 0, stateLayer.maxzoom ?? 24);
    } catch {
      // skip
    }
  }

  for (const layer of style.layers) {
    const idLower = layer.id.toLowerCase();

    if (
      layer.type === 'line' &&
      'source-layer' in layer &&
      layer['source-layer'] === 'boundary'
    ) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const existingFilter = (map.getFilter(layer.id) ?? ('filter' in layer ? layer.filter : undefined)) as any;
        if (!existingFilter || !JSON.stringify(existingFilter).includes('"maritime"')) {
          const nonMaritime = ['!=', ['get', 'maritime'], 1];
          const nextFilter = Array.isArray(existingFilter)
            ? existingFilter[0] === 'all'
              ? ['all', ...existingFilter.slice(1), nonMaritime]
              : ['all', existingFilter, nonMaritime]
            : nonMaritime;
          map.setFilter(layer.id, nextFilter as maplibregl.FilterSpecification);
        }
      } catch {
        // skip
      }
    }

    if (layer.type === 'symbol' && STATE_LABEL_RE.test(layer.id)) {
      try {
        map.setLayoutProperty(layer.id, 'visibility', 'none');
      } catch {
        // skip
      }
      continue;
    }

    if (
      layer.type === 'line' &&
      (idLower.startsWith('boundary_country') ||
        idLower === 'boundary_2' ||
        idLower.includes('disputed'))
    ) {
      if (idLower.includes('outline') || idLower.includes('casing')) {
        try {
          map.setLayoutProperty(layer.id, 'visibility', 'none');
        } catch {
          // skip
        }
        continue;
      }

      if (stateLayer) {
        for (const prop of BOUNDARY_PAINT_KEYS) {
          try {
            map.setPaintProperty(layer.id, prop, prop in statePaint ? statePaint[prop] : undefined);
          } catch {
            // skip unsupported property
          }
        }
        for (const prop of BOUNDARY_LAYOUT_KEYS) {
          try {
            map.setLayoutProperty(
              layer.id,
              prop,
              prop in stateLayout ? stateLayout[prop] : BOUNDARY_LAYOUT_DEFAULTS[prop]
            );
          } catch {
            // skip
          }
        }
      } else {
        try {
          map.setPaintProperty(layer.id, 'line-color', 'rgba(130, 140, 155, 0.35)');
          map.setPaintProperty(layer.id, 'line-width', 1);
          map.setPaintProperty(layer.id, 'line-dasharray', undefined);
        } catch {
          // skip
        }
      }
    }
  }
}

export function customizeBasemapStyle(map: maplibregl.Map, language?: LanguageCode): void {
  applyLocalizedLabels(map, language);
  applyNeutralBasemap(map);
}

export function findFirstLabelLayerId(map: maplibregl.Map): string | undefined {
  const layers = map.getStyle()?.layers ?? [];
  const preferred = layers.find(
    (l) => l.id === 'boundary_state' || l.id === 'place_other' || l.id === 'place_village'
  );
  if (preferred) return preferred.id;
  for (const layer of layers) {
    if (
      layer.type === 'symbol' &&
      !layer.id.includes('water_name') &&
      !layer.id.includes('highway_name') &&
      layer.layout &&
      'text-field' in layer.layout &&
      layer.layout['text-field']
    ) {
      return layer.id;
    }
  }
  return undefined;
}

export interface WindGridField {
  validTimeIso: string;
  modelId: string;
  west: number; // unwrapped west (east > west, may extend beyond ±180 across antimeridian)
  east: number;
  south: number;
  north: number;
  cols: number;
  rows: number;
  u: number[]; // eastward m/s
  v: number[]; // northward m/s
}

const windGridCache = new Map<string, WindGridField>();

function normalizeLongitude(lon: number): number {
  const wrapped = ((((lon + 180) % 360) + 360) % 360) - 180;
  return wrapped === -180 && lon > 0 ? 180 : wrapped;
}

function forecastApiModelForSpatial(modelId: string): string | null {
  switch (modelId) {
    case 'ecmwf_ifs':
      return 'ecmwf_ifs';
    case 'ncep_gfs025':
      return 'gfs_global';
    default:
      return null;
  }
}

export async function fetchWindGridField(
  bounds: { west: number; east: number; south: number; north: number },
  validTimeIso: string,
  modelId: string,
  signal?: AbortSignal
): Promise<WindGridField | null> {
  const cols = 7;
  const rows = 5;

  const rawLonSpan = bounds.east - bounds.west;
  const centerLon = (bounds.west + bounds.east) / 2;
  const spanLon = Math.min(350, Math.max(0.2, Number.isFinite(rawLonSpan) && rawLonSpan > 0 ? rawLonSpan : 10));
  const west = centerLon - spanLon / 2;
  const east = centerLon + spanLon / 2;

  const clampedSouth = Math.max(-80, Math.min(81.8, bounds.south));
  const clampedNorth = Math.max(-79.8, Math.min(82, bounds.north));
  const centerLat = (clampedSouth + clampedNorth) / 2;
  const spanLat = Math.max(0.2, clampedNorth - clampedSouth);
  const south = Math.max(-80, centerLat - spanLat / 2);
  const north = Math.min(82, Math.max(south + 0.2, centerLat + spanLat / 2));

  const targetHour = validTimeIso.slice(0, 13);
  const key = `${modelId}_${west.toFixed(1)}_${east.toFixed(1)}_${south.toFixed(1)}_${north.toFixed(1)}_${targetHour}`;
  const cached = windGridCache.get(key);
  if (cached) return cached;

  const lats: string[] = [];
  const lons: string[] = [];
  for (let r = 0; r < rows; r++) {
    const lat = south + ((north - south) * r) / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const unwrappedLon = west + ((east - west) * c) / (cols - 1);
      const normLon = normalizeLongitude(unwrappedLon);
      lats.push(lat.toFixed(2));
      lons.push(normLon.toFixed(2));
    }
  }

  const targetDate = validTimeIso.slice(0, 10);
  const params = new URLSearchParams({
    latitude: lats.join(','),
    longitude: lons.join(','),
    hourly: 'wind_speed_10m,wind_direction_10m',
    wind_speed_unit: 'ms',
    start_date: targetDate,
    end_date: targetDate,
    timezone: 'UTC',
  });
  const apiModel = forecastApiModelForSpatial(modelId);
  if (apiModel) {
    params.set('models', apiModel);
  }

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!res.ok) return null;
  const raw = (await res.json()) as
    | Array<{
        hourly?: {
          time?: string[];
          wind_speed_10m?: Array<number | null>;
          wind_direction_10m?: Array<number | null>;
        };
      }>
    | {
        hourly?: {
          time?: string[];
          wind_speed_10m?: Array<number | null>;
          wind_direction_10m?: Array<number | null>;
        };
      };

  const items = Array.isArray(raw) ? raw : [raw];
  const u: number[] = [];
  const v: number[] = [];
  const targetH = Number(validTimeIso.slice(11, 13)) || 0;
  let validPoints = 0;

  for (let i = 0; i < rows * cols; i++) {
    const item = items[i];
    const idx = item?.hourly?.time?.findIndex((t) => Number(t.slice(11, 13)) === targetH) ?? -1;
    const rawSpeed = idx >= 0 ? item?.hourly?.wind_speed_10m?.[idx] : null;
    const rawDir = idx >= 0 ? item?.hourly?.wind_direction_10m?.[idx] : null;
    if (
      typeof rawSpeed === 'number' &&
      Number.isFinite(rawSpeed) &&
      typeof rawDir === 'number' &&
      Number.isFinite(rawDir)
    ) {
      validPoints++;
      // Meteorological wind direction is where wind comes FROM; particles move TOWARD (dir + 180)
      const toRad = ((rawDir + 180) * Math.PI) / 180;
      u.push(rawSpeed * Math.sin(toRad));
      v.push(rawSpeed * Math.cos(toRad));
    } else {
      u.push(0);
      v.push(0);
    }
  }

  if (validPoints === 0) return null;

  const field: WindGridField = {
    validTimeIso,
    modelId,
    west,
    east,
    south,
    north,
    cols,
    rows,
    u,
    v,
  };
  if (windGridCache.size > 24) {
    const firstKey = windGridCache.keys().next().value;
    if (firstKey) windGridCache.delete(firstKey);
  }
  windGridCache.set(key, field);
  return field;
}

export function sampleWindField(
  field: WindGridField,
  lon: number,
  lat: number
): [number, number] | null {
  if (lat < field.south || lat > field.north) return null;
  const midLon = (field.west + field.east) / 2;
  let uLon = lon;
  while (uLon < midLon - 180) uLon += 360;
  while (uLon > midLon + 180) uLon -= 360;
  if (uLon < field.west || uLon > field.east) return null;

  const tx = ((uLon - field.west) / Math.max(1e-6, field.east - field.west)) * (field.cols - 1);
  const ty = ((lat - field.south) / Math.max(1e-6, field.north - field.south)) * (field.rows - 1);
  const x0 = Math.max(0, Math.min(field.cols - 2, Math.floor(tx)));
  const y0 = Math.max(0, Math.min(field.rows - 2, Math.floor(ty)));
  const fx = Math.max(0, Math.min(1, tx - x0));
  const fy = Math.max(0, Math.min(1, ty - y0));

  const idx = (x: number, y: number) => y * field.cols + x;
  const u00 = field.u[idx(x0, y0)];
  const u10 = field.u[idx(x0 + 1, y0)];
  const u01 = field.u[idx(x0, y0 + 1)];
  const u11 = field.u[idx(x0 + 1, y0 + 1)];
  const v00 = field.v[idx(x0, y0)];
  const v10 = field.v[idx(x0 + 1, y0)];
  const v01 = field.v[idx(x0, y0 + 1)];
  const v11 = field.v[idx(x0 + 1, y0 + 1)];

  const u = (u00 * (1 - fx) + u10 * fx) * (1 - fy) + (u01 * (1 - fx) + u11 * fx) * fy;
  const v = (v00 * (1 - fx) + v10 * fx) * (1 - fy) + (v01 * (1 - fx) + v11 * fx) * fy;
  return [u, v];
}
