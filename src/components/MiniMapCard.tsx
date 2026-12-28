import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Map as MapIcon } from 'lucide-react';
import * as maplibregl from 'maplibre-gl';
import { fmt, t } from '../i18n';
import { ensureOmProtocol, getBaseStyleUrl, syncOmBoundsFromMap } from '../services/mapProtocol';
import {
  applyLocalizedLabels,
  buildOmLayerUrl,
  customizeBasemapStyle,
  fetchSpatialManifests,
  findClosestValidTimeIndex,
  findFirstLabelLayerId,
  resolveManifestForLayer,
} from '../services/openMeteoMap';
import { City, LanguageCode, ResolvedTheme } from '../types/weather';

interface MiniMapCardProps {
  city: City;
  theme: ResolvedTheme;
  language: LanguageCode;
  onOpenMap: () => void;
}

interface MiniFrame {
  id: number;
  sourceId: string;
  layerId: string;
  loadedTiles: number;
  erroredTiles: number;
}

function removeMiniFrame(map: maplibregl.Map, frame: MiniFrame | null): void {
  if (!frame) return;
  if (map.getLayer(frame.layerId)) map.removeLayer(frame.layerId);
  if (map.getSource(frame.sourceId)) map.removeSource(frame.sourceId);
}

export const MiniMapCard: React.FC<MiniMapCardProps> = ({ city, theme, language, onOpenMap }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const styleLoadedRef = useRef(false);
  const themeRef = useRef<ResolvedTheme>(theme);
  const languageRef = useRef<LanguageCode>(language);
  const attachVersionRef = useRef(0);
  const activeFrameRef = useRef<MiniFrame | null>(null);
  const pendingFrameRef = useRef<MiniFrame | null>(null);

  const [mapFailed, setMapFailed] = useState(false);
  const [layerStatus, setLayerStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const attachPrecip = async (map: maplibregl.Map, isDisposed: () => boolean) => {
    const version = ++attachVersionRef.current;
    if (!activeFrameRef.current) {
      setLayerStatus('loading');
    }
    try {
      customizeBasemapStyle(map, languageRef.current);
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

      if (pendingFrameRef.current) {
        removeMiniFrame(map, pendingFrameRef.current);
        pendingFrameRef.current = null;
      }

      const nextFrame: MiniFrame = {
        id: version,
        sourceId: `mini-precip-src-${version}`,
        layerId: `mini-precip-layer-${version}`,
        loadedTiles: 0,
        erroredTiles: 0,
      };
      const hasExisting = activeFrameRef.current != null;

      map.addSource(nextFrame.sourceId, {
        type: 'raster',
        url: omUrl,
        tileSize: 512,
        maxzoom: 12,
      });

      const beforeId = findFirstLabelLayerId(map);
      map.addLayer(
        {
          id: nextFrame.layerId,
          type: 'raster',
          source: nextFrame.sourceId,
          paint: {
            'raster-opacity': hasExisting ? 0.001 : 0.8,
            'raster-opacity-transition': { duration: 0, delay: 0 },
            'raster-fade-duration': 0,
          },
        },
        beforeId
      );

      pendingFrameRef.current = nextFrame;
    } catch {
      if (!isDisposed() && version === attachVersionRef.current) {
        setLayerStatus('error');
      }
    }
  };

  useEffect(() => {
    ensureOmProtocol();
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container,
        style: getBaseStyleUrl(theme),
        center: [city.longitude, city.latitude],
        zoom: 6.2,
        interactive: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        maxPitch: 0,
        minPitch: 0,
        bearing: 0,
        pitch: 0,
        attributionControl: false,
      });
    } catch {
      setMapFailed(true);
      return;
    }

    mapRef.current = map;
    themeRef.current = theme;
    styleLoadedRef.current = false;
    activeFrameRef.current = null;
    pendingFrameRef.current = null;

    const dotEl = document.createElement('div');
    dotEl.className = 'mini-map-dot';

    markerRef.current = new maplibregl.Marker({ element: dotEl })
      .setLngLat([city.longitude, city.latitude])
      .addTo(map);

    map.on('style.load', () => {
      if (disposed) return;
      styleLoadedRef.current = true;
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
      setMapFailed(false);
      void attachPrecip(map, () => disposed);
    });

    const promotePending = (e?: maplibregl.MapSourceDataEvent, allowZeroTiles = false) => {
      if (disposed) return;
      const pending = pendingFrameRef.current;
      if (!pending) return;
      if (
        e &&
        e.sourceId === pending.sourceId &&
        e.tile &&
        (e.tile as { state?: string }).state === 'loaded'
      ) {
        pending.loadedTiles += 1;
      }
      if (!map.getSource(pending.sourceId) || !map.isSourceLoaded(pending.sourceId)) return;
      if (pending.loadedTiles === 0 && pending.erroredTiles === 0 && !allowZeroTiles) return;

      if (pending.erroredTiles > 0 && pending.loadedTiles === 0) {
        removeMiniFrame(map, pending);
        pendingFrameRef.current = null;
        setLayerStatus('error');
        return;
      }

      const prev = activeFrameRef.current;
      if (map.getLayer(pending.layerId)) {
        map.setPaintProperty(pending.layerId, 'raster-opacity', 0.8);
      }
      if (prev && prev.id !== pending.id && map.getLayer(prev.layerId)) {
        map.setPaintProperty(prev.layerId, 'raster-opacity', 0);
      }
      activeFrameRef.current = pending;
      pendingFrameRef.current = null;
      if (prev && prev.id !== pending.id) {
        window.requestAnimationFrame(() => {
          if (!disposed && mapRef.current === map) {
            removeMiniFrame(map, prev);
          }
        });
      }
      setLayerStatus('ready');
    };

    map.on('sourcedata', promotePending);
    map.on('idle', () => promotePending(undefined, true));

    map.on('error', (e) => {
      if (disposed) return;
      const ev = e as { sourceId?: string; tile?: unknown; error?: { name?: string } };
      if (ev.error?.name === 'AbortError') return;
      if (!styleLoadedRef.current && !ev.sourceId) {
        setMapFailed(true);
        return;
      }
      const pending = pendingFrameRef.current;
      if (pending && ev.sourceId === pending.sourceId) {
        if (!ev.tile) {
          removeMiniFrame(map, pending);
          pendingFrameRef.current = null;
          setLayerStatus('error');
        } else {
          pending.erroredTiles += 1;
        }
      }
    });

    const ro = new ResizeObserver(() => {
      if (!disposed) {
        map.resize();
      }
    });
    ro.observe(container);

    return () => {
      disposed = true;
      ro.disconnect();
      styleLoadedRef.current = false;
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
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
    activeFrameRef.current = null;
    pendingFrameRef.current = null;
    map.setStyle(getBaseStyleUrl(theme));
  }, [theme]);

  useEffect(() => {
    languageRef.current = language;
    const map = mapRef.current;
    if (map && styleLoadedRef.current) {
      applyLocalizedLabels(map, language);
    }
  }, [language]);

  return (
    <button
      type="button"
      className="mini-map-card"
      onClick={onOpenMap}
      aria-label={fmt(t.home.miniMapAria, { city: city.name })}
    >
      {mapFailed ? (
        <div className="mini-map-fallback">{t.home.miniMapFallback}</div>
      ) : (
        <div ref={containerRef} className="mini-map-canvas" />
      )}
      {!mapFailed && <div className="mini-map-scrim" />}
      <span className="mini-map-title">
        <MapIcon size={17} />
        <span>
          {t.home.miniMapTitle}
          {layerStatus === 'error' ? t.home.miniMapLayerUnavailable : ''}
        </span>
      </span>
      <span className="mini-map-link">
        <span>{t.home.miniMapOpen}</span>
        <ChevronRight size={17} />
      </span>
    </button>
  );
};
