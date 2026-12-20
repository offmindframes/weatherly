import React, { useEffect, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import * as maplibregl from 'maplibre-gl';
import { ensureOmProtocol, getBaseStyleUrl, syncOmBoundsFromMap } from '../services/mapProtocol';
import {
  buildOmLayerUrl,
  customizeBasemapStyle,
  fetchSpatialManifests,
  findClosestValidTimeIndex,
  findFirstLabelLayerId,
  resolveManifestForLayer,
} from '../services/openMeteoMap';
import { City, ThemeMode } from '../types/weather';

interface MiniMapCardProps {
  city: City;
  theme: ThemeMode;
  onOpenMap: () => void;
}

const MINI_SOURCE_ID = 'mini-precip-src';
const MINI_LAYER_ID = 'mini-precip-layer';

export const MiniMapCard: React.FC<MiniMapCardProps> = ({ city, theme, onOpenMap }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const styleLoadedRef = useRef(false);
  const themeRef = useRef<ThemeMode>(theme);
  const attachVersionRef = useRef(0);
  const tileStatsRef = useRef({ loaded: 0, errored: 0 });

  const [mapFailed, setMapFailed] = useState(false);
  const [layerStatus, setLayerStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const attachPrecip = async (map: maplibregl.Map, isDisposed: () => boolean) => {
    const version = ++attachVersionRef.current;
    tileStatsRef.current = { loaded: 0, errored: 0 };
    setLayerStatus('loading');
    try {
      customizeBasemapStyle(map);
      const manifests = await fetchSpatialManifests();
      if (isDisposed() || version !== attachVersionRef.current || !map.getStyle()) return;

      const manifest = resolveManifestForLayer(manifests, 'precipitation');
      if (!manifest) {
        setLayerStatus('error');
        return;
      }

      syncOmBoundsFromMap(map);
      const idx = findClosestValidTimeIndex(manifest.validTimes, Date.now());
      const omUrl = buildOmLayerUrl(
        manifest,
        'precipitation',
        manifest.validTimes[idx],
        themeRef.current === 'dark'
      );

      if (map.getLayer(MINI_LAYER_ID)) map.removeLayer(MINI_LAYER_ID);
      if (map.getSource(MINI_SOURCE_ID)) map.removeSource(MINI_SOURCE_ID);

      map.addSource(MINI_SOURCE_ID, {
        type: 'raster',
        url: omUrl,
        tileSize: 512,
        maxzoom: 12,
      });

      const beforeId = findFirstLabelLayerId(map);
      map.addLayer(
        {
          id: MINI_LAYER_ID,
          type: 'raster',
          source: MINI_SOURCE_ID,
          paint: { 'raster-opacity': 0.8 },
        },
        beforeId
      );
    } catch {
      if (!isDisposed() && version === attachVersionRef.current) {
        setLayerStatus('error');
      }
    }
  };

  useEffect(() => {
    ensureOmProtocol();
    if (!containerRef.current) return;

    let disposed = false;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: getBaseStyleUrl(theme),
        center: [city.longitude, city.latitude],
        zoom: 6.2,
        interactive: false,
        attributionControl: false,
      });
    } catch {
      setMapFailed(true);
      return;
    }

    mapRef.current = map;
    themeRef.current = theme;
    styleLoadedRef.current = false;

    const dotEl = document.createElement('div');
    dotEl.className = 'mini-map-dot';
    markerRef.current = new maplibregl.Marker({ element: dotEl })
      .setLngLat([city.longitude, city.latitude])
      .addTo(map);

    map.on('style.load', () => {
      if (disposed) return;
      styleLoadedRef.current = true;
      setMapFailed(false);
      void attachPrecip(map, () => disposed);
    });

    map.on('sourcedata', (e) => {
      if (disposed) return;
      if (e.sourceId !== MINI_SOURCE_ID) return;
      if (e.tile && (e.tile as { state?: string }).state === 'loaded') {
        tileStatsRef.current.loaded += 1;
      }
      if (map.getSource(MINI_SOURCE_ID) && map.isSourceLoaded(MINI_SOURCE_ID)) {
        if (tileStatsRef.current.errored > 0 && tileStatsRef.current.loaded === 0) {
          setLayerStatus('error');
        } else {
          setLayerStatus('ready');
        }
      }
    });

    map.on('error', (e) => {
      if (disposed) return;
      const ev = e as { sourceId?: string; tile?: unknown; error?: { name?: string } };
      if (ev.error?.name === 'AbortError') return;
      if (!styleLoadedRef.current && !ev.sourceId) {
        // Fatal basemap style load failure
        setMapFailed(true);
        return;
      }
      if (ev.sourceId === MINI_SOURCE_ID) {
        if (!ev.tile) {
          setLayerStatus('error');
        } else {
          tileStatsRef.current.errored += 1;
        }
      }
    });

    return () => {
      disposed = true;
      styleLoadedRef.current = false;
      markerRef.current?.remove();
      markerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setCenter([city.longitude, city.latitude]);
    markerRef.current?.setLngLat([city.longitude, city.latitude]);
    if (styleLoadedRef.current) {
      const boundsChanged = syncOmBoundsFromMap(map);
      if (boundsChanged) {
        void attachPrecip(map, () => mapRef.current !== map);
      }
    }
  }, [city.latitude, city.longitude]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || themeRef.current === theme) return;
    themeRef.current = theme;
    styleLoadedRef.current = false;
    map.setStyle(getBaseStyleUrl(theme));
  }, [theme]);

  return (
    <div
      className="mini-map-card"
      onClick={onOpenMap}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpenMap()}
    >
      {mapFailed ? (
        <div className="mini-map-fallback">Карта временно недоступна — откройте раздел «Карта»</div>
      ) : (
        <div ref={containerRef} className="mini-map-canvas" />
      )}
      <div className="mini-map-scrim" />
      <div className="mini-map-badge">
        <span
          className="dot"
          style={{
            background: layerStatus === 'error' ? '#ff5c5c' : '#4c9aff',
          }}
        />
        <span>
          Осадки · {city.name}
          {layerStatus === 'error' ? ' · слой недоступен' : ''}
        </span>
      </div>
      <button
        type="button"
        className="mini-map-cta"
        onClick={(e) => {
          e.stopPropagation();
          onOpenMap();
        }}
      >
        <Maximize2 size={14} />
        <span>Карта осадков</span>
      </button>
    </div>
  );
};
