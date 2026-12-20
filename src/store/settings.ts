import { AppSettings, City, ModuleToggles } from '../types/weather';

const SETTINGS_KEY = 'weatherly.settings.v1';
const FAVORITES_KEY = 'weatherly.favorites.v1';
const ACTIVE_CITY_KEY = 'weatherly.activeCity.v1';
const CACHE_KEY_PREFIX = 'weatherly.cache.';

const LEGACY_CITY_IDS: Record<string, string> = {
  'spb-498817': 'om-498817',
  'msk-524901': 'om-524901',
  'kzn-551487': 'om-551487',
};

export const DEFAULT_TOGGLES: ModuleToggles = {
  tabMap: true,
  tabTenDay: true,
  tabThirtyDay: true,
  tabUv: true,

  homeMiniMap: true,
  homeHourly: true,
  homeWellness: true,
  homeTenDayChart: true,
  homeTodayCard: true,

  showDescription: true,
  showFeelsLike: true,
  showWind: true,
  showWindGusts: true,
  showHumidity: true,
  showPressure: true,
  showPrecipitation: true,
  showDaylight: true,
  showWaterTemp: false,
  showMoonPhase: false,
  showUvIndex: true,
  showAirQuality: true,

  hideUvOnHomeWhenLow: false,
  enableGeolocation: false,
};

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  tempUnit: 'c',
  windUnit: 'ms',
  pressureUnit: 'mmhg',
  toggles: DEFAULT_TOGGLES,
};

export const DEFAULT_CITIES: City[] = [
  {
    id: 'om-498817',
    name: 'Санкт-Петербург',
    region: 'Санкт-Петербург',
    country: 'Россия',
    latitude: 59.9386,
    longitude: 30.3141,
    timezone: 'Europe/Moscow',
  },
  {
    id: 'om-524901',
    name: 'Москва',
    region: 'Москва',
    country: 'Россия',
    latitude: 55.7522,
    longitude: 37.6156,
    timezone: 'Europe/Moscow',
  },
  {
    id: 'om-551487',
    name: 'Казань',
    region: 'Республика Татарстан',
    country: 'Россия',
    latitude: 55.7887,
    longitude: 49.1221,
    timezone: 'Europe/Moscow',
  },
];

export const MAP_REFERENCE_CITIES: City[] = [
  ...DEFAULT_CITIES,
  { id: 'ref-nsk', name: 'Новосибирск', latitude: 55.0415, longitude: 82.9346 },
  { id: 'ref-ekb', name: 'Екатеринбург', latitude: 56.8519, longitude: 60.6122 },
  { id: 'ref-nng', name: 'Нижний Новгород', latitude: 56.3287, longitude: 44.002 },
  { id: 'ref-sam', name: 'Самара', latitude: 53.2001, longitude: 50.15 },
  { id: 'ref-rnd', name: 'Ростов-на-Дону', latitude: 47.2313, longitude: 39.7233 },
  { id: 'ref-krd', name: 'Краснодар', latitude: 45.0448, longitude: 38.976 },
  { id: 'ref-sch', name: 'Сочи', latitude: 43.5992, longitude: 39.7257 },
  { id: 'ref-vlg', name: 'Волгоград', latitude: 48.7194, longitude: 44.5018 },
  { id: 'ref-vrn', name: 'Воронеж', latitude: 51.672, longitude: 39.1843 },
  { id: 'ref-kgd', name: 'Калининград', latitude: 54.7065, longitude: 20.511 },
  { id: 'ref-mmk', name: 'Мурманск', latitude: 68.9792, longitude: 33.0925 },
  { id: 'ref-arh', name: 'Архангельск', latitude: 64.5401, longitude: 40.5433 },
  { id: 'ref-prm', name: 'Пермь', latitude: 58.0105, longitude: 56.2502 },
  { id: 'ref-ufa', name: 'Уфа', latitude: 54.7431, longitude: 55.9678 },
  { id: 'ref-krs', name: 'Красноярск', latitude: 56.0184, longitude: 92.8672 },
  { id: 'ref-irk', name: 'Иркутск', latitude: 52.2978, longitude: 104.2964 },
  { id: 'ref-vvo', name: 'Владивосток', latitude: 43.1056, longitude: 131.8735 },
  { id: 'ref-hlk', name: 'Хельсинки', latitude: 60.1695, longitude: 24.9354 },
  { id: 'ref-mns', name: 'Минск', latitude: 53.9, longitude: 27.5667 },
  { id: 'ref-tll', name: 'Таллин', latitude: 59.437, longitude: 24.7535 },
  { id: 'ref-ptz', name: 'Петрозаводск', latitude: 61.7849, longitude: 34.3469 },
  { id: 'ref-psk', name: 'Псков', latitude: 57.8136, longitude: 28.3496 },
  { id: 'ref-vng', name: 'Великий Новгород', latitude: 58.5213, longitude: 31.271 },
  { id: 'ref-yar', name: 'Ярославль', latitude: 57.6299, longitude: 39.8737 },
  { id: 'ref-tve', name: 'Тверь', latitude: 56.8587, longitude: 35.9176 },
];

export function isSameCity(a: City, b: City): boolean {
  const idA = LEGACY_CITY_IDS[a.id] ?? a.id;
  const idB = LEGACY_CITY_IDS[b.id] ?? b.id;
  return (
    idA === idB ||
    (Math.abs(a.latitude - b.latitude) < 0.02 && Math.abs(a.longitude - b.longitude) < 0.02)
  );
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function isValidCity(v: unknown): v is City {
  if (!isPlainObject(v)) return false;
  if (typeof v.id !== 'string' || v.id.trim().length === 0) return false;
  if (typeof v.name !== 'string' || v.name.trim().length === 0) return false;
  if (typeof v.latitude !== 'number' || !Number.isFinite(v.latitude) || v.latitude < -90 || v.latitude > 90) {
    return false;
  }
  if (
    typeof v.longitude !== 'number' ||
    !Number.isFinite(v.longitude) ||
    v.longitude < -180 ||
    v.longitude > 180
  ) {
    return false;
  }
  if (v.region !== undefined && typeof v.region !== 'string') return false;
  if (v.country !== undefined && typeof v.country !== 'string') return false;
  if (v.timezone !== undefined && typeof v.timezone !== 'string') return false;
  return true;
}

function normalizeCity(city: City): City {
  const mappedId = LEGACY_CITY_IDS[city.id] ?? city.id;
  return {
    id: mappedId,
    name: city.name.trim(),
    ...(city.region ? { region: city.region } : {}),
    ...(city.country ? { country: city.country } : {}),
    latitude: city.latitude,
    longitude: city.longitude,
    ...(city.timezone ? { timezone: city.timezone } : {}),
  };
}

function evictWeatherCacheEntries(removeAll: boolean): number {
  let removed = 0;
  try {
    const now = Date.now();
    const candidates: Array<{ key: string; expiresAt: number }> = [];
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(CACHE_KEY_PREFIX)) continue;
      if (removeAll) {
        localStorage.removeItem(k);
        removed++;
        continue;
      }
      try {
        const parsed = JSON.parse(localStorage.getItem(k) ?? '') as { expiresAt?: unknown };
        const exp = typeof parsed?.expiresAt === 'number' ? parsed.expiresAt : 0;
        if (!Number.isFinite(exp) || exp <= now) {
          localStorage.removeItem(k);
          removed++;
        } else {
          candidates.push({ key: k, expiresAt: exp });
        }
      } catch {
        localStorage.removeItem(k);
        removed++;
      }
    }
    if (!removeAll && removed === 0 && candidates.length > 0) {
      candidates.sort((a, b) => a.expiresAt - b.expiresAt);
      const drop = Math.max(1, Math.ceil(candidates.length / 2));
      for (let i = 0; i < drop; i++) {
        localStorage.removeItem(candidates[i].key);
        removed++;
      }
    }
  } catch {
    // ignore storage access errors
  }
  return removed;
}

function safeSetLocalStorageItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    // First clear expired or oldest weather cache entries and retry
    if (evictWeatherCacheEntries(false) > 0) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch {
        // fall through to clearing all cache entries
      }
    }
    if (evictWeatherCacheEntries(true) > 0) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return DEFAULT_SETTINGS;
    const rawToggles = isPlainObject(parsed.toggles) ? parsed.toggles : {};
    const toggles: ModuleToggles = { ...DEFAULT_TOGGLES };
    for (const key of Object.keys(DEFAULT_TOGGLES) as Array<keyof ModuleToggles>) {
      if (typeof rawToggles[key] === 'boolean') {
        toggles[key] = rawToggles[key];
      }
    }
    return {
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      tempUnit: parsed.tempUnit === 'f' ? 'f' : 'c',
      windUnit: parsed.windUnit === 'kmh' ? 'kmh' : 'ms',
      pressureUnit: parsed.pressureUnit === 'hpa' ? 'hpa' : 'mmhg',
      toggles,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AppSettings): boolean {
  return safeSetLocalStorageItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadFavorites(): City[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return DEFAULT_CITIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_CITIES;
    const valid: City[] = [];
    for (const item of parsed) {
      if (!isValidCity(item)) continue;
      const normalized = normalizeCity(item);
      if (!valid.some((existing) => isSameCity(existing, normalized))) {
        valid.push(normalized);
      }
    }
    return valid.length > 0 ? valid : DEFAULT_CITIES;
  } catch {
    return DEFAULT_CITIES;
  }
}

export function saveFavorites(favorites: City[]): boolean {
  return safeSetLocalStorageItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function loadActiveCity(favorites: City[]): City {
  try {
    const raw = localStorage.getItem(ACTIVE_CITY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidCity(parsed)) {
        const normalized = normalizeCity(parsed);
        const matchFav = favorites.find((f) => isSameCity(f, normalized));
        return matchFav ?? normalized;
      }
    }
  } catch {
    // ignore
  }
  return favorites[0] ?? DEFAULT_CITIES[0];
}

export function saveActiveCity(city: City): boolean {
  return safeSetLocalStorageItem(ACTIVE_CITY_KEY, JSON.stringify(city));
}
