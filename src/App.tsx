import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarRange,
  Home,
  Map as MapIcon,
  Moon,
  RefreshCw,
  Settings,
  Sun,
  SunMedium,
} from 'lucide-react';
import { CityOnboarding } from './components/CityOnboarding';
import { CitySearch } from './components/CitySearch';
import { DayHoverPopover } from './components/DayHoverPopover';
import { WeatherMap } from './components/WeatherMap';
import {
  CACHE_TTL,
  computeTargetArchiveDates,
  coordKey,
  fetchAirQuality,
  fetchArchiveAveragesForDates,
  fetchForecast,
  fetchMarineWaterTemp,
  getCurrentDateInTimezone,
  getCurrentHourPrefixInTimezone,
} from './services/openMeteo';
import {
  hasSavedFavorites,
  isSameCity,
  loadFavorites,
  loadSavedActiveCity,
  loadSettings,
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
  UnifiedDay,
  ViewId,
} from './types/weather';
import { buildUnifiedDays } from './utils/forecastTransforms';
import { HomeView } from './views/HomeView';
import { SettingsView } from './views/SettingsView';
import { ThirtyDayView } from './views/ThirtyDayView';
import { UvIndexView } from './views/UvIndexView';

interface CityBound<T> {
  cityKey: string;
  data: T;
}

export function App() {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [favorites, setFavorites] = useState<City[]>(() => loadFavorites());
  const [activeCity, setActiveCity] = useState<City | null>(() => loadSavedActiveCity(favorites));
  const [view, setView] = useState<ViewId>('home');
  const [focusedDay, setFocusedDay] = useState<{ date: string; seq: number } | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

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

  const forecastCtrlRef = useRef<AbortController | null>(null);
  const forecastReqIdRef = useRef(0);
  const aqCtrlRef = useRef<AbortController | null>(null);
  const aqReqIdRef = useRef(0);
  const marineCtrlRef = useRef<AbortController | null>(null);
  const marineReqIdRef = useRef(0);

  const activeCityKey = activeCity ? coordKey(activeCity.latitude, activeCity.longitude) : '';

  const forecast = activeCity && forecastEntry?.cityKey === activeCityKey ? forecastEntry.data : null;
  const forecastError =
    activeCity && forecastErrorEntry?.cityKey === activeCityKey ? forecastErrorEntry.data : null;
  const airQuality = activeCity && aqEntry?.cityKey === activeCityKey ? aqEntry.data : null;
  const marine = activeCity && marineEntry?.cityKey === activeCityKey ? marineEntry.data : null;
  const archiveDays = activeCity && archiveEntry?.cityKey === activeCityKey ? archiveEntry.data : null;
  const archiveError =
    activeCity && archiveErrorEntry?.cityKey === activeCityKey ? archiveErrorEntry.data : null;

  // Reset scroll position and stale day focus when switching top-level views (M16)
  useEffect(() => {
    if (view !== 'home') {
      setFocusedDay(null);
    }
    if (view === 'home' && focusedDay) return;
    if (contentScrollRef.current) {
      contentScrollRef.current.scrollTop = 0;
    }
  }, [view]);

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

  // Sync theme to document root & meta theme-color, persist settings (M7)
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', settings.theme === 'dark' ? '#0f1218' : '#f3f5f8');
    }
    const ok = saveSettings(settings);
    if (!ok) {
      setStorageWarning('Не удалось сохранить настройки — локальное хранилище переполнено.');
    } else {
      setStorageWarning(null);
    }
  }, [settings]);

  useEffect(() => {
    if (!activeCity) return;
    const ok = saveFavorites(favorites);
    if (!ok) {
      setStorageWarning('Не удалось сохранить избранные города — локальное хранилище переполнено.');
    }
  }, [favorites, activeCity]);

  useEffect(() => {
    if (!activeCity) return;
    const ok = saveActiveCity(activeCity);
    if (!ok) {
      setStorageWarning('Не удалось сохранить выбранный город — локальное хранилище переполнено.');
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
          data: err instanceof Error ? err.message : 'Ошибка загрузки прогноза',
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
      const forecastStale = now - forecast.fetchedAt >= CACHE_TTL.forecast;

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
            data: err instanceof Error ? err.message : 'Ошибка загрузки архива',
          });
        }
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setArchiveLoading(false);
      });
    return () => ctrl.abort();
  }, [needsArchive, forecastTodayIso, forecastLastDateIso, activeCity?.latitude, activeCity?.longitude, activeCityKey]);

  const allDays = useMemo(() => {
    if (!forecast) return [];
    return buildUnifiedDays(forecast, airQuality, marine, archiveDays);
  }, [forecast, airQuality, marine, archiveDays]);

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

  const handleSelectCity = useCallback((city: City) => {
    setActiveCity(city);
    setHovered(null);
    setFocusedDay(null);
  }, []);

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
    setView('home');
  }, []);

  // Unified city matching for favorites (prevents duplicate default cities: M5)
  const handleToggleFavorite = useCallback((city: City) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => isSameCity(f, city));
      if (exists) {
        return prev.length > 1 ? prev.filter((f) => !isSameCity(f, city)) : prev;
      }
      return [...prev, city];
    });
  }, []);

  // Jump to day card on Home when 10-day cards feed is enabled
  const handleSelectDayToDetail = useCallback(
    (date: string) => {
      setHovered(null);
      if (!settings.toggles.homeDayCards) return;
      setFocusedDay((prev) => ({ date, seq: (prev?.seq ?? 0) + 1 }));
      setView('home');
    },
    [settings.toggles.homeDayCards]
  );

  const handleClearFocus = useCallback(() => {
    setFocusedDay(null);
  }, []);

  const handleHoverDay = useCallback((day: UnifiedDay | null, rect: DOMRect | null) => {
    if (!day || !rect) setHovered(null);
    else setHovered({ date: day.date, rect });
  }, []);

  const handleRefresh = useCallback(() => {
    void runForecastFetch(true);
    if (needsAirQuality) void runAirQualityFetch(true);
    if (needsMarine) void runMarineFetch(true);
  }, [runForecastFetch, runAirQualityFetch, runMarineFetch, needsAirQuality, needsMarine]);

  const navItems: Array<{ id: ViewId; label: string; icon: React.ReactNode; visible: boolean }> = [
    { id: 'home', label: 'Главная', icon: <Home size={18} />, visible: true },
    { id: 'map', label: 'Карта', icon: <MapIcon size={18} />, visible: settings.toggles.tabMap },
    { id: 'thirty-day', label: '30 дней', icon: <CalendarRange size={18} />, visible: settings.toggles.tabThirtyDay },
    { id: 'uv', label: 'УФ-индекс', icon: <SunMedium size={18} />, visible: settings.toggles.tabUv },
    { id: 'settings', label: 'Настройки', icon: <Settings size={18} />, visible: true },
  ];

  const visibleNav = navItems.filter((n) => n.visible);

  if (!activeCity) {
    return (
      <CityOnboarding
        theme={settings.theme}
        onToggleTheme={() =>
          setSettings((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))
        }
        onSelectCity={handleCompleteOnboarding}
      />
    );
  }

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="Навигация">
        <div className="brand">
          <img src="./icons/weatherly.svg" alt="" className="brand-icon" />
          <span className="brand-name">Weatherly</span>
        </div>

        <nav className="sidebar-nav">
          {visibleNav.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${view === item.id ? 'is-active' : ''}`}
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

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-action-btn"
            onClick={() =>
              setSettings((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))
            }
            title="Переключить тему"
          >
            {settings.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span>{settings.theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</span>
          </button>
          <button
            type="button"
            className="sidebar-action-btn"
            onClick={handleRefresh}
            disabled={forecastLoading}
            title="Обновить прогноз"
          >
            <RefreshCw size={16} className={forecastLoading ? 'is-spinning' : ''} />
            <span>Обновить</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`main-area ${view === 'map' ? 'is-map-view' : ''}`}>
        <header className="top-bar">
          <CitySearch
            activeCity={activeCity}
            favorites={favorites}
            enableGeolocation={settings.toggles.enableGeolocation}
            onSelectCity={handleSelectCity}
            onToggleFavorite={handleToggleFavorite}
          />
          <button
            type="button"
            className="mobile-refresh-btn"
            onClick={handleRefresh}
            disabled={forecastLoading}
            aria-label="Обновить прогноз"
          >
            <RefreshCw size={17} className={forecastLoading ? 'is-spinning' : ''} />
          </button>
        </header>

        <div ref={contentScrollRef} className={`content-scroll ${view === 'map' ? 'is-map-scroll' : ''}`}>
          {storageWarning && view !== 'map' && (
            <div className="view-stack" style={{ marginBottom: '12px' }}>
              <div className="info-banner is-error stale-banner">
                <span>{storageWarning}</span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setStorageWarning(null)}
                >
                  Скрыть
                </button>
              </div>
            </div>
          )}

          {forecastError && forecast && view !== 'map' && view !== 'settings' && (
            <div className="view-stack" style={{ marginBottom: '12px' }}>
              <div className="info-banner is-error stale-banner">
                <span>
                  Не удалось обновить прогноз ({forecastError}). Показаны ранее загруженные данные.
                </span>
                <button
                  type="button"
                  className="text-link"
                  onClick={handleRefresh}
                  disabled={forecastLoading}
                >
                  Повторить
                </button>
              </div>
            </div>
          )}

          {view === 'map' ? (
            <WeatherMap
              activeCity={activeCity}
              settings={settings}
              timeZone={forecast?.timezone ?? activeCity.timezone}
            />
          ) : view === 'settings' ? (
            <SettingsView settings={settings} onUpdate={setSettings} />
          ) : forecastError && !forecast ? (
            <div className="card state-card">
              <h2>Не удалось загрузить погоду для {activeCity.name}</h2>
              <p className="muted">{forecastError}</p>
              <button type="button" className="primary-btn" onClick={handleRefresh}>
                Повторить
              </button>
            </div>
          ) : !forecast ? (
            <div className="card state-card">
              <div className="skeleton-spinner" />
              <p className="muted">Загружаю прогноз для {activeCity.name}…</p>
            </div>
          ) : view === 'home' ? (
            <HomeView
              city={activeCity}
              forecast={forecast}
              airQuality={airQuality}
              marine={marine}
              upcomingDays={upcomingDays}
              today={today}
              settings={settings}
              focusedDate={focusedDay?.date ?? null}
              focusSeq={focusedDay?.seq ?? 0}
              onClearFocus={handleClearFocus}
              onOpenMap={() => setView('map')}
              onNavigate={setView}
              onSelectDay={handleSelectDayToDetail}
              onHoverDay={handleHoverDay}
            />
          ) : view === 'thirty-day' ? (
            <ThirtyDayView
              allDays={allDays}
              todayIso={todayIso}
              settings={settings}
              archiveLoading={archiveLoading}
              archiveError={archiveError}
              onSelectForecastDay={handleSelectDayToDetail}
              onHoverDay={handleHoverDay}
            />
          ) : view === 'uv' ? (
            <UvIndexView forecast={forecast} />
          ) : null}
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-nav" aria-label="Мобильная навигация">
        {visibleNav.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-nav-item ${view === item.id ? 'is-active' : ''}`}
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
