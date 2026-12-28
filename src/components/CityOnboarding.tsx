import React, { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { t } from '../i18n';
import { BrandMark } from './BrandMark';
import { LanguagePicker } from './LanguagePicker';
import { searchCities } from '../services/openMeteo';
import { reverseGeocodeCity } from '../services/reverseGeocode';
import { getOnboardingCities } from '../store/settings';
import { City, LanguageCode, ResolvedTheme } from '../types/weather';
import { formatRequestErrorRu } from '../utils/errors';

interface CityOnboardingProps {
  theme: ResolvedTheme;
  language: LanguageCode;
  onToggleTheme: () => void;
  onChangeLanguage: (language: LanguageCode) => void;
  onSelectCity: (city: City) => void;
}

export const CityOnboarding: React.FC<CityOnboardingProps> = ({
  theme,
  language,
  onToggleTheme,
  onChangeLanguage,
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
  const geoCtrlRef = useRef<AbortController | null>(null);
  const geoReqIdRef = useRef(0);
  const lastRetrySeqRef = useRef(0);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      geoReqIdRef.current += 1;
      geoCtrlRef.current?.abort();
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
        const list = await searchCities(trimmed, ctrl.signal, language);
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
  }, [query, retrySeq, language]);

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setGeoError(t.notices.geoUnavailable);
      return;
    }
    geoCtrlRef.current?.abort();
    const ctrl = new AbortController();
    geoCtrlRef.current = ctrl;
    const reqId = ++geoReqIdRef.current;
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        if (reqId !== geoReqIdRef.current || ctrl.signal.aborted) return;
        let resolvedCity: City;
        try {
          resolvedCity = await reverseGeocodeCity(pos.coords.latitude, pos.coords.longitude, {
            signal: ctrl.signal,
            language,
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
        onSelectCity(resolvedCity);
      },
      () => {
        if (reqId !== geoReqIdRef.current) return;
        geoCtrlRef.current = null;
        setGeoLoading(false);
        setGeoError(t.onboarding.geoError);
      },
      { timeout: 8000 }
    );
  };

  const trimmedQuery = query.trim();
  const isSearchPending = trimmedQuery.length >= 2 && (loading || searchResult.query !== trimmedQuery);
  const matchedResults = searchResult.query === trimmedQuery ? searchResult.items : [];
  const searchError = searchResult.query === trimmedQuery ? searchResult.error : null;

  const onboardingCities = getOnboardingCities(language);

  return (
    <div className="onboarding-shell">
      <div className="onboarding-top-actions">
        <LanguagePicker
          variant="onboarding"
          ariaLabel={t.onboarding.languageAria}
          value={language}
          onChange={onChangeLanguage}
        />

        <button
          type="button"
          className="chip-btn onboarding-theme-btn"
          onClick={onToggleTheme}
          title={t.nav.toggleThemeTitle}
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          <span>{theme === 'dark' ? t.onboarding.themeLight : t.onboarding.themeDark}</span>
        </button>
      </div>

      <div className="card onboarding-card">
        <div className="onboarding-brand">
          <BrandMark theme={theme} size={36} className="brand-icon" />
          <span className="brand-name">{t.common.appName}</span>
        </div>

        <h1 className="onboarding-title">{t.onboarding.title}</h1>
        <p className="onboarding-sub">{t.onboarding.subtitle}</p>

        <div className="onboarding-search-wrap">
          <Search size={17} className="city-search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            className="city-search-input onboarding-search-input"
            placeholder={t.onboarding.placeholder}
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
              aria-label={t.search.clearAria}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {trimmedQuery.length >= 2 && (
          <div className="onboarding-results" role="listbox" aria-label={t.search.resultsAria}>
            {isSearchPending ? (
              <div className="city-dropdown-empty">{t.search.searchingShort}</div>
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
                  <span>{t.common.retry}</span>
                </button>
              </div>
            ) : matchedResults.length === 0 ? (
              <div className="city-dropdown-empty">{t.search.empty}</div>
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
            <span>{geoLoading ? t.onboarding.locatingButton : t.onboarding.locateButton}</span>
          </button>
          {geoError && <span className="inline-error">{geoError}</span>}
        </div>

        <div className="onboarding-popular">
          <div className="onboarding-popular-label">{t.onboarding.popularLabel}</div>
          <div className="onboarding-popular-chips">
            {onboardingCities.map((city) => (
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
