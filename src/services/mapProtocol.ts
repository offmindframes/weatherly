import {
  currentBounds,
  omProtocol,
  updateCurrentBounds,
  type Bounds,
} from '@openmeteo/weather-map-layer';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';

let registered = false;

export function ensureOmProtocol(): void {
  if (registered) return;
  maplibregl.setWorkerUrl(maplibreWorkerUrl);
  maplibregl.addProtocol('om', omProtocol);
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
 * Normalizes a MapLibre viewport to a padded [west, south, east, north] bbox
 * suitable for @openmeteo/weather-map-layer's updateCurrentBounds/snapBounds.
 */
function buildPaddedViewportBounds(map: maplibregl.Map): Bounds {
  const b = map.getBounds();
  const rawWest = b.getWest();
  const rawEast = b.getEast();
  const rawSouth = b.getSouth();
  const rawNorth = b.getNorth();

  const latSpan = Math.max(0.2, rawNorth - rawSouth);
  const latPad = Math.max(0.5, latSpan * 0.15);
  const south = Math.max(-85, rawSouth - latPad);
  const north = Math.min(85, rawNorth + latPad);

  const lonSpan = rawEast - rawWest;
  if (!Number.isFinite(lonSpan) || lonSpan <= 0 || lonSpan >= 340) {
    return [-180, south, 180, north];
  }

  const lonPad = Math.max(0.5, lonSpan * 0.15);
  const paddedWest = rawWest - lonPad;
  const paddedEast = rawEast + lonPad;
  if (paddedEast - paddedWest >= 350 || paddedWest < -180 || paddedEast > 180) {
    // Viewport crosses the antimeridian or spans nearly the whole globe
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
