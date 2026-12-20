import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import * as maplibregl from 'maplibre-gl';
import { ensureOmProtocol, getBaseStyleUrl, syncOmBoundsFromMap } from '../services/mapProtocol';
import { fetchCityPinsSeries, resolveCityPinsForTime } from '../services/openMeteo';
import {
  buildLegendForLayer,
  buildOmLayerUrl,
  customizeBasemapStyle,
  fetchSpatialManifests,
  fetchWindGridField,
  findClosestValidTimeIndex,
  findFirstLabelLayerId,
  MAP_LAYERS,
  resolveManifestForLayer,
  sampleWindField,
  SpatialModelManifest,
  WindGridField,
} from '../services/openMeteoMap';
import { isSameCity, MAP_REFERENCE_CITIES } from '../store/settings';
import { AppSettings, City, CityPinSeries, MapLayerId } from '../types/weather';
import { formatTemp } from '../utils/format';

interface WeatherMapProps {
  activeCity: City;
  favorites: City[];
  settings: AppSettings;
  timeZone?: string;
}

interface Particle {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

interface WeatherFrameGroup {
  id: number;
  layerId: MapLayerId;
  validTime: string;
  rasterSourceId: string;
  rasterLayerId: string;
  contourSourceId?: string;
  contourLayerId?: string;
  loadedTiles: number;
  erroredTiles: number;
  fatalSourceError: boolean;
}

function getEffectiveTimeZone(timeZone?: string): { tz: string; isExplicitUtc: boolean } {
  if (timeZone) {
    try {
      new Intl.DateTimeFormat('ru-RU', { timeZone }).format(new Date());
      return { tz: timeZone, isExplicitUtc: false };
    } catch {
      // invalid timezone string, fall back to UTC
    }
  }
  return { tz: 'UTC', isExplicitUtc: true };
}

function getDatePartsInTz(date: Date, tz: string): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  return {
    year: Number(parts.find((p) => p.type === 'year')?.value ?? 0),
    month: Number(parts.find((p) => p.type === 'month')?.value ?? 1),
    day: Number(parts.find((p) => p.type === 'day')?.value ?? 1),
  };
}

function formatTimelineTime(iso: string, timeZone?: string, withUtcSuffix = false): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return '—';
  const { tz, isExplicitUtc } = getEffectiveTimeZone(timeZone);
  const formatted = new Intl.DateTimeFormat('ru-RU', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(d);
  return withUtcSuffix && isExplicitUtc ? `${formatted} UTC` : formatted;
}

function formatTimelineDay(iso: string, timeZone?: string): string {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return '—';
  const { tz } = getEffectiveTimeZone(timeZone);
  const now = new Date();
  const targetParts = getDatePartsInTz(d, tz);
  const nowParts = getDatePartsInTz(now, tz);

  const targetUtcDay = Date.UTC(targetParts.year, targetParts.month - 1, targetParts.day);
  const nowUtcDay = Date.UTC(nowParts.year, nowParts.month - 1, nowParts.day);
  const diffDays = Math.round((targetUtcDay - nowUtcDay) / 86_400_000);

  if (diffDays === 0) return 'Сегодня';
  if (diffDays === 1) return 'Завтра';
  if (diffDays === -1) return 'Вчера';
  return new Intl.DateTimeFormat('ru-RU', {
    timeZone: tz,
    day: 'numeric',
    month: 'short',
  }).format(d);
}

function removeFrameGroup(map: maplibregl.Map, group: WeatherFrameGroup | null): void {
  if (!group) return;
  if (group.contourLayerId && map.getLayer(group.contourLayerId)) {
    map.removeLayer(group.contourLayerId);
  }
  if (group.contourSourceId && map.getSource(group.contourSourceId)) {
    map.removeSource(group.contourSourceId);
  }
  if (map.getLayer(group.rasterLayerId)) {
    map.removeLayer(group.rasterLayerId);
  }
  if (map.getSource(group.rasterSourceId)) {
    map.removeSource(group.rasterSourceId);
  }
}

export const WeatherMap: React.FC<WeatherMapProps> = ({
  activeCity,
  favorites,
  settings,
  timeZone,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const themeRef = useRef(settings.theme);
  const windFieldRef = useRef<WindGridField | null>(null);
  const styleReadyRef = useRef(false);
  const frameSeqRef = useRef(0);
  const activeFrameRef = useRef<WeatherFrameGroup | null>(null);
  const pendingFrameRef = useRef<WeatherFrameGroup | null>(null);

  const [layerId, setLayerId] = useState<MapLayerId>('precipitation');
  const [manifests, setManifests] = useState<SpatialModelManifest[]>([]);
  const [manifestError, setManifestError] = useState<string | null>(null);
  const [mapInitError, setMapInitError] = useState<string | null>(null);
  const [styleError, setStyleError] = useState<string | null>(null);
  const [layerLoading, setLayerLoading] = useState(false);
  const [layerError, setLayerError] = useState<string | null>(null);
  const [selectedValidTimeIso, setSelectedValidTimeIso] = useState<string | null>(null);
  const [displayedValidTime, setDisplayedValidTime] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [styleVersion, setStyleVersion] = useState(0);
  const [boundsVersion, setBoundsVersion] = useState(0);
  const [clockTick, setClockTick] = useState(0);
  const [pinSeries, setPinSeries] = useState<CityPinSeries[]>([]);

  const activeManifest = useMemo(() => {
    if (manifests.length === 0) return null;
    return resolveManifestForLayer(manifests, layerId);
  }, [manifests, layerId]);

  const layerUnsupported = manifests.length > 0 && activeManifest === null;

  // 36-step window starting 1 step before "now" (default index aligns with current hour, matching MiniMapCard)
  const { timelineSlots, defaultIndex } = useMemo(() => {
    if (!activeManifest) return { timelineSlots: [] as string[], defaultIndex: 0 };
    const startIdx = findClosestValidTimeIndex(activeManifest.validTimes, Date.now());
    const from = Math.max(0, startIdx - 1);
    const to = Math.min(activeManifest.validTimes.length, from + 36);
    return {
      timelineSlots: activeManifest.validTimes.slice(from, to),
      defaultIndex: startIdx - from,
    };
  }, [activeManifest, clockTick]);

  const timeIndex = useMemo(() => {
    if (timelineSlots.length === 0) return 0;
    if (!selectedValidTimeIso) {
      return Math.min(defaultIndex, timelineSlots.length - 1);
    }
    const exact = timelineSlots.indexOf(selectedValidTimeIso);
    if (exact >= 0) return exact;
    const targetMs = Date.parse(selectedValidTimeIso);
    if (!Number.isFinite(targetMs)) {
      return Math.min(defaultIndex, timelineSlots.length - 1);
    }
    return findClosestValidTimeIndex(timelineSlots, targetMs);
  }, [timelineSlots, selectedValidTimeIso, defaultIndex]);

  const currentValidTime = timelineSlots[timeIndex] ?? null;
  const effectiveShownTime = displayedValidTime ?? currentValidTime;

  const legend = useMemo(
    () =>
      buildLegendForLayer(layerId, settings.theme === 'dark', {
        temp: settings.tempUnit,
        wind: settings.windUnit,
        pressure: settings.pressureUnit,
      }),
    [layerId, settings.theme, settings.tempUnit, settings.windUnit, settings.pressureUnit]
  );

  // Load spatial manifests and refresh periodically while map remains open (M1, M3)
  useEffect(() => {
    let alive = true;
    const loadManifests = (force = false) => {
      fetchSpatialManifests(force)
        .then((list) => {
          if (!alive) return;
          setManifests(list);
          setManifestError(null);
          setClockTick((t) => t + 1);
        })
        .catch((err) => {
          if (!alive) return;
          setManifestError(err instanceof Error ? err.message : 'Ошибка загрузки карты');
        });
    };

    loadManifests(false);

    const intervalId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        loadManifests(true);
      }
    }, 15 * 60 * 1000);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadManifests(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      alive = false;
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Load hourly UTC temperature pin series for reference cities + active city + favorites (H10)
  useEffect(() => {
    const seen = new Set<string>();
    const list: City[] = [];
    for (const c of [activeCity, ...favorites, ...MAP_REFERENCE_CITIES]) {
      const k = `${c.latitude.toFixed(1)}_${c.longitude.toFixed(1)}`;
      if (seen.has(k)) continue;
      seen.add(k);
      list.push(c);
    }
    const ctrl = new AbortController();
    fetchCityPinsSeries(list.slice(0, 30), ctrl.signal)
      .then((series) => {
        if (!ctrl.signal.aborted) setPinSeries(series);
      })
      .catch(() => {
        // non-fatal
      });
    return () => ctrl.abort();
  }, [activeCity, favorites]);

  const pins = useMemo(
    () => resolveCityPinsForTime(pinSeries, effectiveShownTime),
    [pinSeries, effectiveShownTime]
  );

  // Initialize MapLibre GL map with WebGL2 failure guard (C1, H1, M2, M15)
  useEffect(() => {
    ensureOmProtocol();
    if (!containerRef.current) return;

    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container: containerRef.current,
        style: getBaseStyleUrl(settings.theme),
        center: [activeCity.longitude, activeCity.latitude],
        zoom: 5.4,
        minZoom: 2.2,
        maxZoom: 12,
        pitchWithRotate: false,
        attributionControl: { compact: true },
      });
    } catch (err) {
      setMapInitError(
        err instanceof Error
          ? `Карта недоступна (WebGL2): ${err.message}`
          : 'Не удалось инициализировать WebGL2-карту'
      );
      return;
    }

    setMapInitError(null);
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    mapRef.current = map;
    themeRef.current = settings.theme;
    styleReadyRef.current = false;

    const onStyleLoad = () => {
      styleReadyRef.current = true;
      setStyleError(null);
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
      customizeBasemapStyle(map);
      syncOmBoundsFromMap(map);
      setStyleVersion((v) => v + 1);
    };

    const onMoveEnd = () => {
      if (!styleReadyRef.current) return;
      const expanded = syncOmBoundsFromMap(map);
      if (expanded) {
        setBoundsVersion((v) => v + 1);
      }
    };

    const onMapError = (e: maplibregl.ErrorEvent & { sourceId?: string; tile?: unknown }) => {
      const errName = (e.error as { name?: string } | undefined)?.name;
      if (errName === 'AbortError') return;
      if (!styleReadyRef.current && !e.sourceId) {
        setStyleError('Не удалось загрузить подложку карты');
        setLayerLoading(false);
        return;
      }
      const pending = pendingFrameRef.current;
      const active = activeFrameRef.current;
      const matchesPending =
        pending != null &&
        (e.sourceId === pending.rasterSourceId || e.sourceId === pending.contourSourceId);
      const matchesActive =
        active != null &&
        (e.sourceId === active.rasterSourceId || e.sourceId === active.contourSourceId);
      if (matchesPending) {
        if (!e.tile) {
          // Source/TileJSON-level fatal error
          pending.fatalSourceError = true;
          removeFrameGroup(map, pending);
          pendingFrameRef.current = null;
          setLayerLoading(false);
          setLayerError('Ошибка загрузки погодного слоя');
          setIsPlaying(false);
        } else {
          pending.erroredTiles += 1;
        }
      } else if (matchesActive) {
        if (!e.tile) {
          setLayerError('Ошибка обновления погодного слоя');
        } else {
          active.erroredTiles += 1;
        }
      }
    };

    map.on('style.load', onStyleLoad);
    map.on('moveend', onMoveEnd);
    map.on('error', onMapError);

    // Observe attribution control height so .map-bottom-bar never overlaps expanded attribution (M15)
    let attribObserver: ResizeObserver | null = null;
    const attribEl = containerRef.current.querySelector('.maplibregl-ctrl-bottom-right');
    if (attribEl && wrapperRef.current && typeof ResizeObserver !== 'undefined') {
      const wrapper = wrapperRef.current;
      const syncAttribHeight = () => {
        const h = Math.ceil(attribEl.getBoundingClientRect().height);
        wrapper.style.setProperty('--map-attrib-h', `${Math.max(24, h)}px`);
      };
      syncAttribHeight();
      attribObserver = new ResizeObserver(syncAttribHeight);
      attribObserver.observe(attribEl);
    }

    return () => {
      attribObserver?.disconnect();
      styleReadyRef.current = false;
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.off('style.load', onStyleLoad);
      map.off('moveend', onMoveEnd);
      map.off('error', onMapError);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Fly to newly selected active city
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.easeTo({ center: [activeCity.longitude, activeCity.latitude], duration: 700 });
  }, [activeCity.id, activeCity.latitude, activeCity.longitude]);

  // Switch basemap style on theme change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || themeRef.current === settings.theme) return;
    themeRef.current = settings.theme;
    styleReadyRef.current = false;
    activeFrameRef.current = null;
    pendingFrameRef.current = null;
    setStyleError(null);
    map.setStyle(getBaseStyleUrl(settings.theme));
  }, [settings.theme]);

  // Double-buffered weather layer + pressure contour vector layer (H1, H3, H8, M2)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !styleReadyRef.current) return;

    if (!activeManifest || !currentValidTime) {
      if (pendingFrameRef.current) {
        removeFrameGroup(map, pendingFrameRef.current);
        pendingFrameRef.current = null;
      }
      if (layerUnsupported && activeFrameRef.current) {
        removeFrameGroup(map, activeFrameRef.current);
        activeFrameRef.current = null;
      }
      setLayerLoading(false);
      return;
    }

    const meta = MAP_LAYERS.find((l) => l.id === layerId) ?? MAP_LAYERS[0];
    const isDark = settings.theme === 'dark';

    // Cancel any previously pending load
    if (pendingFrameRef.current) {
      removeFrameGroup(map, pendingFrameRef.current);
      pendingFrameRef.current = null;
    }

    // On layer switch (different variable), drop previous variable immediately to avoid mismatch
    if (activeFrameRef.current && activeFrameRef.current.layerId !== layerId) {
      removeFrameGroup(map, activeFrameRef.current);
      activeFrameRef.current = null;
    }

    syncOmBoundsFromMap(map);

    const frameId = ++frameSeqRef.current;
    const rasterSourceId = `om-weather-src-${frameId}`;
    const rasterLayerId = `om-weather-layer-${frameId}`;
    const hasExistingSameLayer = activeFrameRef.current != null;
    const beforeId = findFirstLabelLayerId(map);

    const rasterUrl = buildOmLayerUrl(activeManifest, layerId, currentValidTime, isDark, {
      contours: false,
    });

    const nextGroup: WeatherFrameGroup = {
      id: frameId,
      layerId,
      validTime: currentValidTime,
      rasterSourceId,
      rasterLayerId,
      loadedTiles: 0,
      erroredTiles: 0,
      fatalSourceError: false,
    };

    try {
      map.addSource(rasterSourceId, {
        type: 'raster',
        url: rasterUrl,
        tileSize: 512,
        maxzoom: 12,
      });

      map.addLayer(
        {
          id: rasterLayerId,
          type: 'raster',
          source: rasterSourceId,
          paint: {
            'raster-opacity': hasExistingSameLayer ? 0.01 : meta.opacity,
            'raster-fade-duration': 150,
          },
        },
        beforeId
      );

      if (meta.contours) {
        const contourSourceId = `om-contour-src-${frameId}`;
        const contourLayerId = `om-contour-layer-${frameId}`;
        const contourUrl = buildOmLayerUrl(activeManifest, layerId, currentValidTime, isDark, {
          contours: true,
        });
        nextGroup.contourSourceId = contourSourceId;
        nextGroup.contourLayerId = contourLayerId;

        map.addSource(contourSourceId, {
          type: 'vector',
          url: contourUrl,
          maxzoom: 12,
        });

        map.addLayer(
          {
            id: contourLayerId,
            type: 'line',
            source: contourSourceId,
            'source-layer': 'contours',
            layout: {
              'line-join': 'round',
              'line-cap': 'round',
            },
            paint: {
              'line-color': isDark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(20, 32, 56, 0.68)',
              'line-width': 1.4,
              'line-opacity': hasExistingSameLayer ? 0.01 : 0.88,
            },
          },
          beforeId
        );
      }
    } catch {
      removeFrameGroup(map, nextGroup);
      setLayerLoading(false);
      setLayerError('Не удалось подключить слой карты');
      return;
    }

    pendingFrameRef.current = nextGroup;
    setLayerLoading(true);
    setLayerError(null);

    let settled = false;

    const promoteIfReady = (e?: maplibregl.MapSourceDataEvent) => {
      if (settled || pendingFrameRef.current?.id !== frameId) return;
      if (
        e &&
        (e.sourceId === rasterSourceId || e.sourceId === nextGroup.contourSourceId) &&
        e.tile &&
        (e.tile as { state?: string }).state === 'loaded'
      ) {
        nextGroup.loadedTiles += 1;
      }
      if (!map.getSource(rasterSourceId) || !map.isSourceLoaded(rasterSourceId)) return;
      if (
        nextGroup.contourSourceId &&
        (!map.getSource(nextGroup.contourSourceId) || !map.isSourceLoaded(nextGroup.contourSourceId))
      ) {
        return;
      }

      settled = true;
      // Only fail if ALL attempted tiles errored (do not fail on a single transient tile miss)
      if (nextGroup.fatalSourceError || (nextGroup.erroredTiles > 0 && nextGroup.loadedTiles === 0)) {
        removeFrameGroup(map, nextGroup);
        pendingFrameRef.current = null;
        setLayerLoading(false);
        setLayerError('Ошибка загрузки погодного слоя');
        setIsPlaying(false);
        return;
      }

      if (map.getLayer(rasterLayerId)) {
        map.setPaintProperty(rasterLayerId, 'raster-opacity', meta.opacity);
      }
      if (nextGroup.contourLayerId && map.getLayer(nextGroup.contourLayerId)) {
        map.setPaintProperty(nextGroup.contourLayerId, 'line-opacity', 0.88);
      }

      const prevActive = activeFrameRef.current;
      activeFrameRef.current = nextGroup;
      pendingFrameRef.current = null;
      if (prevActive && prevActive.id !== nextGroup.id) {
        removeFrameGroup(map, prevActive);
      }

      setDisplayedValidTime(currentValidTime);
      setLayerLoading(false);
      setLayerError(null);
    };

    const onIdle = () => promoteIfReady();
    map.on('sourcedata', promoteIfReady);
    map.on('idle', onIdle);
    promoteIfReady();

    return () => {
      settled = true;
      map.off('sourcedata', promoteIfReady);
      map.off('idle', onIdle);
      if (pendingFrameRef.current?.id === frameId) {
        removeFrameGroup(map, pendingFrameRef.current);
        pendingFrameRef.current = null;
      }
    };
  }, [activeManifest, currentValidTime, layerId, layerUnsupported, settings.theme, styleVersion, boundsVersion]);

  // Render city temperature pins synced to displayed timeline timestamp (H10)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const timeNote = effectiveShownTime
      ? ` (${formatTimelineDay(effectiveShownTime, timeZone)}, ${formatTimelineTime(effectiveShownTime, timeZone, true)})`
      : '';

    for (const pin of pins) {
      const el = document.createElement('button');
      el.type = 'button';
      const isActive = isSameCity(
        { id: pin.id, name: pin.name, latitude: pin.latitude, longitude: pin.longitude },
        activeCity
      );
      el.className = `map-temp-pin ${isActive ? 'is-active' : ''}`;
      el.textContent = formatTemp(pin.temperature, settings.tempUnit);
      el.title = `${pin.name}: ${formatTemp(pin.temperature, settings.tempUnit)}${timeNote}`;
      el.onclick = () => {
        map.easeTo({ center: [pin.longitude, pin.latitude], zoom: Math.max(map.getZoom(), 6.5) });
      };
      const marker = new maplibregl.Marker({ element: el, offset: [0, -18] })
        .setLngLat([pin.longitude, pin.latitude])
        .addTo(map);
      markersRef.current.push(marker);
    }
  }, [pins, settings.tempUnit, activeCity, effectiveShownTime, timeZone]);

  // Autoplay waits until current frame finishes loading before advancing (H3)
  useEffect(() => {
    if (!isPlaying || timelineSlots.length < 2 || layerLoading || layerError) return;
    const id = window.setTimeout(() => {
      const nextIdx = (timeIndex + 1) % timelineSlots.length;
      setSelectedValidTimeIso(timelineSlots[nextIdx]);
    }, 1100);
    return () => window.clearTimeout(id);
  }, [isPlaying, layerLoading, layerError, timelineSlots, timeIndex]);

  // Wind particles Canvas overlay (active only on wind tab; H11, M4)
  const activeModelId = activeManifest?.modelId ?? null;

  const refreshWindField = useCallback(
    async (signal: AbortSignal) => {
      const map = mapRef.current;
      if (!map || !currentValidTime || !activeModelId) {
        windFieldRef.current = null;
        return;
      }
      const b = map.getBounds();
      try {
        const field = await fetchWindGridField(
          {
            west: b.getWest(),
            east: b.getEast(),
            south: b.getSouth(),
            north: b.getNorth(),
          },
          currentValidTime,
          activeModelId,
          signal
        );
        if (!signal.aborted) {
          windFieldRef.current = field;
        }
      } catch {
        if (!signal.aborted) {
          windFieldRef.current = null;
        }
      }
    },
    [currentValidTime, activeModelId]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const map = mapRef.current;
    if (!canvas || !map || layerId !== 'wind' || !currentValidTime || !activeModelId) {
      windFieldRef.current = null;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    // Immediately drop stale wind field from previous timestamp/model (H11)
    windFieldRef.current = null;
    {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }

    let rafId = 0;
    let disposed = false;
    let fetchCtrl = new AbortController();
    let fetchTimer = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];
    const particleCount = 180;
    const spawn = (w: number, h: number): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      age: Math.random() * 60,
      maxAge: 55 + Math.random() * 55,
    });

    const rect0 = canvas.getBoundingClientRect();
    for (let i = 0; i < particleCount; i++) {
      particles.push(spawn(rect0.width, rect0.height));
    }

    const triggerFetch = () => {
      fetchCtrl.abort();
      fetchCtrl = new AbortController();
      window.clearTimeout(fetchTimer);
      fetchTimer = window.setTimeout(() => {
        void refreshWindField(fetchCtrl.signal);
      }, 200);
    };
    triggerFetch();

    const onMoveStart = () => {
      // Clear stale field immediately on pan/zoom so particles never render for old bounds (H11)
      windFieldRef.current = null;
      const ctx = canvas.getContext('2d');
      const r = canvas.getBoundingClientRect();
      ctx?.clearRect(0, 0, r.width, r.height);
    };

    map.on('resize', resize);
    map.on('movestart', onMoveStart);
    map.on('moveend', triggerFetch);

    const isDark = settings.theme === 'dark';

    const draw = () => {
      if (disposed) return;
      const ctx = canvas.getContext('2d');
      const r = canvas.getBoundingClientRect();
      const w = r.width;
      const h = r.height;
      if (ctx && w > 0 && h > 0) {
        ctx.globalCompositeOperation = 'destination-in';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.88)';
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';

        const field = windFieldRef.current;
        if (field && field.validTimeIso === currentValidTime && field.modelId === activeModelId) {
          const bearingRad = (map.getBearing() * Math.PI) / 180;
          const cosB = Math.cos(bearingRad);
          const sinB = Math.sin(bearingRad);

          ctx.lineWidth = 1.35;
          ctx.lineCap = 'round';
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (p.age > p.maxAge || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
              particles[i] = spawn(w, h);
              continue;
            }
            const ll = map.unproject([p.x, p.y]);
            const sample = sampleWindField(field, ll.lng, ll.lat);
            if (!sample) {
              particles[i] = spawn(w, h);
              continue;
            }
            const [u, v] = sample;
            const speed = Math.hypot(u, v);
            if (speed < 0.25) {
              p.age += 2;
              continue;
            }
            const scale = 0.22;
            // Rotate geographic (east=u, north=v) into screen space using map bearing (M4)
            const dx = (u * cosB - v * sinB) * scale;
            const dy = (-u * sinB - v * cosB) * scale;
            const nx = p.x + dx;
            const ny = p.y + dy;
            const alpha = Math.min(0.85, 0.22 + speed / 22);
            ctx.strokeStyle = isDark
              ? `rgba(220, 240, 255, ${alpha.toFixed(2)})`
              : `rgba(24, 56, 108, ${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nx, ny);
            ctx.stroke();
            p.x = nx;
            p.y = ny;
            p.age += 1;
          }
        }
      }
      rafId = window.requestAnimationFrame(draw);
    };
    rafId = window.requestAnimationFrame(draw);

    return () => {
      disposed = true;
      windFieldRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fetchTimer);
      fetchCtrl.abort();
      map.off('resize', resize);
      map.off('movestart', onMoveStart);
      map.off('moveend', triggerFetch);
    };
  }, [layerId, currentValidTime, activeModelId, refreshWindField, settings.theme]);

  // Show ~9 clickable/scannable time ticks across the bottom bar
  const stepPreview = useMemo(() => {
    const start = Math.max(0, Math.min(timeIndex - 2, timelineSlots.length - 9));
    return timelineSlots.slice(start, start + 9).map((iso, i) => ({
      iso,
      idx: start + i,
    }));
  }, [timelineSlots, timeIndex]);

  const statusError = mapInitError ?? styleError ?? manifestError ?? layerError;

  return (
    <div className="weather-map-page">
      <div ref={wrapperRef} className="weather-map-container">
        {mapInitError ? (
          <div className="map-fallback-state">
            <div className="card state-card">
              <h2>Карта недоступна</h2>
              <p className="muted">{mapInitError}</p>
              <p className="muted">Остальные разделы прогноза продолжают работать.</p>
            </div>
          </div>
        ) : (
          <>
            <div ref={containerRef} className="weather-map-gl" />
            <canvas ref={canvasRef} className="weather-map-wind-canvas" />

            {/* Top-left layer switcher & model status stacked cleanly (never overlaps on wrap) */}
            <div className="map-top-left">
              <div className="map-layers-bar" role="tablist" aria-label="Слои карты">
                {MAP_LAYERS.map((layer) => (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={layerId === layer.id}
                    className={`map-layer-pill ${layerId === layer.id ? 'is-active' : ''}`}
                    onClick={() => setLayerId(layer.id)}
                  >
                    {layer.label}
                  </button>
                ))}
              </div>

              <div className="map-status-chip">
                {statusError ? (
                  <span className="is-error-text">{statusError}</span>
                ) : layerUnsupported ? (
                  <span className="is-error-text">Выбранный слой не поддерживается моделью</span>
                ) : layerLoading ? (
                  <span>
                    Загрузка слоя…
                    {displayedValidTime && displayedValidTime !== currentValidTime
                      ? ` (показано ${formatTimelineTime(displayedValidTime, timeZone, true)})`
                      : ''}
                  </span>
                ) : activeManifest ? (
                  <span>
                    Модель: <strong>{activeManifest.modelId.toUpperCase()}</strong>
                    {layerId === 'wind' ? ' · частицы ветра' : ''}
                    {layerId === 'pressure' ? ' · изобары' : ''}
                  </span>
                ) : (
                  <span>Загрузка слоёв…</span>
                )}
              </div>
            </div>

            {/* Bottom bar: timeline scrubber + color legend (flex, never overlaps) */}
            <div className="map-bottom-bar">
              {timelineSlots.length > 0 && currentValidTime ? (
                <div className="map-timeline-card">
                  <div className="map-timeline-controls">
                    <button
                      type="button"
                      className="map-icon-btn"
                      onClick={() => setIsPlaying((p) => !p)}
                      title={isPlaying ? 'Пауза' : 'Автовоспроизведение'}
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <button
                      type="button"
                      className="map-icon-btn"
                      onClick={() =>
                        setSelectedValidTimeIso(timelineSlots[Math.max(0, timeIndex - 1)])
                      }
                      disabled={timeIndex <= 0}
                      aria-label="Предыдущий шаг"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <div className="map-timeline-now">
                      <span className="map-timeline-day">
                        {formatTimelineDay(effectiveShownTime ?? currentValidTime, timeZone)}
                      </span>
                      <span className="map-timeline-hour">
                        {formatTimelineTime(effectiveShownTime ?? currentValidTime, timeZone, true)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="map-icon-btn"
                      onClick={() =>
                        setSelectedValidTimeIso(
                          timelineSlots[Math.min(timelineSlots.length - 1, timeIndex + 1)]
                        )
                      }
                      disabled={timeIndex >= timelineSlots.length - 1}
                      aria-label="Следующий шаг"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="map-timeline-ticks">
                    {stepPreview.map(({ iso, idx }) => (
                      <button
                        key={iso}
                        type="button"
                        className={`map-tick ${idx === timeIndex ? 'is-active' : ''}`}
                        onClick={() => setSelectedValidTimeIso(iso)}
                      >
                        {formatTimelineTime(iso, timeZone)}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div />
              )}

              <div className="map-legend-card">
                <div className="map-legend-head">
                  <span>{MAP_LAYERS.find((l) => l.id === layerId)?.label}</span>
                  <span className="muted">{legend.unit}</span>
                </div>
                <div className="map-legend-bar" style={{ background: legend.gradientCss }} />
                <div className="map-legend-labels">
                  {legend.ticks.map((tick, idx) => (
                    <span
                      key={`${tick.label}-${idx}`}
                      className="map-legend-tick"
                      style={{
                        left: `${tick.pct}%`,
                        transform:
                          tick.pct <= 2
                            ? 'translateX(0)'
                            : tick.pct >= 96
                              ? 'translateX(-100%)'
                              : 'translateX(-50%)',
                      }}
                    >
                      {tick.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
