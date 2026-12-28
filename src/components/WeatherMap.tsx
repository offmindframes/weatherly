import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getValueFromLatLong } from '@openmeteo/weather-map-layer';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Gauge,
  Leaf,
  Loader2,
  LocateFixed,
  Minus,
  Pause,
  Play,
  Plus,
  Snowflake,
  Thermometer,
  Wind,
  X,
} from 'lucide-react';
import * as maplibregl from 'maplibre-gl';
import {
  ensureOmProtocol,
  getBaseStyleUrl,
  prefetchOmVariable,
  syncOmBoundsFromMap,
} from '../services/mapProtocol';
import {
  applyLocalizedLabels,
  buildLegendForLayer,
  buildOmFileUrl,
  buildOmLayerUrl,
  customizeBasemapStyle,
  ensureManifestForLayer,
  fetchSpatialManifests,
  fetchWindGridField,
  findClosestValidTimeIndex,
  findFirstLabelLayerId,
  getMapLayerMeta,
  getMapLayers,
  resolveManifestForLayer,
  sampleWindField,
  SpatialModelManifest,
  WindGridField,
} from '../services/openMeteoMap';
import { fmt, t } from '../i18n';
import { AppSettings, City, MapLayerId, ModuleToggles, ResolvedTheme } from '../types/weather';
import { formatRequestErrorRu } from '../utils/errors';
import { formatPressure, formatTemp, formatWind, windDirectionLabel } from '../utils/format';
import { triggerTapPulse } from '../utils/tapPulse';

interface WeatherMapProps {
  activeCity: City;
  settings: AppSettings;
  resolvedTheme: ResolvedTheme;
  timeZone?: string;
  isMobile: boolean;
  cityFocusSeq: number;
  geoLoading: boolean;
  onGeolocate: () => void;
}

const RAIL_SLOT_W = 65;

function renderLayerIcon(id: MapLayerId, size = 17): React.ReactNode {
  switch (id) {
    case 'precipitation':
      return <CloudRain size={size} aria-hidden="true" />;
    case 'temperature':
      return <Thermometer size={size} aria-hidden="true" />;
    case 'wind':
      return <Wind size={size} aria-hidden="true" />;
    case 'pressure':
      return <Gauge size={size} aria-hidden="true" />;
    case 'snow_depth':
      return <Snowflake size={size} aria-hidden="true" />;
    case 'air_quality':
      return <Leaf size={size} aria-hidden="true" />;
  }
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
  modelId: string;
  omUrl: string;
  rasterSourceId: string;
  rasterLayerId: string;
  contourSourceId?: string;
  contourLayerId?: string;
  loadedTiles: number;
  erroredTiles: number;
  fatalSourceError: boolean;
}

interface MapPointProbe {
  lng: number;
  lat: number;
  screenX: number;
  screenY: number;
  layerId: MapLayerId;
  value: number;
  direction?: number;
}

function getEffectiveTimeZone(timeZone?: string): { tz: string; isExplicitUtc: boolean } {
  if (timeZone) {
    try {
      new Intl.DateTimeFormat(t.locale, { timeZone }).format(new Date());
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
  const formatted = new Intl.DateTimeFormat(t.locale, {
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

  if (diffDays === 0) return t.common.today;
  if (diffDays === 1) return t.common.tomorrow;
  if (diffDays === -1) return t.common.yesterday;
  return new Intl.DateTimeFormat(t.locale, {
    timeZone: tz,
    day: 'numeric',
    month: 'short',
  }).format(d);
}

function formatProbeValue(
  layerId: MapLayerId,
  value: number,
  direction: number | undefined,
  settings: AppSettings
): string {
  switch (layerId) {
    case 'temperature':
      return formatTemp(value, settings.tempUnit);
    case 'wind': {
      const speed = formatWind(value, settings.windUnit);
      const dir = direction != null && Number.isFinite(direction) ? windDirectionLabel(direction) : '';
      return dir ? `${speed} · ${dir}` : speed;
    }
    case 'pressure':
      return formatPressure(value, settings.pressureUnit);
    case 'snow_depth': {
      const cm = Math.max(0, value * 100);
      if (cm < 0.05) return `0 ${t.units.snowCm}`;
      if (cm < 10) return `${(Math.round(cm * 10) / 10).toString().replace('.', ',')} ${t.units.snowCm}`;
      return `${Math.round(cm)} ${t.units.snowCm}`;
    }
    case 'air_quality': {
      const pm = Math.max(0, value);
      const num = pm < 10 ? (Math.round(pm * 10) / 10).toString().replace('.', ',') : String(Math.round(pm));
      const level =
        pm <= 10
          ? t.pm25Quality.excellent
          : pm <= 20
            ? t.pm25Quality.good
            : pm <= 25
              ? t.pm25Quality.moderate
              : pm <= 50
                ? t.pm25Quality.poor
                : pm <= 75
                  ? t.pm25Quality.veryPoor
                  : t.pm25Quality.hazardous;
      return `${num} ${t.units.airPmUnit} · ${level}`;
    }
    default:
      return '—';
  }
}

function isMapLayerEnabled(id: MapLayerId, toggles: ModuleToggles): boolean {
  switch (id) {
    case 'precipitation':
      return toggles.mapLayerPrecipitation;
    case 'temperature':
      return toggles.mapLayerTemperature;
    case 'wind':
      return toggles.mapLayerWind;
    case 'pressure':
      return toggles.mapLayerPressure;
    case 'snow_depth':
      return toggles.mapLayerSnowDepth;
    case 'air_quality':
      return toggles.mapLayerAirQuality;
  }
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
  settings,
  resolvedTheme,
  timeZone,
  isMobile,
  cityFocusSeq,
  geoLoading,
  onGeolocate,
}) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const zoomStackRef = useRef<HTMLDivElement>(null);
  const layerPickRef = useRef<HTMLDivElement>(null);
  const layerTriggerRef = useRef<HTMLButtonElement>(null);
  const desktopLayersRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const cityMarkerRef = useRef<maplibregl.Marker | null>(null);
  const initialCityRef = useRef(activeCity);
  const didMountCityEffectRef = useRef(false);
  const themeRef = useRef<ResolvedTheme>(resolvedTheme);
  const languageRef = useRef(settings.language);
  const windFieldRef = useRef<WindGridField | null>(null);
  const styleReadyRef = useRef(false);
  const frameSeqRef = useRef(0);
  const activeFrameRef = useRef<WeatherFrameGroup | null>(null);
  const pendingFrameRef = useRef<WeatherFrameGroup | null>(null);
  const retiringFramesRef = useRef<Map<number, { group: WeatherFrameGroup; rafId: number }>>(new Map());
  const boundsTimerRef = useRef<number | null>(null);
  const pointerDownRef = useRef<{ x: number; y: number; button: number } | null>(null);
  const probeSeqRef = useRef(0);
  const probeCoordsRef = useRef<{ lng: number; lat: number } | null>(null);
  const railScrubRef = useRef<{
    pointerId: number;
    startX: number;
    startIndex: number;
    dragged: boolean;
  } | null>(null);
  const suppressRailClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | null>(null);

  const visibleLayers = useMemo(
    () => getMapLayers().filter((l) => isMapLayerEnabled(l.id, settings.toggles)),
    [settings.toggles, settings.language]
  );
  const noLayersEnabled = visibleLayers.length === 0;
  const isLeftHand = isMobile && settings.toggles.mapLeftHand;

  const [layerId, setLayerId] = useState<MapLayerId>(
    () => getMapLayers().find((l) => isMapLayerEnabled(l.id, settings.toggles))?.id ?? 'precipitation'
  );
  const [displayedLayerId, setDisplayedLayerId] = useState<MapLayerId>(layerId);
  const [layerMenuOpen, setLayerMenuOpen] = useState(false);
  const [railDragPx, setRailDragPx] = useState(0);
  const [isRailDragging, setIsRailDragging] = useState(false);

  useEffect(() => {
    if (visibleLayers.length > 0 && !visibleLayers.some((l) => l.id === layerId)) {
      setLayerId(visibleLayers[0].id);
      setSelectedValidTimeIso(null);
      setIsPlaying(false);
    }
    if (visibleLayers.length === 0) {
      setIsPlaying(false);
      setLayerMenuOpen(false);
    }
  }, [layerId, visibleLayers]);

  useEffect(() => {
    if (!isMobile && layerMenuOpen) {
      setLayerMenuOpen(false);
    }
  }, [isMobile, layerMenuOpen]);

  useEffect(() => {
    if (!layerMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (layerPickRef.current && !layerPickRef.current.contains(e.target as Node)) {
        setLayerMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        setLayerMenuOpen(false);
        layerTriggerRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [layerMenuOpen]);

  useEffect(() => {
    return () => {
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
        suppressClickTimerRef.current = null;
      }
    };
  }, []);
  const [displayedModelId, setDisplayedModelId] = useState<string | null>(null);
  const [hasRenderedFrame, setHasRenderedFrame] = useState(false);
  const [manifests, setManifests] = useState<SpatialModelManifest[]>([]);
  const [supplementaryLoading, setSupplementaryLoading] = useState(false);
  const [checkedSupplementaryLayers, setCheckedSupplementaryLayers] = useState<Record<string, boolean>>({});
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
  const [pointProbe, setPointProbe] = useState<MapPointProbe | null>(null);

  const activeManifest = useMemo(() => {
    if (manifests.length === 0) return null;
    return resolveManifestForLayer(manifests, layerId);
  }, [manifests, layerId]);

  const needsSupplementaryLookup =
    manifests.length > 0 && activeManifest === null && !checkedSupplementaryLayers[layerId];
  const layerUnsupported =
    manifests.length > 0 &&
    !supplementaryLoading &&
    !needsSupplementaryLookup &&
    activeManifest === null;

  // Lazily fetch supplementary spatial models (e.g. ecmwf_ifs025 for snow_depth) when primary lacks a variable
  useEffect(() => {
    if (manifests.length === 0 || activeManifest !== null || checkedSupplementaryLayers[layerId]) {
      setSupplementaryLoading(false);
      return;
    }
    let alive = true;
    setSupplementaryLoading(true);
    ensureManifestForLayer(manifests, layerId)
      .then((updated) => {
        if (!alive) return;
        if (updated.length > manifests.length) {
          setManifests(updated);
        }
      })
      .finally(() => {
        if (alive) {
          setCheckedSupplementaryLayers((prev) => (prev[layerId] ? prev : { ...prev, [layerId]: true }));
          setSupplementaryLoading(false);
        }
      });
    return () => {
      alive = false;
    };
  }, [manifests, activeManifest, layerId, checkedSupplementaryLayers]);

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

  // Keep legend synchronized with the actually rendered layer on screen
  const legendLayerId = hasRenderedFrame ? displayedLayerId : layerId;
  const legend = useMemo(
    () =>
      buildLegendForLayer(legendLayerId, resolvedTheme === 'dark', {
        temp: settings.tempUnit,
        wind: settings.windUnit,
        pressure: settings.pressureUnit,
      }),
    [legendLayerId, resolvedTheme, settings.tempUnit, settings.windUnit, settings.pressureUnit, settings.language]
  );

  // Load spatial manifests and refresh periodically while map remains open
  useEffect(() => {
    let alive = true;
    const loadManifests = (force = false) => {
      fetchSpatialManifests(force)
        .then((list) => {
          if (!alive) return;
          setManifests((prev) => {
            if (force || prev.length <= list.length) return list;
            const merged = [...list];
            for (const m of prev) {
              if (!merged.some((x) => x.modelId === m.modelId)) merged.push(m);
            }
            return merged;
          });
          setManifestError(null);
          setClockTick((t) => t + 1);
        })
        .catch((err) => {
          if (!alive) return;
          setManifestError(formatRequestErrorRu(err, 'map'));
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

  const flushRetiringFrames = useCallback((map: maplibregl.Map) => {
    for (const { group, rafId } of retiringFramesRef.current.values()) {
      window.cancelAnimationFrame(rafId);
      removeFrameGroup(map, group);
    }
    retiringFramesRef.current.clear();
  }, []);

  const sampleProbeAt = useCallback(async (lng: number, lat: number) => {
    const map = mapRef.current;
    const active = activeFrameRef.current;
    if (!map || !active || active.layerId === 'precipitation') {
      probeCoordsRef.current = null;
      setPointProbe(null);
      return;
    }

    const seq = ++probeSeqRef.current;
    probeCoordsRef.current = { lng, lat };

    try {
      const res = await getValueFromLatLong(lat, lng, active.omUrl, map.getZoom());
      if (seq !== probeSeqRef.current || mapRef.current !== map) return;
      if (!Number.isFinite(res.value)) {
        probeCoordsRef.current = null;
        setPointProbe(null);
        return;
      }
      const pt = map.project([lng, lat]);
      setPointProbe({
        lng,
        lat,
        screenX: pt.x,
        screenY: pt.y,
        layerId: active.layerId,
        value: res.value,
        direction: res.direction,
      });
    } catch {
      if (seq === probeSeqRef.current) {
        probeCoordsRef.current = null;
        setPointProbe(null);
      }
    }
  }, []);

  // Initialize MapLibre GL map locked strictly to 2D (no rotation/pitch)
  useEffect(() => {
    ensureOmProtocol();
    const container = containerRef.current;
    if (!container) return;

    const startCity = initialCityRef.current;
    let map: maplibregl.Map;
    try {
      map = new maplibregl.Map({
        container,
        style: getBaseStyleUrl(themeRef.current),
        center: [startCity.longitude, startCity.latitude],
        zoom: 5.4,
        minZoom: 2.2,
        maxZoom: 12,
        bearing: 0,
        pitch: 0,
        minPitch: 0,
        maxPitch: 0,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: { compact: true },
      });
    } catch (err) {
      setMapInitError(
        err instanceof Error
          ? fmt(t.map.webglError, { message: err.message })
          : t.map.webglGenericError
      );
      return;
    }

    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();

    setMapInitError(null);
    mapRef.current = map;
    styleReadyRef.current = false;

    const cityDotEl = document.createElement('div');
    cityDotEl.className = 'map-city-dot';
    cityMarkerRef.current = new maplibregl.Marker({ element: cityDotEl })
      .setLngLat([startCity.longitude, startCity.latitude])
      .addTo(map);

    let userToggledAttrib = false;
    const attribToggleBtn = container.querySelector('.maplibregl-ctrl-attrib-button');
    const onAttribToggleClick = () => {
      userToggledAttrib = true;
    };
    attribToggleBtn?.addEventListener('click', onAttribToggleClick);

    const collapseMobileAttribution = () => {
      if (window.innerWidth > 720 || userToggledAttrib) return;
      const attrib = container.querySelector('.maplibregl-ctrl-attrib');
      if (!attrib) return;
      if (attrib.classList.contains('maplibregl-compact-show') || attrib.hasAttribute('open')) {
        attrib.classList.remove('maplibregl-compact-show');
        attrib.removeAttribute('open');
        if ('open' in attrib) {
          (attrib as HTMLDetailsElement).open = false;
        }
      }
    };
    const scheduleCollapseMobileAttribution = () => {
      if (window.innerWidth > 720 || userToggledAttrib) return;
      queueMicrotask(collapseMobileAttribution);
    };
    collapseMobileAttribution();

    const onStyleLoad = () => {
      styleReadyRef.current = true;
      setStyleError(null);
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
      retiringFramesRef.current.clear();
      setHasRenderedFrame(false);
      customizeBasemapStyle(map, languageRef.current);
      syncOmBoundsFromMap(map);
      collapseMobileAttribution();
      setStyleVersion((v) => v + 1);
    };

    const onMove = () => {
      if (map.getBearing() !== 0) map.setBearing(0);
      if (map.getPitch() !== 0) map.setPitch(0);
      const coords = probeCoordsRef.current;
      if (coords) {
        const pt = map.project([coords.lng, coords.lat]);
        setPointProbe((prev) => (prev ? { ...prev, screenX: pt.x, screenY: pt.y } : null));
      }
    };

    const onMoveStart = () => {
      if (boundsTimerRef.current !== null) {
        window.clearTimeout(boundsTimerRef.current);
        boundsTimerRef.current = null;
      }
    };

    const onMoveEnd = () => {
      if (!styleReadyRef.current) return;
      if (boundsTimerRef.current !== null) {
        window.clearTimeout(boundsTimerRef.current);
      }
      boundsTimerRef.current = window.setTimeout(() => {
        boundsTimerRef.current = null;
        if (!styleReadyRef.current || mapRef.current !== map) return;
        const expanded = syncOmBoundsFromMap(map);
        if (expanded) {
          setBoundsVersion((v) => v + 1);
        }
      }, 240);
    };

    const onPointerDown = (ev: PointerEvent) => {
      pointerDownRef.current = { x: ev.clientX, y: ev.clientY, button: ev.button };
    };

    const onMapClick = (e: maplibregl.MapMouseEvent) => {
      const orig = e.originalEvent as MouseEvent | undefined;
      if (orig && orig.button !== 0) return;
      const down = pointerDownRef.current;
      if (down && orig) {
        if (down.button !== 0) return;
        const dist = Math.hypot(orig.clientX - down.x, orig.clientY - down.y);
        if (dist > 5) return;
      }
      void sampleProbeAt(e.lngLat.lng, e.lngLat.lat);
    };

    const onMapError = (e: maplibregl.ErrorEvent & { sourceId?: string; tile?: unknown }) => {
      const errName = (e.error as { name?: string } | undefined)?.name;
      if (errName === 'AbortError') return;
      if (!styleReadyRef.current && !e.sourceId) {
        setStyleError(t.map.basemapError);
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
          pending.fatalSourceError = true;
          removeFrameGroup(map, pending);
          pendingFrameRef.current = null;
          setLayerLoading(false);
          setLayerError(t.map.layerLoadError);
          setIsPlaying(false);
        } else {
          pending.erroredTiles += 1;
        }
      } else if (matchesActive) {
        if (!e.tile) {
          setLayerError(t.map.layerUpdateError);
        } else {
          active.erroredTiles += 1;
        }
      }
    };

    const mapCanvas = map.getCanvas();
    mapCanvas.addEventListener('pointerdown', onPointerDown);
    map.on('style.load', onStyleLoad);
    map.on('styledata', scheduleCollapseMobileAttribution);
    map.on('sourcedata', scheduleCollapseMobileAttribution);
    map.on('resize', scheduleCollapseMobileAttribution);
    map.on('move', onMove);
    map.on('movestart', onMoveStart);
    map.on('moveend', onMoveEnd);
    map.on('click', onMapClick);
    map.on('error', onMapError);

    // Observe container size, visualViewport & orientation so WebGL canvas stays sharp on mobile rotation/URL bar shifts
    let resizeRafId = 0;
    const scheduleMapResize = () => {
      if (resizeRafId) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        if (mapRef.current === map) {
          map.resize();
        }
      });
    };

    let containerResizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      containerResizeObserver = new ResizeObserver(scheduleMapResize);
      containerResizeObserver.observe(container);
    }
    window.visualViewport?.addEventListener('resize', scheduleMapResize);
    window.addEventListener('orientationchange', scheduleMapResize);

    // Observe attribution control height so .map-bottom-bar never overlaps expanded attribution
    let attribObserver: ResizeObserver | null = null;
    const attribEl = container.querySelector('.maplibregl-ctrl-bottom-right');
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
      containerResizeObserver?.disconnect();
      window.visualViewport?.removeEventListener('resize', scheduleMapResize);
      window.removeEventListener('orientationchange', scheduleMapResize);
      if (resizeRafId) {
        window.cancelAnimationFrame(resizeRafId);
        resizeRafId = 0;
      }
      if (boundsTimerRef.current !== null) {
        window.clearTimeout(boundsTimerRef.current);
        boundsTimerRef.current = null;
      }
      flushRetiringFrames(map);
      styleReadyRef.current = false;
      activeFrameRef.current = null;
      pendingFrameRef.current = null;
      cityMarkerRef.current?.remove();
      cityMarkerRef.current = null;
      attribToggleBtn?.removeEventListener('click', onAttribToggleClick);
      mapCanvas.removeEventListener('pointerdown', onPointerDown);
      map.off('style.load', onStyleLoad);
      map.off('styledata', scheduleCollapseMobileAttribution);
      map.off('sourcedata', scheduleCollapseMobileAttribution);
      map.off('resize', scheduleCollapseMobileAttribution);
      map.off('move', onMove);
      map.off('movestart', onMoveStart);
      map.off('moveend', onMoveEnd);
      map.off('click', onMapClick);
      map.off('error', onMapError);
      map.remove();
      mapRef.current = null;
    };
  }, [flushRetiringFrames, sampleProbeAt]);

  // Fly to newly selected active city or explicit geolocation update
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    cityMarkerRef.current?.setLngLat([activeCity.longitude, activeCity.latitude]);
    if (!didMountCityEffectRef.current) {
      didMountCityEffectRef.current = true;
      return;
    }
    probeSeqRef.current += 1;
    probeCoordsRef.current = null;
    setPointProbe(null);
    map.easeTo({ center: [activeCity.longitude, activeCity.latitude], duration: 700 });
  }, [activeCity.id, activeCity.latitude, activeCity.longitude, cityFocusSeq]);

  // Update basemap labels live on language switch
  useEffect(() => {
    languageRef.current = settings.language;
    const map = mapRef.current;
    if (map && styleReadyRef.current) {
      applyLocalizedLabels(map, settings.language);
    }
  }, [settings.language]);

  // Switch basemap style on theme change without leaving stale timers, probes or retiring frames
  useEffect(() => {
    const map = mapRef.current;
    if (!map || themeRef.current === resolvedTheme) return;
    themeRef.current = resolvedTheme;
    if (boundsTimerRef.current !== null) {
      window.clearTimeout(boundsTimerRef.current);
      boundsTimerRef.current = null;
    }
    probeSeqRef.current += 1;
    probeCoordsRef.current = null;
    setPointProbe(null);
    flushRetiringFrames(map);
    styleReadyRef.current = false;
    activeFrameRef.current = null;
    pendingFrameRef.current = null;
    setHasRenderedFrame(false);
    setStyleError(null);
    map.setStyle(getBaseStyleUrl(resolvedTheme));
  }, [resolvedTheme, flushRetiringFrames]);

  // Seamless double-buffered weather layer + pressure contour vector layer (no blank frames on switch)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !styleReadyRef.current) return;

    if (noLayersEnabled || !activeManifest || !currentValidTime) {
      if (pendingFrameRef.current) {
        removeFrameGroup(map, pendingFrameRef.current);
        pendingFrameRef.current = null;
      }
      if ((noLayersEnabled || layerUnsupported) && activeFrameRef.current) {
        flushRetiringFrames(map);
        removeFrameGroup(map, activeFrameRef.current);
        activeFrameRef.current = null;
        setHasRenderedFrame(false);
        probeCoordsRef.current = null;
        setPointProbe(null);
      }
      setLayerLoading(!noLayersEnabled && supplementaryLoading);
      return;
    }

    const meta = getMapLayerMeta(layerId);
    const isDark = resolvedTheme === 'dark';

    // Cancel any previously pending load while keeping the currently visible active frame intact
    if (pendingFrameRef.current) {
      removeFrameGroup(map, pendingFrameRef.current);
      pendingFrameRef.current = null;
    }

    syncOmBoundsFromMap(map);

    const frameId = ++frameSeqRef.current;
    const rasterSourceId = `om-weather-src-${frameId}`;
    const rasterLayerId = `om-weather-layer-${frameId}`;
    const hasExistingFrame = activeFrameRef.current != null;
    const beforeId = findFirstLabelLayerId(map);

    const rasterUrl = buildOmLayerUrl(activeManifest, layerId, currentValidTime, isDark, {
      contours: false,
    });

    const nextGroup: WeatherFrameGroup = {
      id: frameId,
      layerId,
      validTime: currentValidTime,
      modelId: activeManifest.modelId,
      omUrl: rasterUrl,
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
            'raster-opacity': hasExistingFrame ? 0.001 : meta.opacity,
            'raster-opacity-transition': { duration: 0, delay: 0 },
            'raster-fade-duration': 0,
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
              'line-opacity': hasExistingFrame ? 0.001 : 0.88,
              'line-opacity-transition': { duration: 0, delay: 0 },
            },
          },
          beforeId
        );
      }
    } catch {
      removeFrameGroup(map, nextGroup);
      setLayerLoading(false);
      setLayerError(t.map.layerAttachError);
      return;
    }

    pendingFrameRef.current = nextGroup;
    setLayerLoading(true);
    setLayerError(null);

    let settled = false;

    const promoteIfReady = (e?: maplibregl.MapSourceDataEvent, allowZeroTiles = false) => {
      if (settled || pendingFrameRef.current?.id !== frameId) return;
      if (
        e &&
        e.sourceId === rasterSourceId &&
        e.tile &&
        (e.tile as { state?: string }).state === 'loaded'
      ) {
        nextGroup.loadedTiles += 1;
      }
      if (!map.getSource(rasterSourceId) || !map.isSourceLoaded(rasterSourceId)) return;
      if (nextGroup.loadedTiles === 0 && nextGroup.erroredTiles === 0 && !allowZeroTiles) {
        return;
      }
      if (
        nextGroup.contourSourceId &&
        (!map.getSource(nextGroup.contourSourceId) || !map.isSourceLoaded(nextGroup.contourSourceId))
      ) {
        return;
      }

      settled = true;
      map.off('sourcedata', promoteIfReady);
      map.off('idle', onIdle);
      if (nextGroup.fatalSourceError || (nextGroup.erroredTiles > 0 && nextGroup.loadedTiles === 0)) {
        removeFrameGroup(map, nextGroup);
        pendingFrameRef.current = null;
        setLayerLoading(false);
        setLayerError(t.map.layerLoadError);
        setIsPlaying(false);
        return;
      }

      // Atomic 0ms opacity swap: reveal new frame and hide previous frame in the exact same WebGL render pass
      const prevActive = activeFrameRef.current;
      if (map.getLayer(rasterLayerId)) {
        map.setPaintProperty(rasterLayerId, 'raster-opacity', meta.opacity);
      }
      if (nextGroup.contourLayerId && map.getLayer(nextGroup.contourLayerId)) {
        map.setPaintProperty(nextGroup.contourLayerId, 'line-opacity', 0.88);
      }
      if (prevActive && prevActive.id !== nextGroup.id) {
        if (map.getLayer(prevActive.rasterLayerId)) {
          map.setPaintProperty(prevActive.rasterLayerId, 'raster-opacity', 0);
        }
        if (prevActive.contourLayerId && map.getLayer(prevActive.contourLayerId)) {
          map.setPaintProperty(prevActive.contourLayerId, 'line-opacity', 0);
        }
      }

      activeFrameRef.current = nextGroup;
      pendingFrameRef.current = null;

      if (prevActive && prevActive.id !== nextGroup.id) {
        const rafId = window.requestAnimationFrame(() => {
          retiringFramesRef.current.delete(prevActive.id);
          if (mapRef.current === map) {
            removeFrameGroup(map, prevActive);
          }
        });
        retiringFramesRef.current.set(prevActive.id, { group: prevActive, rafId });
      }

      setHasRenderedFrame(true);
      setDisplayedLayerId(nextGroup.layerId);
      setDisplayedValidTime(nextGroup.validTime);
      setDisplayedModelId(nextGroup.modelId);
      setLayerLoading(false);
      setLayerError(null);

      // Keep pinned point probe synced with the newly promoted layer/timestep (dismiss on precipitation)
      if (nextGroup.layerId === 'precipitation') {
        probeCoordsRef.current = null;
        setPointProbe(null);
      } else if (probeCoordsRef.current) {
        void sampleProbeAt(probeCoordsRef.current.lng, probeCoordsRef.current.lat);
      }
    };

    const onIdle = () => promoteIfReady(undefined, true);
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
  }, [
    noLayersEnabled,
    activeManifest,
    currentValidTime,
    layerId,
    layerUnsupported,
    supplementaryLoading,
    resolvedTheme,
    styleVersion,
    boundsVersion,
    flushRetiringFrames,
    sampleProbeAt,
  ]);

  // Background prefetch of adjacent hours (t+1, t+2, t-1) once the active frame finishes loading
  useEffect(() => {
    if (
      noLayersEnabled ||
      !hasRenderedFrame ||
      layerLoading ||
      !activeManifest ||
      !currentValidTime ||
      timelineSlots.length < 2
    ) {
      return;
    }
    const meta = getMapLayerMeta(layerId);

    const candidateIndices = [timeIndex + 1, timeIndex + 2, timeIndex - 1].filter(
      (idx) => idx >= 0 && idx < timelineSlots.length && idx !== timeIndex
    );
    if (candidateIndices.length === 0) return;

    const ctrl = new AbortController();
    const timer = window.setTimeout(() => {
      void (async () => {
        for (const idx of candidateIndices) {
          if (ctrl.signal.aborted) break;
          const slot = timelineSlots[idx];
          if (!slot) continue;
          const fileUrl = buildOmFileUrl(activeManifest, slot);
          try {
            await prefetchOmVariable(fileUrl, activeManifest.modelId, meta.variable, ctrl.signal);
          } catch {
            // Ignore background prefetch errors/aborts
          }
        }
      })();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [hasRenderedFrame, layerLoading, activeManifest, currentValidTime, layerId, timelineSlots, timeIndex, boundsVersion]);

  // Pre-warm supplementary manifests (snow_depth / air_quality) in background after first render
  useEffect(() => {
    if (noLayersEnabled || !hasRenderedFrame || manifests.length === 0) return;
    let alive = true;
    const targets: MapLayerId[] = [];
    if (settings.toggles.mapLayerSnowDepth) targets.push('snow_depth');
    if (settings.toggles.mapLayerAirQuality) targets.push('air_quality');
    const missing = targets.filter((id) => resolveManifestForLayer(manifests, id) === null);
    if (missing.length === 0) return;

    const timer = window.setTimeout(() => {
      void (async () => {
        let current = manifests;
        for (const id of missing) {
          if (!alive) return;
          try {
            const next = await ensureManifestForLayer(current, id);
            if (!alive) return;
            if (next.length > current.length) {
              current = next;
              setManifests((prev) => {
                const merged = [...prev];
                for (const m of next) {
                  if (!merged.some((x) => x.modelId === m.modelId)) merged.push(m);
                }
                return merged.length > prev.length ? merged : prev;
              });
            }
          } catch {
            // ignore background manifest pre-warm failures
          }
        }
      })();
    }, 600);

    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [noLayersEnabled, hasRenderedFrame, manifests, settings.toggles.mapLayerSnowDepth, settings.toggles.mapLayerAirQuality]);

  // Autoplay waits until current frame finishes loading before advancing
  useEffect(() => {
    if (!isPlaying || timelineSlots.length < 2 || layerLoading || layerError) return;
    const id = window.setTimeout(() => {
      const nextIdx = (timeIndex + 1) % timelineSlots.length;
      setSelectedValidTimeIso(timelineSlots[nextIdx]);
    }, 1100);
    return () => window.clearTimeout(id);
  }, [isPlaying, layerLoading, layerError, timelineSlots, timeIndex]);

  // Wind particles Canvas overlay: fetch in parallel with raster load, render once displayed frame matches
  const windFetchTime = layerId === 'wind' ? currentValidTime : null;
  const windFetchModelId = layerId === 'wind' ? (activeManifest?.modelId ?? null) : null;
  const windDisplayTime = displayedLayerId === 'wind' ? displayedValidTime : null;
  const windDisplayModelId = displayedLayerId === 'wind' ? displayedModelId : null;

  const refreshWindField = useCallback(
    async (signal: AbortSignal) => {
      const map = mapRef.current;
      if (!map || !windFetchTime || !windFetchModelId) {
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
          windFetchTime,
          windFetchModelId,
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
    [windFetchTime, windFetchModelId]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const map = mapRef.current;
    if (!canvas || !map || (layerId !== 'wind' && displayedLayerId !== 'wind') || !windFetchTime || !windFetchModelId) {
      windFieldRef.current = null;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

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
      windFieldRef.current = null;
      const ctx = canvas.getContext('2d');
      const r = canvas.getBoundingClientRect();
      ctx?.clearRect(0, 0, r.width, r.height);
    };

    map.on('resize', resize);
    map.on('movestart', onMoveStart);
    map.on('moveend', triggerFetch);

    const isDark = resolvedTheme === 'dark';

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
        if (
          field &&
          displayedLayerId === 'wind' &&
          windDisplayTime &&
          windDisplayModelId &&
          field.validTimeIso === windDisplayTime &&
          field.modelId === windDisplayModelId
        ) {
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
            const nx = p.x + u * scale;
            const ny = p.y - v * scale;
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
  }, [layerId, displayedLayerId, windFetchTime, windFetchModelId, windDisplayTime, windDisplayModelId, refreshWindField, resolvedTheme]);

  const statusError = mapInitError ?? styleError ?? manifestError ?? layerError;
  const isLayerBusy =
    !noLayersEnabled &&
    (supplementaryLoading ||
      needsSupplementaryLookup ||
      layerLoading ||
      (!hasRenderedFrame && !statusError && !layerUnsupported));
  const activeLayerMeta = visibleLayers.find((l) => l.id === layerId) ?? visibleLayers[0] ?? getMapLayerMeta(layerId);
  const shownLayerMeta = getMapLayerMeta(legendLayerId);
  const showLegend = !noLayersEnabled && (!layerUnsupported || hasRenderedFrame);
  const showTimeline = !noLayersEnabled && timelineSlots.length > 0 && currentValidTime != null;

  // Measure mobile bottom dock & zoom stack so controls never overlap
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;
    if (!isMobile) {
      wrapper.style.removeProperty('--map-dock-h');
      wrapper.style.removeProperty('--map-zoom-h');
      wrapper.style.removeProperty('--map-zoom-w');
      return;
    }
    const dock = dockRef.current;
    const zoomStack = zoomStackRef.current;
    const syncControlMetrics = () => {
      const dockH = dock ? Math.ceil(dock.getBoundingClientRect().height) : 0;
      const zoomRect = zoomStack?.getBoundingClientRect();
      const zoomH = zoomRect ? Math.ceil(zoomRect.height) : 0;
      const zoomW = zoomRect ? Math.ceil(zoomRect.width) : 0;
      wrapper.style.setProperty('--map-dock-h', `${dockH}px`);
      wrapper.style.setProperty('--map-zoom-h', `${zoomH}px`);
      wrapper.style.setProperty('--map-zoom-w', `${zoomW}px`);
    };
    syncControlMetrics();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(syncControlMetrics);
    if (dock) ro.observe(dock);
    if (zoomStack) ro.observe(zoomStack);
    return () => ro.disconnect();
  }, [isMobile, noLayersEnabled, showLegend, showTimeline, settings.toggles.mapZoomButtons]);

  const handleSelectLayer = useCallback(
    (nextLayerId: MapLayerId, fromMobileMenu = false, restoreFocus = false) => {
      if (nextLayerId !== layerId) {
        setLayerId(nextLayerId);
        setSelectedValidTimeIso(null);
        setIsPlaying(false);
      }
      if (fromMobileMenu) {
        setLayerMenuOpen(false);
        if (restoreFocus) {
          layerTriggerRef.current?.focus({ preventScroll: true });
        }
      }
    },
    [layerId]
  );

  // Reveal active tab in desktop layers bar if overflowing horizontally
  useEffect(() => {
    if (isMobile) return;
    const bar = desktopLayersRef.current;
    const activeBtn = bar?.querySelector<HTMLElement>('.map-layer-pill.is-active');
    if (bar && activeBtn) {
      activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }, [isMobile, layerId]);

  const pulseMapButton = useCallback((el: HTMLButtonElement, blurAfter: boolean) => {
    triggerTapPulse(el, blurAfter);
  }, []);

  const handleZoomIn = useCallback(() => {
    mapRef.current?.zoomIn({ duration: 220 });
  }, []);

  const handleZoomOut = useCallback(() => {
    mapRef.current?.zoomOut({ duration: 220 });
  }, []);

  const handleRecenterCity = useCallback(() => {
    mapRef.current?.easeTo({
      center: [activeCity.longitude, activeCity.latitude],
      zoom: 5.4,
      duration: 500,
    });
  }, [activeCity.longitude, activeCity.latitude]);

  const useMapGeolocation = isMobile && settings.toggles.enableGeolocation;

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    railScrubRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startIndex: timeIndex,
      dragged: false,
    };
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const scrub = railScrubRef.current;
    if (!scrub || scrub.pointerId !== e.pointerId || timelineSlots.length === 0) return;
    const dx = e.clientX - scrub.startX;
    if (!scrub.dragged && Math.abs(dx) > 6) {
      scrub.dragged = true;
      setIsRailDragging(true);
      if (isPlaying) setIsPlaying(false);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if pointer capture is unsupported
      }
    }
    if (!scrub.dragged) return;
    const rawShift = -dx / RAIL_SLOT_W;
    const targetIdx = Math.max(
      0,
      Math.min(timelineSlots.length - 1, Math.round(scrub.startIndex + rawShift))
    );
    const rawRemainder = (targetIdx - scrub.startIndex) * RAIL_SLOT_W + dx;
    const clampedRemainder = Math.max(-24, Math.min(24, rawRemainder));
    setRailDragPx(clampedRemainder);
    if (targetIdx !== timeIndex && timelineSlots[targetIdx]) {
      setSelectedValidTimeIso(timelineSlots[targetIdx]);
    }
  };

  const finishRailScrub = (e: React.PointerEvent<HTMLDivElement>) => {
    const scrub = railScrubRef.current;
    if (!scrub || scrub.pointerId !== e.pointerId) return;
    const wasDragged = scrub.dragged;
    railScrubRef.current = null;
    setIsRailDragging(false);
    setRailDragPx(0);
    if (wasDragged) {
      suppressRailClickRef.current = true;
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressRailClickRef.current = false;
        suppressClickTimerRef.current = null;
      }, 80);
    }
  };

  const handleRailWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (timelineSlots.length < 2) return;
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 4) return;
    if (isPlaying) setIsPlaying(false);
    const step = delta > 0 ? 1 : -1;
    const nextIdx = Math.max(0, Math.min(timelineSlots.length - 1, timeIndex + step));
    if (nextIdx !== timeIndex && timelineSlots[nextIdx]) {
      setSelectedValidTimeIso(timelineSlots[nextIdx]);
    }
  };

  const statusContent = noLayersEnabled ? (
    <span>{t.map.allLayersDisabled}</span>
  ) : statusError ? (
    <span className="is-error-text">{statusError}</span>
  ) : layerUnsupported ? (
    <span className="is-error-text">{t.map.layerUnsupported}</span>
  ) : isLayerBusy ? (
    <span>
      {t.map.loadingLayer}
      {hasRenderedFrame &&
      displayedValidTime &&
      (displayedLayerId !== layerId || displayedValidTime !== currentValidTime)
        ? fmt(t.map.loadingLayerShown, {
            layer: getMapLayerMeta(displayedLayerId).label.toLowerCase(),
            time: formatTimelineTime(displayedValidTime, timeZone, true),
          })
        : ''}
    </span>
  ) : displayedModelId ? (
    <span>
      {t.map.modelPrefix}
      <strong>{displayedModelId.toUpperCase()}</strong>
    </span>
  ) : (
    <span>{t.map.loadingLayers}</span>
  );

  const midSlotIndex = Math.floor((timelineSlots.length - 1) / 2);

  return (
    <div className={`weather-map-page ${isLeftHand ? 'is-left-hand' : ''}`}>
      <div
        ref={wrapperRef}
        className={`weather-map-container ${isLeftHand ? 'is-left-hand' : ''}`}
      >
        {mapInitError ? (
          <div className="map-fallback-state">
            <div className="card state-card">
              <h2>{t.map.unavailableTitle}</h2>
              <p className="muted">{mapInitError}</p>
              <p className="muted">{t.map.unavailableFallbackNote}</p>
            </div>
          </div>
        ) : (
          <>
            <div ref={containerRef} className="weather-map-gl" />
            <canvas ref={canvasRef} className="weather-map-wind-canvas" />

            {/* Single-click point readout tooltip (all layers except precipitation) */}
            {pointProbe && pointProbe.layerId !== 'precipitation' && (
              <div
                className="map-probe-anchor"
                style={{
                  transform: `translate(${Math.round(pointProbe.screenX)}px, ${Math.round(pointProbe.screenY)}px)`,
                }}
              >
                <div className="map-probe-dot" />
                <div className="map-probe-card" role="status" aria-live="polite">
                  <div className="map-probe-head">
                    <span className="map-probe-label">
                      {getMapLayerMeta(pointProbe.layerId).label}
                    </span>
                    <button
                      type="button"
                      className="map-probe-close"
                      aria-label={t.map.closeProbeAria}
                      onClick={() => {
                        probeCoordsRef.current = null;
                        setPointProbe(null);
                      }}
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <div className="map-probe-value">
                    {formatProbeValue(
                      pointProbe.layerId,
                      pointProbe.value,
                      pointProbe.direction,
                      settings
                    )}
                  </div>
                  <div className="map-probe-coords">
                    {pointProbe.lat.toFixed(2)}°, {pointProbe.lng.toFixed(2)}°
                  </div>
                </div>
              </div>
            )}

            {/* Desktop top-left layer switcher & model status */}
            {!isMobile && (
              <div className="map-top-left">
                {visibleLayers.length > 0 && (
                  <div
                    ref={desktopLayersRef}
                    className="map-layers-bar"
                    role="tablist"
                    aria-label={t.map.layersAria}
                  >
                    {visibleLayers.map((layer) => (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={layerId === layer.id}
                        className={`map-layer-pill ${layerId === layer.id ? 'is-active' : ''}`}
                        onClick={() => handleSelectLayer(layer.id, false)}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="map-status-chip" role="status" aria-live="polite">
                  {statusContent}
                </div>
              </div>
            )}

            {/* Mobile top status chip (opposite layer dropdown) & current-layer dropdown */}
            {isMobile && (
              <>
                <div
                  className={`map-status-chip map-mobile-status ${noLayersEnabled ? 'is-full-row' : ''}`}
                  role="status"
                  aria-live="polite"
                >
                  {statusContent}
                </div>

                {visibleLayers.length > 0 && (
                  <div
                    ref={layerPickRef}
                    className={`map-layer-pick ${layerMenuOpen ? 'is-open' : ''}`}
                  >
                    <button
                      ref={layerTriggerRef}
                      type="button"
                      className="map-layer-pick-trigger"
                      aria-expanded={layerMenuOpen}
                      aria-haspopup="listbox"
                      onClick={() => setLayerMenuOpen((o) => !o)}
                    >
                      {renderLayerIcon(activeLayerMeta.id, 17)}
                      <span className="map-layer-pick-label">{activeLayerMeta.label}</span>
                      <ChevronDown
                        size={16}
                        className="map-layer-pick-chevron"
                        aria-hidden="true"
                      />
                    </button>

                    {layerMenuOpen && (
                      <div className="map-layer-pick-menu" role="listbox" aria-label={t.map.layersAria}>
                        {visibleLayers.map((layer) => (
                          <button
                            key={layer.id}
                            type="button"
                            role="option"
                            aria-selected={layerId === layer.id}
                            className={`map-layer-pick-option ${layerId === layer.id ? 'is-active' : ''}`}
                            onClick={(e) => handleSelectLayer(layer.id, true, e.detail === 0)}
                          >
                            {renderLayerIcon(layer.id, 17)}
                            <span>{layer.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Zoom +/- (optional via mapZoomButtons) + single Locate / Recenter button */}
            <div ref={zoomStackRef} className="map-zoom-stack" role="group" aria-label={t.map.controlsAria}>
              {settings.toggles.mapZoomButtons && (
                <>
                  <button
                    type="button"
                    className="map-zoom-btn"
                    onClick={(e) => {
                      handleZoomIn();
                      pulseMapButton(e.currentTarget, e.detail > 0);
                    }}
                    aria-label={t.map.zoomIn}
                    title={t.map.zoomIn}
                  >
                    <Plus size={18} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="map-zoom-btn"
                    onClick={(e) => {
                      handleZoomOut();
                      pulseMapButton(e.currentTarget, e.detail > 0);
                    }}
                    aria-label={t.map.zoomOut}
                    title={t.map.zoomOut}
                  >
                    <Minus size={18} aria-hidden="true" />
                  </button>
                </>
              )}

              {useMapGeolocation ? (
                <button
                  type="button"
                  className="map-zoom-btn map-locate-btn"
                  onClick={(e) => {
                    onGeolocate();
                    pulseMapButton(e.currentTarget, e.detail > 0);
                  }}
                  disabled={geoLoading}
                  aria-label={t.nav.locateMe}
                  title={t.nav.locateMe}
                >
                  {geoLoading ? (
                    <Loader2 size={18} className="is-spinning" aria-hidden="true" />
                  ) : (
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M21 3 3 10.7l7.8 2.5L13.3 21Z" />
                    </svg>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  className="map-zoom-btn map-locate-btn"
                  onClick={(e) => {
                    handleRecenterCity();
                    pulseMapButton(e.currentTarget, e.detail > 0);
                  }}
                  aria-label={t.map.recenterCity}
                  title={t.map.recenterCity}
                >
                  <LocateFixed size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Desktop bottom bar: timeline scrubber + color legend */}
            {!isMobile && (
              <div className="map-bottom-bar">
                {showTimeline ? (
                  <div className="map-timeline-card">
                    <div className="map-timeline-controls">
                      <button
                        type="button"
                        className="map-icon-btn map-play-btn"
                        onClick={() => setIsPlaying((p) => !p)}
                        aria-label={isPlaying ? t.map.pause : t.map.play}
                        title={isPlaying ? t.map.pause : t.map.play}
                      >
                        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                      <button
                        type="button"
                        className="map-icon-btn"
                        onClick={() => {
                          setIsPlaying(false);
                          setSelectedValidTimeIso(timelineSlots[Math.max(0, timeIndex - 1)]);
                        }}
                        disabled={timeIndex <= 0}
                        aria-label={t.map.prevStep}
                        title={t.map.prevStep}
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <div className="map-timeline-now">
                        <span className="map-timeline-day">
                          {formatTimelineDay(effectiveShownTime ?? currentValidTime, timeZone)}
                        </span>
                        <span className="map-timeline-sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="map-timeline-hour">
                          {formatTimelineTime(effectiveShownTime ?? currentValidTime, timeZone, true)}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="map-icon-btn"
                        onClick={() => {
                          setIsPlaying(false);
                          setSelectedValidTimeIso(
                            timelineSlots[Math.min(timelineSlots.length - 1, timeIndex + 1)]
                          );
                        }}
                        disabled={timeIndex >= timelineSlots.length - 1}
                        aria-label={t.map.nextStep}
                        title={t.map.nextStep}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    {timelineSlots.length > 1 && (
                      <>
                        <input
                          type="range"
                          className="map-timeline-range"
                          min={0}
                          max={timelineSlots.length - 1}
                          step={1}
                          value={timeIndex}
                          aria-label={t.map.timelineAria}
                          onChange={(e) => {
                            setIsPlaying(false);
                            const nextIdx = Number(e.target.value);
                            if (timelineSlots[nextIdx]) {
                              setSelectedValidTimeIso(timelineSlots[nextIdx]);
                            }
                          }}
                        />
                        <div className="map-timeline-range-labels">
                          <span>
                            {defaultIndex === 0
                              ? t.common.now
                              : formatTimelineTime(timelineSlots[0], timeZone)}
                          </span>
                          <span>{formatTimelineTime(timelineSlots[midSlotIndex], timeZone)}</span>
                          <span>
                            {formatTimelineTime(
                              timelineSlots[timelineSlots.length - 1],
                              timeZone
                            )}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div />
                )}

                {showLegend && (
                  <div className="map-legend-card">
                    <div className="map-legend-head">
                      <span>{shownLayerMeta?.label}</span>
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
                )}
              </div>
            )}

            {/* Mobile bottom dock: thin color scale stacked above scrollable time rail + play/pause */}
            {isMobile && !noLayersEnabled && (showLegend || showTimeline) && (
              <div ref={dockRef} className="map-mobile-dock">
                {showLegend && (
                  <div
                    className="map-mobile-scale"
                    aria-label={fmt(t.map.mobileScaleAria, {
                      layer: shownLayerMeta?.label ?? '',
                      unit: legend.unit,
                    })}
                  >
                    <div
                      className="map-mobile-scale-bar"
                      style={{ background: legend.gradientCss }}
                    />
                    <div className="map-mobile-scale-ticks">
                      {legend.ticks.map((tick, idx) => (
                        <span key={`${tick.label}-${idx}`}>{tick.label}</span>
                      ))}
                      <span className="map-mobile-scale-unit">{legend.unit}</span>
                    </div>
                  </div>
                )}

                {showTimeline && (
                  <div className="map-mobile-clock">
                    <button
                      type="button"
                      className="map-mobile-play-btn"
                      onClick={(e) => {
                        setIsPlaying((p) => !p);
                        if (e.detail > 0) e.currentTarget.blur();
                      }}
                      aria-label={isPlaying ? t.map.pause : t.map.play}
                      title={isPlaying ? t.map.pause : t.map.play}
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    </button>

                    <div
                      className="map-rail-window"
                      onPointerDown={handleRailPointerDown}
                      onPointerMove={handleRailPointerMove}
                      onPointerUp={finishRailScrub}
                      onPointerCancel={finishRailScrub}
                      onLostPointerCapture={(e) => {
                        if (e.target === e.currentTarget) {
                          finishRailScrub(e);
                        }
                      }}
                      onWheel={handleRailWheel}
                    >
                      <div
                        className={`map-rail ${isRailDragging ? 'is-dragging' : ''}`}
                        style={{
                          transform: `translateX(${-timeIndex * RAIL_SLOT_W - RAIL_SLOT_W / 2 + railDragPx}px)`,
                        }}
                      >
                        {timelineSlots.map((iso, idx) => {
                          const isCurrent = idx === timeIndex;
                          const label =
                            idx === defaultIndex ? t.common.now : formatTimelineTime(iso, timeZone);
                          return (
                            <button
                              key={iso}
                              type="button"
                              className={`map-rail-slot ${isCurrent ? 'is-active' : ''}`}
                              aria-pressed={isCurrent}
                              aria-label={`${formatTimelineDay(iso, timeZone)}, ${formatTimelineTime(iso, timeZone, true)}`}
                              onClick={() => {
                                if (suppressRailClickRef.current) return;
                                setIsPlaying(false);
                                setSelectedValidTimeIso(iso);
                              }}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                      <span className="map-rail-date" aria-hidden="true">
                        {formatTimelineDay(effectiveShownTime ?? currentValidTime, timeZone)}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
