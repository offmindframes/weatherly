import React, { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { searchCities } from '../services/openMeteo';
import { ONBOARDING_CITIES } from '../store/settings';
import { City, ThemeMode } from '../types/weather';
import { formatRequestErrorRu } from '../utils/errors';

interface CityOnboardingProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onSelectCity: (city: City) => void;
}

export const CityOnboarding: React.FC<CityOnboardingProps> = ({
  theme,
  onToggleTheme,
  onSelectCity,
}) => {
  const [query, setQuery] = useState('');
  const [retrySeq, setRetrySeq] = useState(0);
  const [searchResult, setSearchResult] = useState<{
    query: string;
    items: City[];
    error: string | null;
  }>({
    query: '',
    items: [],
    error: null,
  });
  const [loading, setLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const geoReqIdRef = useRef(0);
  const lastRetrySeqRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      geoReqIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSearchResult({ query: '', items: [], error: null });
      setLoading(false);
      return;
    }
    const isManualRetry = retrySeq !== lastRetrySeqRef.current;
    lastRetrySeqRef.current = retrySeq;

    setLoading(true);
    setSearchResult({ query: '', items: [], error: null });

    const ctrl = new AbortController();
    const delayMs = isManualRetry ? 0 : 260;
    const timer = window.setTimeout(async () => {
      try {
        const list = await searchCities(trimmed, ctrl.signal);
        if (!ctrl.signal.aborted) {
          setSearchResult({ query: trimmed, items: list, error: null });
        }
      } catch (err) {
        if (ctrl.signal.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
          return;
        }
        setSearchResult({
          query: trimmed,
          items: [],
          error: formatRequestErrorRu(err, 'search'),
        });
      } finally {
        if (!ctrl.signal.aborted) {
          setLoading(false);
        }
      }
    }, delayMs);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, retrySeq]);

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setGeoError('Геолокация недоступна в этом браузере');
      return;
    }
    const reqId = ++geoReqIdRef.current;
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (reqId !== geoReqIdRef.current) return;
        setGeoLoading(false);
        onSelectCity({
          id: `geo-${pos.coords.latitude.toFixed(4)}-${pos.coords.longitude.toFixed(4)}`,
          name: 'Моё место',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
      },
      () => {
        if (reqId !== geoReqIdRef.current) return;
        setGeoLoading(false);
        setGeoError('Не удалось получить координаты — выберите город из поиска');
      },
      { timeout: 8000 }
    );
  };

  const trimmedQuery = query.trim();
  const isSearchPending = trimmedQuery.length >= 2 && (loading || searchResult.query !== trimmedQuery);
  const matchedResults = searchResult.query === trimmedQuery ? searchResult.items : [];
  const searchError = searchResult.query === trimmedQuery ? searchResult.error : null;

  return (
    <div className="onboarding-shell">
      <button
        type="button"
        className="chip-btn onboarding-theme-btn"
        onClick={onToggleTheme}
        title="Переключить тему"
      >
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        <span>{theme === 'dark' ? 'Светлая' : 'Тёмная'}</span>
      </button>

      <div className="card onboarding-card">
        <div className="onboarding-brand">
          <BrandMark theme={theme} size={36} className="brand-icon" />
          <span className="brand-name">Weatherly</span>
        </div>

        <h1 className="onboarding-title">Выберите ваш город</h1>
        <p className="onboarding-sub">
          Укажите населённый пункт для прогноза погоды. Позже его можно сменить или добавить избранные.
        </p>

        <div className="onboarding-search-wrap">
          <Search size={17} className="city-search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            className="city-search-input onboarding-search-input"
            placeholder="Например: Москва, Казань, Сочи…"
            value={query}
            autoFocus
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="city-search-clear"
              onClick={() => {
                setQuery('');
                setSearchResult({ query: '', items: [], error: null });
                setLoading(false);
                searchInputRef.current?.focus();
              }}
              aria-label="Очистить поиск"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {trimmedQuery.length >= 2 && (
          <div className="onboarding-results" role="listbox" aria-label="Результаты поиска">
            {isSearchPending ? (
              <div className="city-dropdown-empty">Ищу…</div>
            ) : searchError ? (
              <div className="search-error-state" role="alert">
                <p className="search-error-text">{searchError}</p>
                <button
                  type="button"
                  className="chip-btn search-retry-btn"
                  onClick={() => {
                    setRetrySeq((n) => n + 1);
                    searchInputRef.current?.focus();
                  }}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>Повторить</span>
                </button>
              </div>
            ) : matchedResults.length === 0 ? (
              <div className="city-dropdown-empty">Ничего не найдено</div>
            ) : (
              matchedResults.map((city) => (
                <button
                  key={city.id}
                  type="button"
                  className="city-dropdown-item onboarding-result-item"
                  onClick={() => onSelectCity(city)}
                >
                  <MapPin size={15} />
                  <div>
                    <div className="city-dropdown-name">{city.name}</div>
                    {(city.region || city.country) && (
                      <div className="city-dropdown-sub">{city.region || city.country}</div>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        <div className="onboarding-geo-row">
          <button
            type="button"
            className="chip-btn onboarding-geo-btn"
            onClick={handleGeolocate}
            disabled={geoLoading}
          >
            <LocateFixed size={15} />
            <span>{geoLoading ? 'Определяю местоположение…' : 'Определить моё местоположение'}</span>
          </button>
          {geoError && <span className="inline-error">{geoError}</span>}
        </div>

        <div className="onboarding-popular">
          <div className="onboarding-popular-label">Популярные города</div>
          <div className="onboarding-popular-chips">
            {ONBOARDING_CITIES.map((city) => (
              <button
                key={city.id}
                type="button"
                className="chip-btn"
                onClick={() => onSelectCity(city)}
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
