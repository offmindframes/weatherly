import React, { useEffect, useRef, useState } from 'react';
import { LocateFixed, MapPin, Search, Star, X } from 'lucide-react';
import { searchCities } from '../services/openMeteo';
import { isSameCity } from '../store/settings';
import { City } from '../types/weather';

interface CitySearchProps {
  activeCity: City;
  favorites: City[];
  enableGeolocation: boolean;
  onSelectCity: (city: City) => void;
  onToggleFavorite: (city: City) => void;
}

export const CitySearch: React.FC<CitySearchProps> = ({
  activeCity,
  favorites,
  enableGeolocation,
  onSelectCity,
  onToggleFavorite,
}) => {
  const [query, setQuery] = useState('');
  const [searchResult, setSearchResult] = useState<{ query: string; items: City[] }>({
    query: '',
    items: [],
  });
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const geoReqIdRef = useRef(0);

  // Close dropdown on click outside
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Invalidate any in-flight geolocation request when feature disabled, city changes, or unmount (M6)
  useEffect(() => {
    geoReqIdRef.current += 1;
    setGeoLoading(false);
    if (!enableGeolocation) {
      setGeoError(null);
    }
  }, [enableGeolocation, activeCity.id, activeCity.latitude, activeCity.longitude]);

  useEffect(() => {
    return () => {
      geoReqIdRef.current += 1;
    };
  }, []);

  // Debounced city search with immediate pending state and strict query/abort gating (M18)
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSearchResult({ query: '', items: [] });
      setLoading(false);
      return;
    }
    setLoading(true);
    setSearchResult({ query: '', items: [] });

    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const list = await searchCities(trimmed, ctrl.signal);
        if (!ctrl.signal.aborted) {
          setSearchResult({ query: trimmed, items: list });
        }
      } catch {
        if (!ctrl.signal.aborted) {
          setSearchResult({ query: trimmed, items: [] });
        }
      } finally {
        if (!ctrl.signal.aborted) {
          setLoading(false);
        }
      }
    }, 260);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query]);

  const isFav = (city: City) => favorites.some((f) => isSameCity(f, city));

  const handleGeolocate = () => {
    if (!enableGeolocation) return;
    if (!navigator.geolocation) {
      setGeoError('Геолокация недоступна');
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
        setGeoError('Нет доступа к координатам');
      },
      { timeout: 8000 }
    );
  };

  const trimmedQuery = query.trim();
  const isSearchPending = trimmedQuery.length >= 2 && (loading || searchResult.query !== trimmedQuery);
  const matchedResults = searchResult.query === trimmedQuery ? searchResult.items : [];

  return (
    <div className="city-header-bar">
      <div
        className="city-search-wrap"
        ref={boxRef}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
        onBlur={(e) => {
          const next = e.relatedTarget as Node | null;
          if (!boxRef.current?.contains(next)) {
            setOpen(false);
          }
        }}
      >
        <Search size={16} className="city-search-icon" />
        <input
          type="text"
          className="city-search-input"
          placeholder="Найти город…"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
        {query && (
          <button
            type="button"
            className="city-search-clear"
            onClick={() => {
              setQuery('');
              setSearchResult({ query: '', items: [] });
              setLoading(false);
            }}
            aria-label="Очистить поиск"
          >
            <X size={14} />
          </button>
        )}

        {open && (
          <div className="city-dropdown" onMouseDown={(e) => e.preventDefault()}>
            {trimmedQuery.length >= 2 ? (
              isSearchPending ? (
                <div className="city-dropdown-empty">Ищу…</div>
              ) : matchedResults.length === 0 ? (
                <div className="city-dropdown-empty">Ничего не найдено</div>
              ) : (
                matchedResults.map((city) => {
                  const fav = isFav(city);
                  return (
                    <div key={city.id} className="city-dropdown-row">
                      <button
                        type="button"
                        className="city-dropdown-item"
                        onClick={() => {
                          onSelectCity(city);
                          setOpen(false);
                          setQuery('');
                        }}
                      >
                        <MapPin size={14} />
                        <div>
                          <div className="city-dropdown-name">{city.name}</div>
                          {(city.region || city.country) && (
                            <div className="city-dropdown-sub">
                              {city.region || city.country}
                            </div>
                          )}
                        </div>
                      </button>
                      <button
                        type="button"
                        className={`fav-btn ${fav ? 'is-fav' : ''}`}
                        onClick={() => onToggleFavorite(city)}
                        title={fav ? 'Убрать из избранного' : 'В избранное'}
                      >
                        <Star size={14} fill={fav ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  );
                })
              )
            ) : (
              <>
                <div className="city-dropdown-section">Избранные города</div>
                {favorites.map((city) => (
                  <div key={city.id} className="city-dropdown-row">
                    <button
                      type="button"
                      className={`city-dropdown-item ${isSameCity(city, activeCity) ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectCity(city);
                        setOpen(false);
                      }}
                    >
                      <MapPin size={14} />
                      <div>
                        <div className="city-dropdown-name">{city.name}</div>
                        {city.region && <div className="city-dropdown-sub">{city.region}</div>}
                      </div>
                    </button>
                    {favorites.length > 1 && (
                      <button
                        type="button"
                        className="fav-btn is-fav"
                        onClick={() => onToggleFavorite(city)}
                        title="Убрать из избранного"
                      >
                        <Star size={14} fill="currentColor" />
                      </button>
                    )}
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      <div className="city-fav-chips">
        {favorites.slice(0, 5).map((city) => (
          <button
            key={city.id}
            type="button"
            className={`chip-btn ${isSameCity(city, activeCity) ? 'is-active' : ''}`}
            onClick={() => onSelectCity(city)}
          >
            {city.name}
          </button>
        ))}

        {enableGeolocation && (
          <button
            type="button"
            className="chip-btn"
            onClick={handleGeolocate}
            disabled={geoLoading}
            title="Определить местоположение"
          >
            <LocateFixed size={14} />
            <span>{geoLoading ? 'Ищу…' : 'Найти меня'}</span>
          </button>
        )}
        {geoError && <span className="inline-error">{geoError}</span>}
      </div>
    </div>
  );
};
