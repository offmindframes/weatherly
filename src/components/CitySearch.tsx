import React, { RefObject, useEffect, useRef, useState } from 'react';
import { Loader2, RefreshCw, Star, X } from 'lucide-react';
import { fmt, t } from '../i18n';
import { getCachedForecastTemp, searchCities } from '../services/openMeteo';
import { isDistrictScriptCompatible } from '../services/reverseGeocode';
import { isSameCity } from '../store/settings';
import { City, LanguageCode, TempUnit } from '../types/weather';
import { formatRequestErrorRu } from '../utils/errors';
import { formatTemp } from '../utils/format';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface CitySearchModalProps {
  open: boolean;
  activeCity: City;
  activeCityTempC: number | null;
  favorites: City[];
  tempUnit: TempUnit;
  language: LanguageCode;
  enableGeolocation: boolean;
  geoLoading: boolean;
  returnFocusRef?: RefObject<HTMLElement | null>;
  onClose: () => void;
  onSelectCity: (city: City) => void;
  onToggleFavorite: (city: City) => void;
  onGeolocate: () => void;
}

export const CitySearchModal: React.FC<CitySearchModalProps> = ({
  open,
  activeCity,
  activeCityTempC,
  favorites,
  tempUnit,
  language,
  enableGeolocation,
  geoLoading,
  returnFocusRef,
  onClose,
  onSelectCity,
  onToggleFavorite,
  onGeolocate,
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
  const [viewportBox, setViewportBox] = useState<{
    top: number;
    height: number;
    keyboardOpen: boolean;
  } | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastRetrySeqRef = useRef(0);
  const isTouchDevice =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  useModalFocusTrap(open, dialogRef, {
    initialFocusRef: isTouchDevice ? dialogRef : inputRef,
    returnFocusRef,
    onEscape: onClose,
  });

  useEffect(() => {
    if (!open) {
      setViewportBox(null);
      return;
    }
    const vv = window.visualViewport;
    if (!vv) return;

    const baselineHeight = Math.max(window.innerHeight, vv.height);
    const updateViewport = () => {
      const height = Math.round(vv.height);
      const top = Math.max(0, Math.round(vv.offsetTop));
      const keyboardOpen = baselineHeight - height > 100 || window.innerHeight - height > 100;
      setViewportBox({ top, height, keyboardOpen });
    };

    updateViewport();
    vv.addEventListener('resize', updateViewport);
    vv.addEventListener('scroll', updateViewport);
    window.addEventListener('resize', updateViewport);
    return () => {
      vv.removeEventListener('resize', updateViewport);
      vv.removeEventListener('scroll', updateViewport);
      window.removeEventListener('resize', updateViewport);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setRetrySeq(0);
      lastRetrySeqRef.current = 0;
      setSearchResult({ query: '', items: [], error: null });
      setLoading(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, query, retrySeq, language]);

  if (!open) return null;

  const isFav = (city: City) => favorites.some((f) => isSameCity(f, city));

  const getCityCachedTempLabel = (city: City): string | null => {
    if (isSameCity(city, activeCity) && activeCityTempC != null) {
      return formatTemp(activeCityTempC, tempUnit);
    }
    const cached = getCachedForecastTemp(city.latitude, city.longitude);
    return cached != null ? formatTemp(cached, tempUnit) : null;
  };

  const getCitySubtitle = (city: City): string | undefined => {
    if (city.district && isDistrictScriptCompatible(city.name, city.district)) {
      if (city.region && city.region.toLowerCase() !== city.name.toLowerCase()) {
        return `${city.district} · ${city.region}`;
      }
      return city.district;
    }
    return city.region || city.country;
  };

  const trimmedQuery = query.trim();
  const isSearchPending =
    trimmedQuery.length >= 2 && (loading || searchResult.query !== trimmedQuery);
  const matchedResults = searchResult.query === trimmedQuery ? searchResult.items : [];
  const searchError = searchResult.query === trimmedQuery ? searchResult.error : null;
  const itemsToRender = trimmedQuery.length >= 2 ? matchedResults : favorites;

  const shadeStyle: React.CSSProperties | undefined =
    viewportBox && (isTouchDevice || viewportBox.keyboardOpen || viewportBox.top > 0)
      ? {
          top: `${viewportBox.top}px`,
          height: `${viewportBox.height}px`,
          bottom: 'auto',
        }
      : undefined;

  return (
    <div
      className={`modal-shade${viewportBox?.keyboardOpen ? ' is-keyboard-open' : ''}`}
      style={shadeStyle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        ref={dialogRef}
        tabIndex={-1}
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="city-search-modal-title"
      >
        <div className="modal-header">
          <h2 id="city-search-modal-title">{t.search.modalTitle}</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.common.close}
            title={t.common.close}
          >
            <X size={19} />
          </button>
        </div>

        <div className="modal-search-box">
          <input
            ref={inputRef}
            type="search"
            className="modal-search-input"
            placeholder={t.search.inputPlaceholder}
            aria-label={t.search.inputAria}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="modal-search-clear"
              onClick={() => {
                setQuery('');
                setSearchResult({ query: '', items: [], error: null });
                setLoading(false);
                inputRef.current?.focus();
              }}
              aria-label={t.search.clearAria}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {enableGeolocation && (
          <button
            type="button"
            className="modal-locate-btn"
            onClick={() => {
              onGeolocate();
              onClose();
            }}
            disabled={geoLoading}
          >
            {geoLoading ? (
              <Loader2 size={17} className="is-spinning" />
            ) : (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 3 3 10.7l7.8 2.5L13.3 21Z" />
              </svg>
            )}
            <span>{geoLoading ? t.nav.locatingShort : t.nav.locateMe}</span>
          </button>
        )}

        <div className="modal-results">
          {trimmedQuery.length >= 2 ? (
            isSearchPending ? (
              <div className="modal-empty">{t.search.searching}</div>
            ) : searchError ? (
              <div className="search-error-state" role="alert">
                <p className="search-error-text">{searchError}</p>
                <button
                  type="button"
                  className="chip-btn search-retry-btn"
                  onClick={() => {
                    setRetrySeq((n) => n + 1);
                    inputRef.current?.focus();
                  }}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>{t.common.retry}</span>
                </button>
              </div>
            ) : matchedResults.length === 0 ? (
              <div className="modal-empty">{t.search.empty}</div>
            ) : (
              itemsToRender.map((city) => {
                const fav = isFav(city);
                const tempLabel = getCityCachedTempLabel(city);
                const subtitle = getCitySubtitle(city);
                return (
                  <div key={city.id} className="modal-city-row">
                    <button
                      type="button"
                      className={`modal-city-select ${isSameCity(city, activeCity) ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectCity(city);
                        onClose();
                      }}
                    >
                      <span className="modal-city-info">
                        <span className="modal-city-name">{city.name}</span>
                        {subtitle && <small className="modal-city-sub">{subtitle}</small>}
                      </span>
                      {tempLabel && <b className="modal-city-temp tabular">{tempLabel}</b>}
                    </button>
                    <button
                      type="button"
                      className={`modal-star-btn ${fav ? 'is-fav' : ''}`}
                      onClick={() => onToggleFavorite(city)}
                      aria-label={
                        fav
                          ? fmt(t.search.removeCityFavoriteAria, { city: city.name })
                          : fmt(t.search.addCityFavoriteAria, { city: city.name })
                      }
                      title={
                        fav
                          ? t.search.removeFavoriteTitle
                          : t.search.addFavoriteTitle
                      }
                    >
                      <Star size={18} fill={fav ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                );
              })
            )
          ) : (
            <>
              <div className="modal-section-label">{t.search.favoritesLabel}</div>
              {itemsToRender.length === 0 ? (
                <div className="modal-empty">{t.search.emptyFavorites}</div>
              ) : (
                itemsToRender.map((city) => {
                  const tempLabel = getCityCachedTempLabel(city);
                  const subtitle = getCitySubtitle(city);
                  return (
                    <div key={city.id} className="modal-city-row">
                      <button
                        type="button"
                        className={`modal-city-select ${isSameCity(city, activeCity) ? 'is-active' : ''}`}
                        onClick={() => {
                          onSelectCity(city);
                          onClose();
                        }}
                      >
                        <span className="modal-city-info">
                          <span className="modal-city-name">{city.name}</span>
                          {subtitle && <small className="modal-city-sub">{subtitle}</small>}
                        </span>
                        {tempLabel && <b className="modal-city-temp tabular">{tempLabel}</b>}
                      </button>
                      <button
                        type="button"
                        className="modal-star-btn is-fav"
                        onClick={() => onToggleFavorite(city)}
                        aria-label={fmt(t.search.removeCityFavoriteAria, { city: city.name })}
                        title={t.search.removeFavoriteTitle}
                      >
                        <Star size={18} fill="currentColor" />
                      </button>
                    </div>
                  );
                })
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
