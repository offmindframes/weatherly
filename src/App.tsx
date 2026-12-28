import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarRange,
  Home,
  Loader2,
  Map as MapIcon,
  Moon,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Star,
  Sun,
  SunMedium,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { CityOnboarding } from './components/CityOnboarding';
import { CitySearchModal } from './components/CitySearch';
import { DayHoverPopover } from './components/DayHoverPopover';
import { MobileDayDetailView } from './components/MobileDayDetailView';
import { WeatherMap } from './components/WeatherMap';
import {
  CACHE_TTL,
  computeTargetArchiveDates,
  coordKey,
  fetchAirQuality,
  fetchArchiveAveragesForDates,
  fetchFavoriteTempsBatch,
  fetchForecast,
  fetchLocalizedOmCity,
  fetchMarineWaterTemp,
  getCachedForecastTemp,
  getCurrentDateInTimezone,
  getCurrentHourPrefixInTimezone,
} from './services/openMeteo';
import { reverseGeocodeCity } from './services/reverseGeocode';
import {
  getSystemDefaultTheme,
  hasSavedFavorites,
  isSameCity,
  loadFavorites,
  loadSavedActiveCity,
  loadSettings,
  resolveTheme,
  saveActiveCity,
  saveFavorites,
  saveSettings,
} from './store/settings';
import {
  AirQualityData,
  AppSettings,
  ArchiveAverageDay,
  City,
  ForecastData,
  MarineData,
  ResolvedTheme,
  UnifiedDay,
  ViewId,
} from './types/weather';
import { buildUnifiedDays } from './utils/forecastTransforms';
import { formatRequestErrorRu } from './utils/errors';
import { formatTemp } from './utils/format';
import { triggerTapPulse } from './utils/tapPulse';
import { useIsMobile } from './utils/useIsMobile';
import { usePullToRefresh } from './utils/usePullToRefresh';
import { fmt, setActiveLanguage, t } from './i18n';
import { HomeView } from './views/HomeView';
import { SettingsView } from './views/SettingsView';
import { ThirtyDayView } from './views/ThirtyDayView';
import { UvIndexView } from './views/UvIndexView';

interface CityBound<T> {
  cityKey: string;
  data: T;
}

interface MobileDayDetailState {
  cityKey: string;
  date: string;
  originDate: string;
  originView: 'home' | 'thirty-day';
  savedScrollTop: number;
}

export function App() {
  const isMobile = useIsMobile(720);
  const [settings, setSettings] = useState<AppSettings>(() => {
    const initial = loadSettings();
    setActiveLanguage(initial.language);
    return initial;
  });
  setActiveLanguage(settings.language);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemDefaultTheme());
  const resolvedTheme: ResolvedTheme = resolveTheme(settings.theme, systemTheme);
  const [favorites, setFavorites] = useState<City[]>(() => loadFavorites());
  const [activeCity, setActiveCity] = useState<City | null>(() => loadSavedActiveCity(favorites));
  const [view, setView] = useState<ViewId>('home');
  const [focusedDay, setFocusedDay] = useState<{ date: string; seq: number } | null>(null);
  const [singleDayDate, setSingleDayDate] = useState<string | null>(null);
  const [returnHighlightDate, setReturnHighlightDate] = useState<string | null>(null);
  const [mobileDayDetail, setMobileDayDetail] = useState<MobileDayDetailState | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [cityFocusSeq, setCityFocusSeq] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [favTempsTick, setFavTempsTick] = useState(0);

  const [forecastEntry, setForecastEntry] = useState<CityBound<ForecastData> | null>(null);
  const [forecastLoading, setForecastLoading] = useState(() => activeCity !== null);
  const [forecastErrorEntry, setForecastErrorEntry] = useState<CityBound<string> | null>(null);

  const [aqEntry, setAqEntry] = useState<CityBound<AirQualityData> | null>(null);
  const [marineEntry, setMarineEntry] = useState<CityBound<MarineData> | null>(null);
  const [archiveEntry, setArchiveEntry] = useState<CityBound<ArchiveAverageDay[]> | null>(null);
  const [archiveLoading, setArchiveLoading] = useState(false);
  const [archiveErrorEntry, setArchiveErrorEntry] = useState<CityBound<string> | null>(null);

  const [hovered, setHovered] = useState<{ date: string; rect: DOMRect } | null>(null);
  const contentScrollRef = useRef<HTMLDivElement>(null);
  const topBarRef = useRef<HTMLElement>(null);

  const forecastCtrlRef = useRef<AbortController | null>(null);
  const forecastReqIdRef = useRef(0);
  const aqCtrlRef = useRef<AbortController | null>(null);
  const aqReqIdRef = useRef(0);
  const marineCtrlRef = useRef<AbortController | null>(null);
  const marineReqIdRef = useRef(0);
  const geoCtrlRef = useRef<AbortController | null>(null);
  const geoReqIdRef = useRef(0);
  const noticeTimerRef = useRef<number | null>(null);
  const mobileDayDetailRef = useRef<MobileDayDetailState | null>(null);
  const searchOpenRef = useRef(false);
  const searchTriggerRef = useRef<HTMLElement | null>(null);
  const skipNextPopRef = useRef(0);
  const pendingRestoreScrollRef = useRef<{
    scrollTop: number;
    originDate: string;
    originView: 'home' | 'thirty-day';
  } | null>(null);

  const returnHighlightTimerRef = useRef<number | null>(null);
  const failedCityLangRef = useRef<Set<string>>(new Set());

  mobileDayDetailRef.current = mobileDayDetail;
  searchOpenRef.current = searchOpen;

  const activeCityKey = activeCity ? coordKey(activeCity.latitude, activeCity.longitude) : '';

  const forecast = activeCity && forecastEntry?.cityKey === activeCityKey ? forecastEntry.data : null;
  const forecastError =
    activeCity && forecastErrorEntry?.cityKey === activeCityKey ? forecastErrorEntry.data : null;
  const airQuality = activeCity && aqEntry?.cityKey === activeCityKey ? aqEntry.data : null;
  const marine = activeCity && marineEntry?.cityKey === activeCityKey ? marineEntry.data : null;
  const archiveDays = activeCity && archiveEntry?.cityKey === activeCityKey ? archiveEntry.data : null;
  const archiveError =
    activeCity && archiveErrorEntry?.cityKey === activeCityKey ? archiveErrorEntry.data : null;

  const showNotice = useCallback((message: string) => {
    if (noticeTimerRef.current != null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    setNotice(message);
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      geoReqIdRef.current += 1;
      geoCtrlRef.current?.abort();
      if (noticeTimerRef.current != null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      if (returnHighlightTimerRef.current != null) {
        window.clearTimeout(returnHighlightTimerRef.current);
      }
    };
  }, []);

  // Invalidate any in-flight geolocation request when city changes or geolocation toggle turns off
  useEffect(() => {
    geoReqIdRef.current += 1;
    geoCtrlRef.current?.abort();
    geoCtrlRef.current = null;
    setGeoLoading(false);
  }, [settings.toggles.enableGeolocation, activeCity?.id, activeCity?.latitude, activeCity?.longitude]);

  const syncHeaderFill = useCallback(
    (scrollTop: number) => {
      const el = topBarRef.current;
      if (!el) return;
      const fill = view === 'map' ? 0 : Math.max(0, Math.min(1, scrollTop / 16));
      el.style.setProperty('--header-fill', fill.toFixed(3));
    },
    [view]
  );

  // Reset scroll position and stale day focus when switching top-level views (M16)
  useEffect(() => {
    if (view !== 'home') {
      setFocusedDay(null);
      setSingleDayDate(null);
    }
    if (view === 'home' && focusedDay) return;
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0;
    }
    syncHeaderFill(0);
  }, [view, syncHeaderFill]);

  // Clear temporary single-day card override when the persistent day cards feed is re-enabled
  useEffect(() => {
    if (settings.toggles.homeDayCards) {
      setSingleDayDate(null);
    }
  }, [settings.toggles.homeDayCards]);

  // Dismiss hover popover on any scroll, resize, or Escape (M17)
  useEffect(() => {
    if (!hovered) return;
    const dismiss = () => setHovered(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHovered(null);
    };
    window.addEventListener('scroll', dismiss, true);
    window.addEventListener('resize', dismiss);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', dismiss, true);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [hovered]);

  // Track OS color scheme changes live for "system" theme mode
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'light' : 'dark');
    };
    setSystemTheme(mq.matches ? 'light' : 'dark');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  // Sync theme & language to document root, title & meta theme-color, persist settings (M7)
  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.lang = t.locale;
    document.title = t.common.appName;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', resolvedTheme === 'dark' ? '#171734' : '#f4f0e9');
    }
    const ok = saveSettings(settings);
    if (!ok) {
      setStorageWarning(t.notices.storageSettingsFull);
    } else {
      setStorageWarning(null);
    }
  }, [settings, resolvedTheme]);

  useEffect(() => {
    if (!activeCity) return;
    const ok = saveFavorites(favorites);
    if (!ok) {
      setStorageWarning(t.notices.storageFavoritesFull);
    }
  }, [favorites, activeCity]);

  useEffect(() => {
    if (!activeCity) return;
    const ok = saveActiveCity(activeCity);
    if (!ok) {
      setStorageWarning(t.notices.storageActiveCityFull);
    }
  }, [activeCity]);

  // If user disables the currently active tab, return smoothly to Home
  useEffect(() => {
    const t = settings.toggles;
    if (
      (view === 'map' && !t.tabMap) ||
      (view === 'thirty-day' && !t.tabThirtyDay) ||
      (view === 'uv' && !t.tabUv)
    ) {
      setView('home');
    }
  }, [view, settings.toggles]);

  const needsUv = settings.toggles.tabUv || settings.toggles.showUvIndex;
  const needsAirQuality = settings.toggles.showAirQuality;
  const needsMarine = settings.toggles.showWaterTemp;
  const needsArchive = Boolean(activeCity) && settings.toggles.tabThirtyDay && view === 'thirty-day';

  // Unified forecast fetcher (automatic + manual share one AbortController & request ID: H4, H5)
  const runForecastFetch = useCallback(
    async (force = false) => {
      forecastCtrlRef.current?.abort();
      if (!activeCity) {
        forecastCtrlRef.current = null;
        setForecastLoading(false);
        return;
      }
      const ctrl = new AbortController();
      forecastCtrlRef.current = ctrl;
      const reqId = ++forecastReqIdRef.current;
      const targetKey = activeCityKey;

      setForecastLoading(true);
      setForecastErrorEntry((prev) => (prev?.cityKey === targetKey ? null : prev));

      try {
        const data = await fetchForecast(activeCity.latitude, activeCity.longitude, {
          includePastDays: 6,
          includeUv: needsUv,
          force,
          signal: ctrl.signal,
        });
        if (ctrl.signal.aborted || reqId !== forecastReqIdRef.current) return;
        setForecastEntry({ cityKey: targetKey, data });
        setForecastErrorEntry(null);
      } catch (err) {
        if (ctrl.signal.aborted || reqId !== forecastReqIdRef.current) return;
        setForecastErrorEntry({
          cityKey: targetKey,
          data: formatRequestErrorRu(err, 'forecast'),
        });
      } finally {
        if (!ctrl.signal.aborted && reqId === forecastReqIdRef.current) {
          setForecastLoading(false);
        }
      }
    },
    [activeCity?.latitude, activeCity?.longitude, activeCityKey, needsUv]
  );

  // Unified Air Quality fetcher (strict API gating + abort safety: H4, H6)
  const runAirQualityFetch = useCallback(
    async (force = false) => {
      aqCtrlRef.current?.abort();
      if (!activeCity || !needsAirQuality) {
        aqCtrlRef.current = null;
        if (!needsAirQuality) setAqEntry(null);
        return;
      }
      const ctrl = new AbortController();
      aqCtrlRef.current = ctrl;
      const reqId = ++aqReqIdRef.current;
      const targetKey = activeCityKey;

      try {
        const data = await fetchAirQuality(activeCity.latitude, activeCity.longitude, {
          force,
          signal: ctrl.signal,
        });
        if (ctrl.signal.aborted || reqId !== aqReqIdRef.current) return;
        setAqEntry({ cityKey: targetKey, data });
      } catch {
        // Keep previously loaded valid data for the same city if refresh fails
      }
    },
    [activeCity?.latitude, activeCity?.longitude, activeCityKey, needsAirQuality]
  );

  // Unified Marine water temperature fetcher (strict API gating + no error cache poisoning: H4, H6, H7)
  const runMarineFetch = useCallback(
    async (force = false) => {
      marineCtrlRef.current?.abort();
      if (!activeCity || !needsMarine) {
        marineCtrlRef.current = null;
        if (!needsMarine) setMarineEntry(null);
        return;
      }
      const ctrl = new AbortController();
      marineCtrlRef.current = ctrl;
      const reqId = ++marineReqIdRef.current;
      const targetKey = activeCityKey;

      try {
        const data = await fetchMarineWaterTemp(activeCity.latitude, activeCity.longitude, {
          force,
          signal: ctrl.signal,
        });
        if (ctrl.signal.aborted || reqId !== marineReqIdRef.current) return;
        setMarineEntry({ cityKey: targetKey, data });
      } catch {
        // Keep previously loaded valid data for the same city; never fabricate available:false
      }
    },
    [activeCity?.latitude, activeCity?.longitude, activeCityKey, needsMarine]
  );

  useEffect(() => {
    void runForecastFetch(false);
    return () => {
      forecastCtrlRef.current?.abort();
    };
  }, [runForecastFetch]);

  useEffect(() => {
    void runAirQualityFetch(false);
    return () => {
      aqCtrlRef.current?.abort();
    };
  }, [runAirQualityFetch]);

  useEffect(() => {
    void runMarineFetch(false);
    return () => {
      marineCtrlRef.current?.abort();
    };
  }, [runMarineFetch]);

  // Re-localize saved active city & favorites when language changes or legacy cities lack nameLang
  useEffect(() => {
    const targetLang = settings.language;
    const candidates: City[] = [];
    const seenIds = new Set<string>();
    for (const c of [activeCity, ...favorites]) {
      if (!c || seenIds.has(c.id)) continue;
      seenIds.add(c.id);
      if (c.nameLang === targetLang) continue;
      if (failedCityLangRef.current.has(`${c.id}:${targetLang}`)) continue;
      candidates.push(c);
    }
    if (candidates.length === 0) return;

    const ctrl = new AbortController();
    let cancelled = false;

    void (async () => {
      const updates = new Map<string, Partial<City>>();
      const omCities = candidates.filter((c) => /^om-\d+$/.test(c.id));
      const otherCities = candidates.filter((c) => !/^om-\d+$/.test(c.id));

      await Promise.all(
        omCities.map(async (city) => {
          try {
            const meta = await fetchLocalizedOmCity(city.id.slice(3), targetLang, ctrl.signal);
            if (cancelled || ctrl.signal.aborted) return;
            if (meta) {
              updates.set(city.id, {
                name: meta.name,
                region: meta.region,
                country: meta.country,
                nameLang: targetLang,
              });
            } else {
              failedCityLangRef.current.add(`${city.id}:${targetLang}`);
            }
          } catch (err) {
            if (ctrl.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) return;
            failedCityLangRef.current.add(`${city.id}:${targetLang}`);
          }
        })
      );

      for (const city of otherCities) {
        if (cancelled || ctrl.signal.aborted) break;
        try {
          const resolved = await reverseGeocodeCity(city.latitude, city.longitude, {
            language: targetLang,
            signal: ctrl.signal,
          });
          if (cancelled || ctrl.signal.aborted) break;
          if (resolved.nameLang === targetLang) {
            updates.set(city.id, {
              name: resolved.name,
              district: resolved.district,
              region: resolved.region,
              country: resolved.country,
              nameLang: targetLang,
            });
          } else {
            failedCityLangRef.current.add(`${city.id}:${targetLang}`);
          }
        } catch (err) {
          if (ctrl.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) break;
          failedCityLangRef.current.add(`${city.id}:${targetLang}`);
        }
      }

      if (cancelled || ctrl.signal.aborted || updates.size === 0) return;

      setActiveCity((prev) => {
        if (!prev) return prev;
        const patch = updates.get(prev.id);
        return patch ? { ...prev, ...patch } : prev;
      });
      setFavorites((prev) => {
        let changed = false;
        const next = prev.map((fav) => {
          const patch = updates.get(fav.id);
          if (!patch) return fav;
          changed = true;
          return { ...fav, ...patch };
        });
        return changed ? next : prev;
      });
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [settings.language, activeCity, favorites]);

  // Lightweight single-request batch fetch for favorite city temperatures (30-min cache)
  useEffect(() => {
    if (!activeCity || favorites.length === 0) return;
    const others = favorites.filter((f) => !isSameCity(f, activeCity));
    if (others.length === 0) return;
    const ctrl = new AbortController();
    fetchFavoriteTempsBatch(others, ctrl.signal)
      .then((loaded) => {
        if (!ctrl.signal.aborted && Object.keys(loaded).length > 0) {
          setFavTempsTick((t) => t + 1);
        }
      })
      .catch(() => {
        // Non-critical sidebar temperatures; ignore transient failures
      });
    return () => ctrl.abort();
  }, [favorites, activeCity]);

  // Automatic midnight rollover, hourly advance & TTL recheck while tab stays open (H6)
  useEffect(() => {
    const checkFreshness = () => {
      if (document.visibilityState !== 'visible') return;
      if (!forecast || forecastLoading) return;

      const now = Date.now();
      const cityDateNow = getCurrentDateInTimezone(forecast.timezone, forecast.utcOffsetSeconds, now);
      const cityHourNow = getCurrentHourPrefixInTimezone(
        forecast.timezone,
        forecast.utcOffsetSeconds,
        now
      );
      const dateRolledOver = cityDateNow != null && cityDateNow !== forecast.current.time.slice(0, 10);
      const hourRolledOver = cityHourNow != null && cityHourNow !== forecast.current.time.slice(0, 13);
      const forecastStale =
        Boolean(forecast.fromCache) || now - forecast.fetchedAt >= CACHE_TTL.forecast;

      if (dateRolledOver || hourRolledOver || forecastStale) {
        void runForecastFetch(dateRolledOver);
      }

      if (needsAirQuality) {
        const aqStale = !airQuality || now - airQuality.fetchedAt >= CACHE_TTL.airQuality;
        if (dateRolledOver || aqStale) {
          void runAirQualityFetch(dateRolledOver);
        }
      }

      if (needsMarine) {
        const marineStale = !marine || now - marine.fetchedAt >= CACHE_TTL.marine;
        if (dateRolledOver || marineStale) {
          void runMarineFetch(dateRolledOver);
        }
      }
    };

    const intervalId = window.setInterval(checkFreshness, 60_000);
    window.addEventListener('focus', checkFreshness);
    document.addEventListener('visibilitychange', checkFreshness);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', checkFreshness);
      document.removeEventListener('visibilitychange', checkFreshness);
    };
  }, [
    forecast,
    forecastLoading,
    airQuality,
    marine,
    needsAirQuality,
    needsMarine,
    runForecastFetch,
    runAirQualityFetch,
    runMarineFetch,
  ]);

  // Fetch 10-year ERA5 archive averages ONLY when 30-day tab is opened and forecast matches active city (H4)
  const forecastTodayIso = forecast?.current.time.slice(0, 10) ?? '';
  const forecastLastDateIso = forecast?.daily[forecast.daily.length - 1]?.date ?? '';

  useEffect(() => {
    if (!activeCity || !needsArchive || !forecastTodayIso || !forecastLastDateIso) {
      setArchiveLoading(false);
      return;
    }
    const targetDates = computeTargetArchiveDates(forecastTodayIso, forecastLastDateIso);
    if (targetDates.length === 0) return;

    const targetKey = activeCityKey;
    const ctrl = new AbortController();
    setArchiveLoading(true);
    setArchiveErrorEntry((prev) => (prev?.cityKey === targetKey ? null : prev));

    fetchArchiveAveragesForDates(activeCity.latitude, activeCity.longitude, targetDates, {
      signal: ctrl.signal,
    })
      .then((days) => {
        if (!ctrl.signal.aborted) {
          setArchiveEntry({ cityKey: targetKey, data: days });
          setArchiveErrorEntry(null);
        }
      })
      .catch((err) => {
        if (!ctrl.signal.aborted) {
          setArchiveErrorEntry({
            cityKey: targetKey,
            data: formatRequestErrorRu(err, 'archive'),
          });
        }
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setArchiveLoading(false);
      });
    return () => ctrl.abort();
  }, [
    needsArchive,
    forecastTodayIso,
    forecastLastDateIso,
    activeCity?.latitude,
    activeCity?.longitude,
    activeCityKey,
  ]);

  const allDays = useMemo(() => {
    if (!forecast) return [];
    return buildUnifiedDays(forecast, airQuality, marine, archiveDays);
  }, [forecast, airQuality, marine, archiveDays, settings.language]);

  const todayIso = forecast?.current.time.slice(0, 10) ?? '';
  const upcomingDays = useMemo(
    () => allDays.filter((d) => d.date >= todayIso && d.source === 'forecast'),
    [allDays, todayIso]
  );
  // Never substitute tomorrow as "today" when today's daily entry is missing (H17)
  const today = useMemo(
    () => (todayIso ? allDays.find((d) => d.date === todayIso) : undefined),
    [allDays, todayIso]
  );

  // Resolve hovered day live from latest allDays so popover never displays stale data (M17)
  const hoveredDay = useMemo(() => {
    if (!hovered) return null;
    return allDays.find((d) => d.date === hovered.date) ?? null;
  }, [hovered, allDays]);

  const openSearchModal = useCallback((trigger?: HTMLElement | null) => {
    if (searchOpenRef.current) return;
    searchTriggerRef.current =
      trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setSearchOpen(true);
    try {
      window.history.pushState(
        { weatherlyOverlay: 'search', underDayDetail: Boolean(mobileDayDetailRef.current) },
        ''
      );
    } catch {
      // ignore restricted history environments
    }
  }, []);

  const closeSearchModal = useCallback((options?: { fromPopState?: boolean }) => {
    if (!searchOpenRef.current) return;
    setSearchOpen(false);
    if (!options?.fromPopState && window.history.state?.weatherlyOverlay === 'search') {
      skipNextPopRef.current += 1;
      window.history.back();
    }
  }, []);

  const closeMobileDayDetails = useCallback(
    (options?: { restoreScroll?: boolean; fromPopState?: boolean }) => {
      const detail = mobileDayDetailRef.current;
      if (!detail) return;
      setMobileDayDetail(null);

      if (options?.restoreScroll) {
        pendingRestoreScrollRef.current = {
          scrollTop: detail.savedScrollTop,
          originDate: detail.originDate,
          originView: detail.originView,
        };
      } else {
        pendingRestoreScrollRef.current = null;
      }

      if (!options?.fromPopState && window.history.state?.weatherlyOverlay === 'day-detail') {
        if (options?.restoreScroll) {
          skipNextPopRef.current += 1;
          window.history.back();
        } else {
          try {
            window.history.replaceState(null, '');
          } catch {
            // ignore
          }
        }
      }
    },
    []
  );

  const openMobileDayDetails = useCallback(
    (date: string, originView: 'home' | 'thirty-day' = 'home') => {
      if (!isMobile || !activeCityKey) return;
      setHovered(null);
      setFocusedDay(null);
      setReturnHighlightDate(null);
      const savedScrollTop = contentScrollRef.current?.scrollTop ?? 0;
      const alreadyOpen = Boolean(mobileDayDetailRef.current);
      setMobileDayDetail({
        cityKey: activeCityKey,
        date,
        originDate: alreadyOpen ? mobileDayDetailRef.current!.originDate : date,
        originView: alreadyOpen ? mobileDayDetailRef.current!.originView : originView,
        savedScrollTop: alreadyOpen ? mobileDayDetailRef.current!.savedScrollTop : savedScrollTop,
      });
      try {
        const state = { weatherlyOverlay: 'day-detail', cityKey: activeCityKey, date };
        if (alreadyOpen) {
          window.history.replaceState(state, '');
        } else {
          window.history.pushState(state, '');
        }
      } catch {
        // ignore restricted history environments
      }
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = 0;
      }
      syncHeaderFill(0);
    },
    [isMobile, activeCityKey, syncHeaderFill]
  );

  const selectMobileDayDate = useCallback(
    (nextDate: string) => {
      setMobileDayDetail((prev) => {
        if (!prev) return prev;
        return { ...prev, date: nextDate };
      });
      try {
        window.history.replaceState(
          { weatherlyOverlay: 'day-detail', cityKey: activeCityKey, date: nextDate },
          ''
        );
      } catch {
        // ignore
      }
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = 0;
      }
      syncHeaderFill(0);
    },
    [activeCityKey, syncHeaderFill]
  );

  // Close mobile day detail automatically on viewport resize to desktop, tab change, or city change
  useEffect(() => {
    if (!mobileDayDetail) return;
    const staleCity = mobileDayDetail.cityKey !== activeCityKey;
    const missingDate =
      !staleCity &&
      upcomingDays.length > 0 &&
      !upcomingDays.some((d) => d.date === mobileDayDetail.date);
    if (!isMobile || (view !== 'home' && view !== 'thirty-day') || staleCity || missingDate) {
      closeMobileDayDetails({ restoreScroll: false });
    }
  }, [isMobile, view, activeCityKey, upcomingDays, mobileDayDetail, closeMobileDayDetails]);

  // System Back (popstate) and Escape handling: one action closes one top layer
  useEffect(() => {
    const onPopState = () => {
      if (skipNextPopRef.current > 0) {
        skipNextPopRef.current -= 1;
        if (
          !searchOpenRef.current &&
          !mobileDayDetailRef.current &&
          window.history.state?.weatherlyOverlay
        ) {
          try {
            window.history.replaceState(null, '');
          } catch {
            // ignore
          }
        }
        return;
      }
      if (searchOpenRef.current) {
        setSearchOpen(false);
        return;
      }
      if (mobileDayDetailRef.current) {
        closeMobileDayDetails({ restoreScroll: true, fromPopState: true });
        return;
      }
      if (window.history.state?.weatherlyOverlay) {
        try {
          window.history.replaceState(null, '');
        } catch {
          // ignore
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (searchOpenRef.current) return; // Handled by CitySearchModal -> closeSearchModal
      if (mobileDayDetailRef.current) {
        e.preventDefault();
        closeMobileDayDetails({ restoreScroll: true });
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMobileDayDetails]);

  const activeMobileDay = useMemo(() => {
    if (!isMobile || (view !== 'home' && view !== 'thirty-day') || !mobileDayDetail) return null;
    if (mobileDayDetail.cityKey !== activeCityKey) return null;
    return upcomingDays.find((d) => d.date === mobileDayDetail.date) ?? null;
  }, [isMobile, view, mobileDayDetail, activeCityKey, upcomingDays]);

  // Restore exact scroll position & highlight origin card after closing MobileDayDetailView
  useEffect(() => {
    if (activeMobileDay) return;
    const pending = pendingRestoreScrollRef.current;
    if (!pending || view !== pending.originView) return;
    pendingRestoreScrollRef.current = null;

    const rafId = window.requestAnimationFrame(() => {
      if (contentScrollRef.current) {
        contentScrollRef.current.scrollTop = pending.scrollTop;
        syncHeaderFill(pending.scrollTop);
      }
      if (pending.originView === 'home') {
        const card = document.getElementById(`day-card-${pending.originDate}`);
        card?.focus({ preventScroll: true });
      }
    });

    if (pending.originView === 'home') {
      setReturnHighlightDate(pending.originDate);
      if (returnHighlightTimerRef.current != null) {
        window.clearTimeout(returnHighlightTimerRef.current);
      }
      returnHighlightTimerRef.current = window.setTimeout(() => {
        setReturnHighlightDate(null);
        returnHighlightTimerRef.current = null;
      }, 1800);
    }

    return () => window.cancelAnimationFrame(rafId);
  }, [activeMobileDay, view, syncHeaderFill]);

  const handleSelectCity = useCallback(
    (city: City) => {
      geoReqIdRef.current += 1;
      geoCtrlRef.current?.abort();
      geoCtrlRef.current = null;
      setGeoLoading(false);
      closeMobileDayDetails({ restoreScroll: false });
      setActiveCity(city);
      setCityFocusSeq((n) => n + 1);
      setHovered(null);
      setFocusedDay(null);
      setSingleDayDate(null);
      setReturnHighlightDate(null);
    },
    [closeMobileDayDetails]
  );

  const handleCompleteOnboarding = useCallback((city: City) => {
    setFavorites((prev) => {
      if (!hasSavedFavorites()) {
        return [city];
      }
      return prev.some((f) => isSameCity(f, city)) ? prev : [city, ...prev];
    });
    setActiveCity(city);
    setHovered(null);
    setFocusedDay(null);
    setSingleDayDate(null);
    setView('home');
  }, []);

  // Unified city matching for favorites (prevents duplicate default cities: M5)
  const handleToggleFavorite = useCallback((city: City) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => isSameCity(f, city));
      if (exists) {
        return prev.filter((f) => !isSameCity(f, city));
      }
      return [...prev, city];
    });
  }, []);

  const handleGeolocate = useCallback(() => {
    if (!settings.toggles.enableGeolocation) return;
    if (!navigator.geolocation) {
      showNotice(t.notices.geoUnavailable);
      return;
    }
    geoCtrlRef.current?.abort();
    const ctrl = new AbortController();
    geoCtrlRef.current = ctrl;
    const reqId = ++geoReqIdRef.current;
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        if (reqId !== geoReqIdRef.current || ctrl.signal.aborted) return;
        let resolvedCity: City;
        try {
          resolvedCity = await reverseGeocodeCity(pos.coords.latitude, pos.coords.longitude, {
            signal: ctrl.signal,
            language: settings.language,
          });
        } catch {
          if (reqId !== geoReqIdRef.current || ctrl.signal.aborted) return;
          resolvedCity = {
            id: `geo-${pos.coords.latitude.toFixed(4)}-${pos.coords.longitude.toFixed(4)}`,
            name: t.common.myLocation,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
        }
        if (reqId !== geoReqIdRef.current || ctrl.signal.aborted) return;
        geoCtrlRef.current = null;
        setGeoLoading(false);
        closeMobileDayDetails({ restoreScroll: false });
        setActiveCity(resolvedCity);
        setCityFocusSeq((n) => n + 1);
        setHovered(null);
        setFocusedDay(null);
        setSingleDayDate(null);
        setReturnHighlightDate(null);
      },
      (err) => {
        if (reqId !== geoReqIdRef.current) return;
        geoCtrlRef.current = null;
        setGeoLoading(false);
        if (err.code === 1) {
          showNotice(t.notices.geoPermissionDenied);
        } else if (err.code === 3) {
          showNotice(t.notices.geoTimeout);
        } else {
          showNotice(t.notices.geoFailed);
        }
      },
      { timeout: 8000 }
    );
  }, [settings.toggles.enableGeolocation, settings.language, showNotice, closeMobileDayDetails]);

  // Jump to day card on Home (supports opening a single selected card when homeDayCards is off)
  const handleSelectDayToDetail = useCallback(
    (date: string) => {
      setHovered(null);
      const isAvailableForecast = upcomingDays.slice(0, 16).some((d) => d.date === date);
      if (!isAvailableForecast) return;
      if (!settings.toggles.homeDayCards) {
        setSingleDayDate(date);
      }
      setFocusedDay((prev) => ({ date, seq: (prev?.seq ?? 0) + 1 }));
      setView('home');
    },
    [settings.toggles.homeDayCards, upcomingDays]
  );

  const handleClearFocus = useCallback(() => {
    setFocusedDay(null);
  }, []);

  const handleHoverDay = useCallback(
    (day: UnifiedDay | null, rect: DOMRect | null) => {
      if (isMobile || !day || !rect) setHovered(null);
      else setHovered({ date: day.date, rect });
    },
    [isMobile]
  );

  const handleRefresh = useCallback(() => {
    void runForecastFetch(true);
    if (needsAirQuality) void runAirQualityFetch(true);
    if (needsMarine) void runMarineFetch(true);
  }, [runForecastFetch, runAirQualityFetch, runMarineFetch, needsAirQuality, needsMarine]);

  const pullToRefresh = usePullToRefresh({
    containerRef: contentScrollRef,
    enabled: Boolean(activeCity) && view !== 'map' && !searchOpen,
    isRefreshing: forecastLoading,
    onRefresh: handleRefresh,
  });

  const pulseHeaderButton = useCallback((el: HTMLButtonElement, blurAfter: boolean) => {
    triggerTapPulse(el, blurAfter);
  }, []);

  const handleGoHomeTop = useCallback(() => {
    setHovered(null);
    setFocusedDay(null);
    setSingleDayDate(null);
    setReturnHighlightDate(null);
    if (mobileDayDetailRef.current) {
      closeMobileDayDetails({ restoreScroll: false });
    }
    if (view !== 'home') {
      setView('home');
    } else if (contentScrollRef.current) {
      const reduced =
        !settings.toggles.weatherAnimations ||
        (typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      contentScrollRef.current.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth',
      });
    }
  }, [view, settings.toggles.weatherAnimations, closeMobileDayDetails]);

  // Primary navigation tabs (Settings lives in the top header, NOT in sidebar or bottom nav)
  const navItems: Array<{ id: ViewId; label: string; icon: React.ReactNode; visible: boolean }> = [
    { id: 'home', label: t.nav.home, icon: <Home size={19} />, visible: true },
    { id: 'map', label: t.nav.map, icon: <MapIcon size={19} />, visible: settings.toggles.tabMap },
    {
      id: 'thirty-day',
      label: t.nav.thirtyDay,
      icon: <CalendarRange size={19} />,
      visible: settings.toggles.tabThirtyDay,
    },
    {
      id: 'uv',
      label: t.nav.uv,
      icon: <SunMedium size={19} />,
      visible: settings.toggles.tabUv,
    },
  ];

  const visibleNav = navItems.filter((n) => n.visible);

  // Favorite city temperatures from active forecast, full cache, or lightweight batch cache
  const favoriteTemps = useMemo(() => {
    void favTempsTick;
    const map = new Map<string, string>();
    for (const fav of favorites) {
      const key = coordKey(fav.latitude, fav.longitude);
      let tempC: number | null = null;
      if (activeCity && isSameCity(fav, activeCity) && forecast?.current.temperature != null) {
        tempC = forecast.current.temperature;
      } else {
        tempC = getCachedForecastTemp(fav.latitude, fav.longitude);
      }
      if (tempC != null) {
        map.set(key, formatTemp(tempC, settings.tempUnit));
      }
    }
    return map;
  }, [favorites, activeCity, forecast, settings.tempUnit, favTempsTick]);

  if (!activeCity) {
    return (
      <CityOnboarding
        theme={resolvedTheme}
        language={settings.language}
        onToggleTheme={() =>
          setSettings((s) => ({ ...s, theme: resolvedTheme === 'dark' ? 'light' : 'dark' }))
        }
        onChangeLanguage={(language) => setSettings((s) => ({ ...s, language }))}
        onSelectCity={handleCompleteOnboarding}
      />
    );
  }

  const activeIsFavorite = favorites.some((f) => isSameCity(f, activeCity));

  return (
    <div
      className={`app-shell ${!settings.toggles.weatherAnimations ? 'is-still' : ''}`}
      data-page={activeMobileDay ? 'details' : view}
    >
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label={t.nav.navigationAria}>
        <button
          type="button"
          className="brand brand-btn"
          onClick={handleGoHomeTop}
          aria-label={t.nav.brandToHomeAria}
        >
          <BrandMark theme={resolvedTheme} size={39} className="brand-icon" />
          <span className="brand-name">{t.common.appName}</span>
        </button>

        <nav className="sidebar-nav" aria-label={t.nav.sectionsAria}>
          {visibleNav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${view === item.id ? 'is-active' : ''}`}
              aria-current={view === item.id ? 'page' : undefined}
              onClick={() => {
                setHovered(null);
                setView(item.id);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-eyebrow">{t.nav.favorites}</div>
        <div className="sidebar-cities">
          {favorites.map((city) => {
            const isActive = isSameCity(city, activeCity);
            const cachedLabel = favoriteTemps.get(coordKey(city.latitude, city.longitude));
            return (
              <button
                key={city.id}
                type="button"
                className={`sidebar-city-btn ${isActive ? 'is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleSelectCity(city)}
                title={city.district ? `${city.name}, ${city.district}` : city.name}
              >
                <span className="sidebar-city-name">{city.name}</span>
                {cachedLabel && <b className="sidebar-city-temp tabular">{cachedLabel}</b>}
              </button>
            );
          })}
          <button
            type="button"
            className="sidebar-add-btn"
            onClick={(e) => openSearchModal(e.currentTarget)}
          >
            <Plus size={18} />
            <span>{t.common.add}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`main-area ${view === 'map' ? 'is-map-view' : ''}`}>
        {view !== 'map' && (
          <div
            className={`ptr-indicator ${pullToRefresh.isPulling ? 'is-pulling' : ''} ${
              pullToRefresh.isReady ? 'is-ready' : ''
            } ${pullToRefresh.isHolding ? 'is-refreshing' : ''}`}
            style={{
              opacity: pullToRefresh.isHolding
                ? 1
                : Math.min(1, pullToRefresh.progress * 1.25),
              transform: `translate3d(-50%, ${
                pullToRefresh.pullDistance > 0 || pullToRefresh.isHolding
                  ? pullToRefresh.pullDistance - 24
                  : -56
              }px, 0) scale(${
                pullToRefresh.isHolding
                  ? 1
                  : pullToRefresh.isReady
                    ? 1.06
                    : 0.72 + pullToRefresh.progress * 0.28
              })`,
            }}
            aria-hidden="true"
          >
            <div className="ptr-pill">
              <RefreshCw
                size={18}
                className={pullToRefresh.isHolding ? 'is-spinning' : ''}
                style={
                  pullToRefresh.isHolding
                    ? undefined
                    : { transform: `rotate(${Math.round(pullToRefresh.progress * 270)}deg)` }
                }
              />
            </div>
          </div>
        )}

        <div
          ref={contentScrollRef}
          className={`content-scroll ${view === 'map' ? 'is-map-scroll' : ''}`}
          onScroll={(e) => {
            syncHeaderFill(e.currentTarget.scrollTop);
          }}
        >
          <header ref={topBarRef} className="top-bar">
            <div className="top-bar-inner">
              <button
                type="button"
                className="mini-brand-btn"
                onClick={(e) => {
                  handleGoHomeTop();
                  pulseHeaderButton(e.currentTarget, e.detail > 0);
                }}
                aria-label={t.nav.toHomeAria}
              >
                <span className="brand">
                  <BrandMark theme={resolvedTheme} size={33} className="brand-icon" />
                  <span className="mini-brand-text">
                    {view === 'home' && !activeMobileDay ? t.common.appName : activeCity.name}
                  </span>
                </span>
              </button>

              <button
                type="button"
                className="header-btn header-find-btn"
                onClick={(e) => {
                  const trigger = e.currentTarget;
                  pulseHeaderButton(trigger, e.detail > 0);
                  openSearchModal(trigger);
                }}
                aria-label={fmt(t.nav.searchCityAria, { city: activeCity.name })}
                title={fmt(t.nav.searchCityAria, { city: activeCity.name })}
              >
                <Search size={18} />
                <span className="header-find-label">{activeCity.name}</span>
              </button>

              {settings.toggles.enableGeolocation && (
                <button
                  type="button"
                  className="header-btn header-locate-btn"
                  onClick={(e) => {
                    pulseHeaderButton(e.currentTarget, e.detail > 0);
                    handleGeolocate();
                  }}
                  disabled={geoLoading}
                  aria-label={t.nav.locateMe}
                  title={t.nav.locateMe}
                >
                  {geoLoading ? (
                    <Loader2 size={18} className="is-spinning" />
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M21 3 3 10.7l7.8 2.5L13.3 21Z" />
                    </svg>
                  )}
                  <span>{geoLoading ? t.nav.locating : t.nav.locateMe}</span>
                </button>
              )}

              <button
                type="button"
                className={`header-btn header-fav-btn ${activeIsFavorite ? 'is-fav' : ''}`}
                onClick={(e) => {
                  pulseHeaderButton(e.currentTarget, e.detail > 0);
                  handleToggleFavorite(activeCity);
                }}
                aria-label={
                  activeIsFavorite
                    ? fmt(t.nav.removeFavoriteAria, { city: activeCity.name })
                    : fmt(t.nav.addFavoriteAria, { city: activeCity.name })
                }
                title={
                  activeIsFavorite
                    ? fmt(t.nav.removeFavoriteAria, { city: activeCity.name })
                    : fmt(t.nav.addFavoriteAria, { city: activeCity.name })
                }
              >
                <Star size={18} fill={activeIsFavorite ? 'currentColor' : 'none'} />
              </button>

              <button
                type="button"
                className="header-btn header-refresh-btn"
                onClick={(e) => {
                  pulseHeaderButton(e.currentTarget, e.detail > 0);
                  handleRefresh();
                }}
                disabled={forecastLoading}
                aria-label={t.nav.refreshForecastAria}
                title={t.nav.refreshForecastAria}
              >
                <RefreshCw size={18} className={forecastLoading ? 'is-spinning' : ''} />
              </button>

              <button
                type="button"
                className="header-btn header-theme-btn"
                onClick={(e) => {
                  pulseHeaderButton(e.currentTarget, e.detail > 0);
                  setSettings((s) => ({ ...s, theme: resolvedTheme === 'dark' ? 'light' : 'dark' }));
                }}
                aria-label={
                  resolvedTheme === 'dark'
                    ? t.nav.enableLightThemeAria
                    : t.nav.enableDarkThemeAria
                }
                title={
                  resolvedTheme === 'dark' ? t.nav.lightThemeTitle : t.nav.darkThemeTitle
                }
              >
                {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                type="button"
                className="header-btn header-tune-btn"
                aria-pressed={view === 'settings'}
                aria-label={t.nav.settings}
                title={t.nav.settings}
                onClick={(e) => {
                  pulseHeaderButton(e.currentTarget, e.detail > 0);
                  setHovered(null);
                  setView('settings');
                }}
              >
                <Settings size={18} />
                <span>{t.nav.settings}</span>
              </button>
            </div>
          </header>

          <div
            className={`content-body ${view === 'map' ? 'is-map-body' : ''} ${
              pullToRefresh.isPulling ? 'is-ptr-pulling' : ''
            }`}
            style={
              view !== 'map' && pullToRefresh.pullDistance > 0
                ? { transform: `translate3d(0, ${Math.round(pullToRefresh.pullDistance * 0.42)}px, 0)` }
                : undefined
            }
          >
            {storageWarning && view !== 'map' && (
              <div className="view-stack" style={{ marginBottom: '12px' }}>
                <div className="info-banner is-error stale-banner">
                  <span>{storageWarning}</span>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setStorageWarning(null)}
                  >
                    {t.common.hide}
                  </button>
                </div>
              </div>
            )}

            {forecastError && forecast && view !== 'map' && view !== 'settings' && (
              <div className="view-stack" style={{ marginBottom: '12px' }}>
                <div className="info-banner is-error stale-banner" role="alert">
                  <span>
                    {fmt(t.settings.refreshErrorWithCache, { error: forecastError })}
                  </span>
                  <button
                    type="button"
                    className="text-link"
                    onClick={handleRefresh}
                    disabled={forecastLoading}
                  >
                    {t.common.retry}
                  </button>
                </div>
              </div>
            )}

            {!forecastError && forecast?.fromCache && view !== 'map' && view !== 'settings' && (
              <div className="view-stack" style={{ marginBottom: '12px' }}>
                <div className="info-banner stale-banner" role="status" aria-live="polite">
                  <span>
                    {fmt(t.settings.offlineCachedBanner, {
                      atTime:
                        forecast.fetchedAt > 0
                          ? fmt(t.settings.offlineCachedAt, {
                              time: new Intl.DateTimeFormat(t.locale, {
                                hour: '2-digit',
                                minute: '2-digit',
                                hourCycle: 'h23',
                              }).format(new Date(forecast.fetchedAt)),
                            })
                          : '',
                    })}
                  </span>
                  <button
                    type="button"
                    className="text-link"
                    onClick={handleRefresh}
                    disabled={forecastLoading}
                  >
                    {t.common.retry}
                  </button>
                </div>
              </div>
            )}

            {view === 'map' ? (
              <WeatherMap
                activeCity={activeCity}
                settings={settings}
                resolvedTheme={resolvedTheme}
                timeZone={forecast?.timezone ?? activeCity.timezone}
                isMobile={isMobile}
                cityFocusSeq={cityFocusSeq}
                geoLoading={geoLoading}
                onGeolocate={handleGeolocate}
              />
            ) : view === 'settings' ? (
              <SettingsView
                settings={settings}
                forecastLoading={forecastLoading}
                hasForecast={Boolean(forecast)}
                lastUpdatedAt={forecast?.fetchedAt ?? null}
                forecastFromCache={Boolean(forecast?.fromCache)}
                forecastError={forecastError}
                onUpdate={setSettings}
                onRefresh={handleRefresh}
              />
            ) : forecastError && !forecast ? (
              <div className="view-stack">
                <div className="card state-card" role="alert">
                  <h2>{fmt(t.notices.forecastLoadErrorTitle, { city: activeCity.name })}</h2>
                  <p className="muted">{forecastError}</p>
                  <button type="button" className="primary-btn" onClick={handleRefresh}>
                    {t.common.retry}
                  </button>
                </div>
              </div>
            ) : !forecast ? (
              <div className="view-stack">
                <div className="card state-card">
                  <div className="skeleton-spinner" />
                  <p className="muted">{fmt(t.notices.forecastLoading, { city: activeCity.name })}</p>
                </div>
              </div>
            ) : activeMobileDay ? (
              <MobileDayDetailView
                days={upcomingDays.slice(0, 16)}
                activeDate={activeMobileDay.date}
                todayIso={todayIso}
                nowTimeIso={forecast.current.time}
                settings={settings}
                onSelectDate={selectMobileDayDate}
              />
            ) : view === 'home' ? (
              <HomeView
                city={activeCity}
                forecast={forecast}
                airQuality={airQuality}
                marine={marine}
                upcomingDays={upcomingDays}
                today={today}
                settings={settings}
                resolvedTheme={resolvedTheme}
                isMobile={isMobile}
                singleDayDate={singleDayDate}
                focusedDate={focusedDay?.date ?? null}
                returnHighlightDate={returnHighlightDate}
                focusSeq={focusedDay?.seq ?? 0}
                onClearFocus={handleClearFocus}
                onOpenMap={() => setView('map')}
                onNavigate={setView}
                onSelectDay={handleSelectDayToDetail}
                onOpenMobileDayDetails={(date) => openMobileDayDetails(date, 'home')}
                onHoverDay={handleHoverDay}
              />
            ) : view === 'thirty-day' ? (
              <ThirtyDayView
                allDays={allDays}
                todayIso={todayIso}
                settings={settings}
                isMobile={isMobile}
                archiveLoading={archiveLoading}
                archiveError={archiveError}
                onSelectForecastDay={handleSelectDayToDetail}
                onOpenMobileDayDetails={(date) => openMobileDayDetails(date, 'thirty-day')}
                onHoverDay={handleHoverDay}
              />
            ) : view === 'uv' ? (
              <UvIndexView forecast={forecast} />
            ) : null}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label={t.nav.mobileNavigationAria}>
        {visibleNav.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-item ${view === item.id ? 'is-active' : ''}`}
            aria-current={view === item.id ? 'page' : undefined}
            onClick={() => {
              setHovered(null);
              if (mobileDayDetailRef.current) {
                closeMobileDayDetails({ restoreScroll: false });
              }
              setView(item.id);
            }}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* City Search & Favorites Modal */}
      <CitySearchModal
        open={searchOpen}
        activeCity={activeCity}
        activeCityTempC={forecast?.current.temperature ?? null}
        favorites={favorites}
        tempUnit={settings.tempUnit}
        language={settings.language}
        enableGeolocation={settings.toggles.enableGeolocation}
        geoLoading={geoLoading}
        returnFocusRef={searchTriggerRef}
        onClose={() => closeSearchModal()}
        onSelectCity={handleSelectCity}
        onToggleFavorite={handleToggleFavorite}
        onGeolocate={handleGeolocate}
      />

      {/* Transient Status Notice */}
      {notice && (
        <div className="app-notice" role="status" aria-live="polite">
          {notice}
        </div>
      )}

      {/* Shared smart-positioned hover popover */}
      <DayHoverPopover
        day={hoveredDay}
        anchorRect={hovered?.rect ?? null}
        settings={settings}
      />
    </div>
  );
}

export default App;
