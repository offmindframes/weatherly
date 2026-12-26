import { AppSettings, City, MiniMapPosition, ModuleToggles } from '../types/weather';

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
  tabThirtyDay: true,
  tabUv: true,

  homeMiniMap: true,
  homeHourly: true,
  homeWellness: true,
  homeTenDayChart: true,
  homeDayCards: true,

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

  mapLayerPrecipitation: true,
  mapLayerTemperature: true,
  mapLayerWind: true,
  mapLayerPressure: true,
  mapLayerSnowDepth: true,
  mapLayerAirQuality: true,

  mapZoomButtons: true,
  mapLeftHand: false,

  hideUvOnHomeWhenLow: false,
  enableGeolocation: true,
  weatherAnimations: true,
};

export function getSystemDefaultTheme(): 'dark' | 'light' {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  tempUnit: 'c',
  windUnit: 'ms',
  pressureUnit: 'mmhg',
  miniMapPosition: 'below-hourly',
  toggles: DEFAULT_TOGGLES,
};

export function createDefaultSettings(): AppSettings {
  return {
    ...DEFAULT_SETTINGS,
    theme: getSystemDefaultTheme(),
    toggles: { ...DEFAULT_TOGGLES },
  };
}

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

export const ONBOARDING_CITIES: City[] = [
  DEFAULT_CITIES[1], // Москва
  DEFAULT_CITIES[0], // Санкт-Петербург
  DEFAULT_CITIES[2], // Казань
  {
    id: 'om-1496747',
    name: 'Новосибирск',
    region: 'Новосибирская область',
    country: 'Россия',
    latitude: 55.0415,
    longitude: 82.9346,
    timezone: 'Asia/Novosibirsk',
  },
  {
    id: 'om-1486209',
    name: 'Екатеринбург',
    region: 'Свердловская область',
    country: 'Россия',
    latitude: 56.8519,
    longitude: 60.6122,
    timezone: 'Asia/Yekaterinburg',
  },
  {
    id: 'om-491422',
    name: 'Сочи',
    region: 'Краснодарский край',
    country: 'Россия',
    latitude: 43.5992,
    longitude: 39.7257,
    timezone: 'Europe/Moscow',
  },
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
    if (!raw) return createDefaultSettings();
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return createDefaultSettings();
    const rawToggles = isPlainObject(parsed.toggles) ? parsed.toggles : {};
    const toggles: ModuleToggles = { ...DEFAULT_TOGGLES };
    for (const key of Object.keys(DEFAULT_TOGGLES) as Array<keyof ModuleToggles>) {
      if (typeof rawToggles[key] === 'boolean') {
        toggles[key] = rawToggles[key];
      }
    }
    if (typeof rawToggles.homeDayCards !== 'boolean' && typeof rawToggles.homeTodayCard === 'boolean') {
      toggles.homeDayCards = rawToggles.homeTodayCard;
    }
    const miniMapPosition: MiniMapPosition =
      parsed.miniMapPosition === 'below-hero' || parsed.miniMapPosition === 'auto'
        ? parsed.miniMapPosition
        : 'below-hourly';
    const theme =
      parsed.theme === 'light' || parsed.theme === 'dark'
        ? parsed.theme
        : getSystemDefaultTheme();
    return {
      theme,
      tempUnit: parsed.tempUnit === 'f' ? 'f' : 'c',
      windUnit: parsed.windUnit === 'kmh' ? 'kmh' : 'ms',
      pressureUnit: parsed.pressureUnit === 'hpa' ? 'hpa' : 'mmhg',
      miniMapPosition,
      toggles,
    };
  } catch {
    return createDefaultSettings();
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

export function hasSavedFavorites(): boolean {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.some((item) => isValidCity(item));
  } catch {
    return false;
  }
}

export function loadSavedActiveCity(favorites: City[]): City | null {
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
  return null;
}

export function saveActiveCity(city: City): boolean {
  return safeSetLocalStorageItem(ACTIVE_CITY_KEY, JSON.stringify(city));
}
