import React, { RefObject, useEffect, useRef, useState } from 'react';
import { Loader2, RefreshCw, Star, X } from 'lucide-react';
import { getCachedForecastTemp, searchCities } from '../services/openMeteo';
import { isSameCity } from '../store/settings';
import { City, TempUnit } from '../types/weather';
import { formatRequestErrorRu } from '../utils/errors';
import { formatTemp } from '../utils/format';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface CitySearchModalProps {
  open: boolean;
  activeCity: City;
  activeCityTempC: number | null;
  favorites: City[];
  tempUnit: TempUnit;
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
  const dialogRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastRetrySeqRef = useRef(0);

  useModalFocusTrap(open, dialogRef, {
    initialFocusRef: inputRef,
    returnFocusRef,
    onEscape: onClose,
  });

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
  }, [open, query, retrySeq]);

  if (!open) return null;

  const isFav = (city: City) => favorites.some((f) => isSameCity(f, city));

  const getCityCachedTempLabel = (city: City): string | null => {
    if (isSameCity(city, activeCity) && activeCityTempC != null) {
      return formatTemp(activeCityTempC, tempUnit);
    }
    const cached = getCachedForecastTemp(city.latitude, city.longitude);
    return cached != null ? formatTemp(cached, tempUnit) : null;
  };

  const trimmedQuery = query.trim();
  const isSearchPending =
    trimmedQuery.length >= 2 && (loading || searchResult.query !== trimmedQuery);
  const matchedResults = searchResult.query === trimmedQuery ? searchResult.items : [];
  const searchError = searchResult.query === trimmedQuery ? searchResult.error : null;
  const itemsToRender = trimmedQuery.length >= 2 ? matchedResults : favorites;

  return (
    <div
      className="modal-shade"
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
          <h2 id="city-search-modal-title">Города</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Закрыть"
            title="Закрыть"
          >
            <X size={19} />
          </button>
        </div>

        <div className="modal-search-box">
          <input
            ref={inputRef}
            type="search"
            className="modal-search-input"
            placeholder="Найти город"
            aria-label="Найти город"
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
              aria-label="Очистить поиск"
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
            <span>{geoLoading ? 'Определяю…' : 'Найти меня'}</span>
          </button>
        )}

        <div className="modal-results">
          {trimmedQuery.length >= 2 ? (
            isSearchPending ? (
              <div className="modal-empty">Ищу города…</div>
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
                  <span>Повторить</span>
                </button>
              </div>
            ) : matchedResults.length === 0 ? (
              <div className="modal-empty">Ничего не найдено</div>
            ) : (
              itemsToRender.map((city) => {
                const fav = isFav(city);
                const tempLabel = getCityCachedTempLabel(city);
                const subtitle = city.region || city.country;
                const isLastFav = fav && favorites.length <= 1;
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
                        isLastFav
                          ? 'Последний избранный город'
                          : fav
                            ? `Убрать ${city.name} из избранного`
                            : `Добавить ${city.name} в избранное`
                      }
                      title={
                        isLastFav
                          ? 'Нельзя убрать последний избранный город'
                          : fav
                            ? 'Убрать из избранного'
                            : 'В избранное'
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
              <div className="modal-section-label">Избранное</div>
              {itemsToRender.map((city) => {
                const tempLabel = getCityCachedTempLabel(city);
                const subtitle = city.region || city.country;
                const isLastFav = favorites.length <= 1;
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
                      aria-label={
                        isLastFav
                          ? 'Последний избранный город'
                          : `Убрать ${city.name} из избранного`
                      }
                      title={
                        isLastFav
                          ? 'Нельзя убрать последний избранный город'
                          : 'Убрать из избранного'
                      }
                    >
                      <Star size={18} fill="currentColor" />
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </section>
    </div>
  );
};
