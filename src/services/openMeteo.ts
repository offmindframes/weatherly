import { getActiveLanguage, LANGUAGE_META_MAP } from '../i18n';
import {
  AirQualityData,
  ArchiveAverageDay,
  City,
  ForecastData,
  LanguageCode,
  MarineData,
} from '../types/weather';
import { toIsoDate } from '../utils/format';

const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const GEOCODING_GET_BASE = 'https://geocoding-api.open-meteo.com/v1/get';
const NOMINATIM_SEARCH_BASE = 'https://nominatim.openstreetmap.org/search';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const MARINE_BASE = 'https://marine-api.open-meteo.com/v1/marine';
const ARCHIVE_BASE = 'https://archive-api.open-meteo.com/v1/archive';

export const CACHE_TTL = {
  forecast: 10 * 60 * 1000, // 10 min
  favTemps: 30 * 60 * 1000, // 30 min
  airQuality: 30 * 60 * 1000, // 30 min
  marine: 60 * 60 * 1000, // 1 h
  archive: 7 * 24 * 60 * 60 * 1000, // 7 days
};

const CACHE_PREFIX = 'weatherly.cache.';
const MAX_MEM_CACHE_ENTRIES = 32;
const MAX_LS_CACHE_ENTRIES = 16;

const memCache = new Map<string, { expiresAt: number; data: unknown }>();
const inFlightArchive = new Map<
  string,
  { controller: AbortController; waiters: number; promise: Promise<Record<string, ArchiveMonthDayAgg>> }
>();

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function finiteOrNull(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

function isAbortError(err: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) return true;
  return err instanceof DOMException && err.name === 'AbortError';
}

export function getCurrentDateInTimezone(
  timezone: string,
  utcOffsetSeconds?: number,
  nowMs = Date.now()
): string | null {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date(nowMs));
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // fallback below
  }
  if (typeof utcOffsetSeconds === 'number' && Number.isFinite(utcOffsetSeconds)) {
    const shifted = new Date(nowMs + utcOffsetSeconds * 1000);
    const y = shifted.getUTCFullYear();
    const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
    const d = String(shifted.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
  return null;
}

export function getCurrentHourPrefixInTimezone(
  timezone: string,
  utcOffsetSeconds?: number,
  nowMs = Date.now()
): string | null {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date(nowMs));
    const y = parts.find((p) => p.type === 'year')?.value;
    const m = parts.find((p) => p.type === 'month')?.value;
    const d = parts.find((p) => p.type === 'day')?.value;
    const h = parts.find((p) => p.type === 'hour')?.value;
    if (y && m && d && h) return `${y}-${m}-${d}T${h}`;
  } catch {
    // fallback below
  }
  if (typeof utcOffsetSeconds === 'number' && Number.isFinite(utcOffsetSeconds)) {
    const shifted = new Date(nowMs + utcOffsetSeconds * 1000);
    const y = shifted.getUTCFullYear();
    const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
    const d = String(shifted.getUTCDate()).padStart(2, '0');
    const h = String(shifted.getUTCHours()).padStart(2, '0');
    return `${y}-${m}-${d}T${h}`;
  }
  return null;
}

function pruneMemCache(now: number): void {
  for (const [k, entry] of memCache.entries()) {
    if (!Number.isFinite(entry.expiresAt) || entry.expiresAt <= now) {
      memCache.delete(k);
    }
  }
  while (memCache.size > MAX_MEM_CACHE_ENTRIES) {
    const oldestKey = memCache.keys().next().value;
    if (!oldestKey) break;
    memCache.delete(oldestKey);
  }
}

function pruneLocalStorageCache(now: number, maxEntries = MAX_LS_CACHE_ENTRIES): number {
  let removed = 0;
  try {
    const active: Array<{ key: string; expiresAt: number }> = [];
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(CACHE_PREFIX)) continue;
      try {
        const parsed = JSON.parse(localStorage.getItem(k) ?? '') as { expiresAt?: unknown };
        const exp = typeof parsed?.expiresAt === 'number' ? parsed.expiresAt : 0;
        if (!Number.isFinite(exp) || exp <= now) {
          localStorage.removeItem(k);
          removed++;
        } else {
          active.push({ key: k, expiresAt: exp });
        }
      } catch {
        localStorage.removeItem(k);
        removed++;
      }
    }
    if (active.length > maxEntries) {
      active.sort((a, b) => a.expiresAt - b.expiresAt);
      const excess = active.length - maxEntries;
      for (let i = 0; i < excess; i++) {
        localStorage.removeItem(active[i].key);
        removed++;
      }
    }
  } catch {
    // ignore storage errors
  }
  return removed;
}

function peekCachedFetchedAt(key: string): number | null {
  const mem = memCache.get(key);
  if (mem && isPlainObject(mem.data) && typeof mem.data.fetchedAt === 'number' && Number.isFinite(mem.data.fetchedAt)) {
    return mem.data.fetchedAt;
  }
  const lsKey = `${CACHE_PREFIX}${key}`;
  try {
    const raw = localStorage.getItem(lsKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { data?: unknown };
    if (
      isPlainObject(parsed) &&
      isPlainObject(parsed.data) &&
      typeof parsed.data.fetchedAt === 'number' &&
      Number.isFinite(parsed.data.fetchedAt) &&
      parsed.data.fetchedAt > 0
    ) {
      return parsed.data.fetchedAt;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function readCache<T>(key: string, isValid: (value: unknown) => value is T): T | null {
  const now = Date.now();
  const mem = memCache.get(key);
  if (mem) {
    if (mem.expiresAt > now && isValid(mem.data)) {
      return mem.data;
    }
    memCache.delete(key);
  }
  const lsKey = `${CACHE_PREFIX}${key}`;
  try {
    const raw = localStorage.getItem(lsKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { expiresAt?: unknown; data?: unknown };
    if (
      isPlainObject(parsed) &&
      typeof parsed.expiresAt === 'number' &&
      Number.isFinite(parsed.expiresAt) &&
      parsed.expiresAt > now &&
      isValid(parsed.data)
    ) {
      memCache.set(key, { expiresAt: parsed.expiresAt, data: parsed.data });
      return parsed.data;
    }
    localStorage.removeItem(lsKey);
  } catch {
    try {
      localStorage.removeItem(lsKey);
    } catch {
      // ignore
    }
  }
  return null;
}

function writeCache<T>(key: string, data: T, ttlMs: number): void {
  const now = Date.now();
  const entry = { expiresAt: now + ttlMs, data };
  pruneMemCache(now);
  memCache.delete(key);
  memCache.set(key, entry);
  if (memCache.size > MAX_MEM_CACHE_ENTRIES) {
    pruneMemCache(now);
  }

  const lsKey = `${CACHE_PREFIX}${key}`;
  const serialized = JSON.stringify(entry);
  pruneLocalStorageCache(now, MAX_LS_CACHE_ENTRIES - 1);
  try {
    localStorage.setItem(lsKey, serialized);
  } catch {
    // Evict half of cache entries and retry once
    pruneLocalStorageCache(now, Math.floor(MAX_LS_CACHE_ENTRIES / 2));
    try {
      localStorage.setItem(lsKey, serialized);
    } catch {
      // Evict all older cache entries and retry once more
      pruneLocalStorageCache(now, 0);
      try {
        localStorage.setItem(lsKey, serialized);
      } catch {
        // ignore quota errors
      }
    }
  }
}

export function coordKey(lat: number, lon: number): string {
  return `${lat.toFixed(4)}_${lon.toFixed(4)}`;
}

interface FavTempEntry {
  temp: number;
  expiresAt: number;
}

const FAV_TEMPS_CACHE_KEY = 'favtemps.v1';

function isValidFavTempsMap(value: unknown): value is Record<string, FavTempEntry> {
  if (!isPlainObject(value)) return false;
  for (const v of Object.values(value)) {
    if (
      !isPlainObject(v) ||
      typeof v.temp !== 'number' ||
      !Number.isFinite(v.temp) ||
      typeof v.expiresAt !== 'number' ||
      !Number.isFinite(v.expiresAt)
    ) {
      return false;
    }
  }
  return true;
}

function readFavTempsMap(): Record<string, FavTempEntry> {
  const cached = readCache<Record<string, FavTempEntry>>(FAV_TEMPS_CACHE_KEY, isValidFavTempsMap);
  if (!cached) return {};
  const now = Date.now();
  const fresh: Record<string, FavTempEntry> = {};
  for (const [k, entry] of Object.entries(cached)) {
    if (entry.expiresAt > now) fresh[k] = entry;
  }
  return fresh;
}

/**
 * Reads a fresh cached current temperature for a city without issuing any network requests.
 * Checks full forecast cache first, then lightweight favorite-temperatures batch cache.
 */
export function getCachedForecastTemp(lat: number, lon: number): number | null {
  const cKey = coordKey(lat, lon);
  const candidateKeys = [`fc3.${cKey}.p6.u1`, `fc3.${cKey}.p6.u0`];
  for (const key of candidateKeys) {
    const cached = readCache<ForecastData>(key, isValidForecastData);
    if (!cached) continue;
    const localDateNow = getCurrentDateInTimezone(cached.timezone, cached.utcOffsetSeconds);
    const cachedDate = cached.current.time.slice(0, 10);
    if (localDateNow && localDateNow !== cachedDate) continue;
    if (cached.current.temperature != null && Number.isFinite(cached.current.temperature)) {
      return cached.current.temperature;
    }
  }
  const favEntry = readFavTempsMap()[cKey];
  if (favEntry && favEntry.expiresAt > Date.now() && Number.isFinite(favEntry.temp)) {
    return favEntry.temp;
  }
  return null;
}

/**
 * Fetches current temperatures for all favorite cities lacking a fresh cached temperature
 * in a single lightweight batch Open-Meteo request (cached for 30 minutes).
 */
export async function fetchFavoriteTempsBatch(
  cities: City[],
  signal?: AbortSignal
): Promise<Record<string, number>> {
  const missing: Array<{ key: string; lat: number; lon: number }> = [];
  const seen = new Set<string>();

  for (const city of cities) {
    const key = coordKey(city.latitude, city.longitude);
    if (seen.has(key)) continue;
    seen.add(key);
    if (getCachedForecastTemp(city.latitude, city.longitude) == null) {
      missing.push({ key, lat: city.latitude, lon: city.longitude });
    }
  }

  if (missing.length === 0) return {};

  const params = new URLSearchParams({
    latitude: missing.map((m) => m.lat.toFixed(4)).join(','),
    longitude: missing.map((m) => m.lon.toFixed(4)).join(','),
    current: 'temperature_2m',
    timezone: 'auto',
  });

  const { data: raw, fromSwCache } = await fetchJsonWithMeta<unknown>(
    `${FORECAST_BASE}?${params.toString()}`,
    { signal }
  );
  const list = Array.isArray(raw) ? raw : [raw];

  const now = Date.now();
  const expiresAt = now + CACHE_TTL.favTemps;
  const merged = readFavTempsMap();
  const loaded: Record<string, number> = {};

  for (let i = 0; i < missing.length; i++) {
    const item = list[i];
    if (!isPlainObject(item) || !isPlainObject(item.current)) continue;
    const temp = finiteOrNull(item.current.temperature_2m);
    if (temp == null) continue;
    const key = missing[i].key;
    merged[key] = { temp, expiresAt };
    loaded[key] = temp;
  }

  if (!fromSwCache && Object.keys(loaded).length > 0) {
    writeCache(FAV_TEMPS_CACHE_KEY, merged, CACHE_TTL.favTemps);
  }
  return loaded;
}

interface FetchJsonResult<T> {
  data: T;
  fromSwCache: boolean;
  cachedAt: number | null;
}

async function fetchJsonWithMeta<T>(
  url: string,
  options: { signal?: AbortSignal; force?: boolean } = {}
): Promise<FetchJsonResult<T>> {
  const res = await fetch(url, {
    signal: options.signal,
    cache: options.force ? 'no-store' : 'default',
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  const fromSwCache = res.headers.get('X-Weatherly-From-Cache') === '1';
  const cachedAtHeader = res.headers.get('X-Weatherly-Cached-At');
  const parsedCachedAt = cachedAtHeader != null ? Number(cachedAtHeader) : NaN;
  const cachedAt = Number.isFinite(parsedCachedAt) && parsedCachedAt > 0 ? parsedCachedAt : null;
  const data = (await res.json()) as T;
  return { data, fromSwCache, cachedAt };
}

async function fetchJson<T>(
  url: string,
  options: { signal?: AbortSignal; force?: boolean } = {}
): Promise<T> {
  const result = await fetchJsonWithMeta<T>(url, options);
  return result.data;
}

function isValidForecastData(v: unknown): v is ForecastData {
  if (!isPlainObject(v)) return false;
  if (typeof v.timezone !== 'string' || v.timezone.length === 0) return false;
  if (typeof v.fetchedAt !== 'number' || !Number.isFinite(v.fetchedAt)) return false;
  if (!isPlainObject(v.current) || typeof v.current.time !== 'string' || v.current.time.length < 13) {
    return false;
  }
  if (!Array.isArray(v.hourly) || !Array.isArray(v.daily)) return false;
  for (const h of v.hourly) {
    if (!isPlainObject(h) || typeof h.time !== 'string') return false;
  }
  for (const d of v.daily) {
    if (
      !isPlainObject(d) ||
      typeof d.date !== 'string' ||
      typeof d.tempMax !== 'number' ||
      !Number.isFinite(d.tempMax) ||
      typeof d.tempMin !== 'number' ||
      !Number.isFinite(d.tempMin)
    ) {
      return false;
    }
  }
  return true;
}

function isValidAirQualityData(v: unknown): v is AirQualityData {
  if (!isPlainObject(v)) return false;
  if (typeof v.fetchedAt !== 'number' || !Number.isFinite(v.fetchedAt)) return false;
  if (!isPlainObject(v.hourlyAqiByTime) || !isPlainObject(v.dailyAqiMaxByDate)) return false;
  return true;
}

function isValidMarineData(v: unknown): v is MarineData {
  if (!isPlainObject(v)) return false;
  if (typeof v.fetchedAt !== 'number' || !Number.isFinite(v.fetchedAt)) return false;
  if (typeof v.available !== 'boolean') return false;
  if (!isPlainObject(v.dailyWaterTempByDate)) return false;
  return true;
}

interface ArchiveMonthDayAgg {
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  weatherCode: number;
  windSpeedMax: number;
  yearsSampled: number;
}

function isValidArchiveAgg(v: unknown): v is Record<string, ArchiveMonthDayAgg> {
  if (!isPlainObject(v)) return false;
  for (const val of Object.values(v)) {
    if (
      !isPlainObject(val) ||
      typeof val.tempMax !== 'number' ||
      !Number.isFinite(val.tempMax) ||
      typeof val.tempMin !== 'number' ||
      !Number.isFinite(val.tempMin) ||
      typeof val.yearsSampled !== 'number'
    ) {
      return false;
    }
  }
  return true;
}

interface OpenMeteoForecastResponse {
  timezone: string;
  timezone_abbreviation: string;
  utc_offset_seconds: number;
  current: {
    time: string;
    interval?: number | null;
    temperature_2m?: number | null;
    relative_humidity_2m?: number | null;
    apparent_temperature?: number | null;
    is_day?: number | null;
    precipitation?: number | null;
    rain?: number | null;
    snowfall?: number | null;
    weather_code?: number | null;
    cloud_cover?: number | null;
    pressure_msl?: number | null;
    wind_speed_10m?: number | null;
    wind_direction_10m?: number | null;
    wind_gusts_10m?: number | null;
  };
  hourly: {
    time: string[];
    temperature_2m?: Array<number | null>;
    relative_humidity_2m?: Array<number | null>;
    apparent_temperature?: Array<number | null>;
    precipitation_probability?: Array<number | null>;
    precipitation?: Array<number | null>;
    weather_code?: Array<number | null>;
    pressure_msl?: Array<number | null>;
    wind_speed_10m?: Array<number | null>;
    wind_direction_10m?: Array<number | null>;
    wind_gusts_10m?: Array<number | null>;
    uv_index?: Array<number | null>;
    is_day?: Array<number | null>;
  };
  daily: {
    time: string[];
    weather_code?: Array<number | null>;
    temperature_2m_max?: Array<number | null>;
    temperature_2m_min?: Array<number | null>;
    apparent_temperature_max?: Array<number | null>;
    apparent_temperature_min?: Array<number | null>;
    sunrise?: Array<string | null>;
    sunset?: Array<string | null>;
    daylight_duration?: Array<number | null>;
    uv_index_max?: Array<number | null>;
    precipitation_sum?: Array<number | null>;
    precipitation_probability_max?: Array<number | null>;
    wind_speed_10m_max?: Array<number | null>;
    wind_gusts_10m_max?: Array<number | null>;
    wind_direction_10m_dominant?: Array<number | null>;
    pressure_msl_mean?: Array<number | null>;
    relative_humidity_2m_mean?: Array<number | null>;
  };
}

export async function fetchForecast(
  lat: number,
  lon: number,
  options: { includePastDays?: number; includeUv?: boolean; force?: boolean; signal?: AbortSignal } = {}
): Promise<ForecastData> {
  const pastDays = options.includePastDays ?? 6;
  const includeUv = options.includeUv ?? true;
  const key = `fc3.${coordKey(lat, lon)}.p${pastDays}.u${includeUv ? 1 : 0}`;
  const previousCachedFetchedAt = peekCachedFetchedAt(key);
  if (!options.force) {
    const cached = readCache<ForecastData>(key, isValidForecastData);
    if (cached) {
      const localDateNow = getCurrentDateInTimezone(cached.timezone, cached.utcOffsetSeconds);
      const cachedDate = cached.current.time.slice(0, 10);
      if (!localDateNow || localDateNow === cachedDate) {
        return cached;
      }
    }
  }

  const hourlyVars = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'precipitation_probability',
    'precipitation',
    'weather_code',
    'pressure_msl',
    'wind_speed_10m',
    'wind_direction_10m',
    'wind_gusts_10m',
    'is_day',
  ];
  if (includeUv) hourlyVars.push('uv_index');

  const dailyVars = [
    'weather_code',
    'temperature_2m_max',
    'temperature_2m_min',
    'apparent_temperature_max',
    'apparent_temperature_min',
    'sunrise',
    'sunset',
    'daylight_duration',
    'precipitation_sum',
    'precipitation_probability_max',
    'wind_speed_10m_max',
    'wind_gusts_10m_max',
    'wind_direction_10m_dominant',
  ];
  if (includeUv) dailyVars.push('uv_index_max');

  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'rain',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: hourlyVars.join(','),
    daily: dailyVars.join(','),
    wind_speed_unit: 'ms',
    timezone: 'auto',
    past_days: String(pastDays),
    forecast_days: '16',
  });

  const {
    data: raw,
    fromSwCache,
    cachedAt,
  } = await fetchJsonWithMeta<OpenMeteoForecastResponse>(`${FORECAST_BASE}?${params}`, {
    signal: options.signal,
    force: options.force,
  });

  if (fromSwCache) {
    const localDateNow = getCurrentDateInTimezone(raw.timezone, raw.utc_offset_seconds);
    const cachedDate = raw.current.time.slice(0, 10);
    if (localDateNow && cachedDate !== localDateNow) {
      throw new Error('Stale cached forecast');
    }
  }

  const hourly = (raw.hourly?.time ?? []).map((time, i) => {
    const rawIsDay = raw.hourly.is_day?.[i];
    return {
      time,
      temperature: finiteOrNull(raw.hourly.temperature_2m?.[i]),
      apparentTemperature: finiteOrNull(raw.hourly.apparent_temperature?.[i]),
      humidity: finiteOrNull(raw.hourly.relative_humidity_2m?.[i]),
      pressureMsl: finiteOrNull(raw.hourly.pressure_msl?.[i]),
      precipitation: finiteOrNull(raw.hourly.precipitation?.[i]),
      precipitationProbability: finiteOrNull(raw.hourly.precipitation_probability?.[i]),
      weatherCode: finiteOrNull(raw.hourly.weather_code?.[i]),
      isDay: rawIsDay === 1 ? true : rawIsDay === 0 ? false : null,
      windSpeed: finiteOrNull(raw.hourly.wind_speed_10m?.[i]),
      windDirection: finiteOrNull(raw.hourly.wind_direction_10m?.[i]),
      windGusts: finiteOrNull(raw.hourly.wind_gusts_10m?.[i]),
      uvIndex: includeUv ? finiteOrNull(raw.hourly.uv_index?.[i]) : null,
    };
  });

  const currentHourPrefix = raw.current.time.slice(0, 13);
  const currentHourEntry = hourly.find((h) => h.time.slice(0, 13) === currentHourPrefix);

  const data: ForecastData = {
    timezone: raw.timezone,
    timezoneAbbreviation: raw.timezone_abbreviation,
    utcOffsetSeconds: raw.utc_offset_seconds,
    fetchedAt: fromSwCache ? (cachedAt ?? previousCachedFetchedAt ?? 0) : Date.now(),
    ...(fromSwCache ? { fromCache: true } : {}),
    current: {
      time: raw.current.time,
      intervalSeconds: finiteOrNull(raw.current.interval),
      temperature: finiteOrNull(raw.current.temperature_2m),
      apparentTemperature: finiteOrNull(raw.current.apparent_temperature),
      humidity: finiteOrNull(raw.current.relative_humidity_2m),
      pressureMsl: finiteOrNull(raw.current.pressure_msl),
      precipitation: finiteOrNull(raw.current.precipitation),
      rain: finiteOrNull(raw.current.rain),
      snowfall: finiteOrNull(raw.current.snowfall),
      weatherCode: finiteOrNull(raw.current.weather_code),
      isDay: raw.current.is_day === 1,
      windSpeed: finiteOrNull(raw.current.wind_speed_10m),
      windDirection: finiteOrNull(raw.current.wind_direction_10m),
      windGusts: finiteOrNull(raw.current.wind_gusts_10m),
      cloudCover: finiteOrNull(raw.current.cloud_cover),
      uvIndex: includeUv ? (currentHourEntry?.uvIndex ?? null) : null,
    },
    hourly,
    daily: (raw.daily?.time ?? [])
      .map((date, i) => ({
        date,
        max: finiteOrNull(raw.daily.temperature_2m_max?.[i]),
        min: finiteOrNull(raw.daily.temperature_2m_min?.[i]),
        i,
      }))
      .filter(
        (entry): entry is { date: string; max: number; min: number; i: number } =>
          entry.max != null && entry.min != null
      )
      .map(({ date, max, min, i }) => ({
        date,
        weatherCode: finiteOrNull(raw.daily.weather_code?.[i]),
        tempMax: max,
        tempMin: min,
        apparentTempMax: finiteOrNull(raw.daily.apparent_temperature_max?.[i]),
        apparentTempMin: finiteOrNull(raw.daily.apparent_temperature_min?.[i]),
        sunrise: raw.daily.sunrise?.[i] ?? null,
        sunset: raw.daily.sunset?.[i] ?? null,
        daylightDuration: finiteOrNull(raw.daily.daylight_duration?.[i]),
        precipitationSum: finiteOrNull(raw.daily.precipitation_sum?.[i]),
        precipitationProbabilityMax: finiteOrNull(raw.daily.precipitation_probability_max?.[i]),
        uvIndexMax: includeUv ? finiteOrNull(raw.daily.uv_index_max?.[i]) : null,
        windSpeedMax: finiteOrNull(raw.daily.wind_speed_10m_max?.[i]),
        windGustsMax: finiteOrNull(raw.daily.wind_gusts_10m_max?.[i]),
        windDirectionDominant: finiteOrNull(raw.daily.wind_direction_10m_dominant?.[i]),
        pressureMean: null,
        humidityMean: null,
      })),
  };

  if (!fromSwCache && !options.signal?.aborted) {
    writeCache(key, data, CACHE_TTL.forecast);
  }
  return data;
}

interface AirQualityResponse {
  current?: {
    european_aqi?: number | null;
    pm2_5?: number | null;
    pm10?: number | null;
  };
  hourly?: {
    time: string[];
    european_aqi?: Array<number | null>;
  };
}

export async function fetchAirQuality(
  lat: number,
  lon: number,
  options: { force?: boolean; signal?: AbortSignal } = {}
): Promise<AirQualityData> {
  const key = `aq2.${coordKey(lat, lon)}`;
  const previousCachedFetchedAt = peekCachedFetchedAt(key);
  if (!options.force) {
    const cached = readCache<AirQualityData>(key, isValidAirQualityData);
    if (cached) return cached;
  }

  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: 'european_aqi,pm2_5,pm10',
    hourly: 'european_aqi',
    forecast_days: '5',
    timezone: 'auto',
  });

  const {
    data: raw,
    fromSwCache,
    cachedAt,
  } = await fetchJsonWithMeta<AirQualityResponse>(`${AIR_QUALITY_BASE}?${params}`, {
    signal: options.signal,
    force: options.force,
  });
  const hourlyAqiByTime: Record<string, number> = {};
  const dailyAqiMaxByDate: Record<string, number> = {};

  if (raw.hourly?.time && raw.hourly.european_aqi) {
    raw.hourly.time.forEach((time, i) => {
      const val = finiteOrNull(raw.hourly?.european_aqi?.[i]);
      if (val == null) return;
      hourlyAqiByTime[time] = val;
      const date = time.slice(0, 10);
      dailyAqiMaxByDate[date] = Math.max(dailyAqiMaxByDate[date] ?? -Infinity, val);
    });
  }

  const data: AirQualityData = {
    fetchedAt: fromSwCache ? (cachedAt ?? previousCachedFetchedAt ?? 0) : Date.now(),
    currentAqi: finiteOrNull(raw.current?.european_aqi),
    pm25: finiteOrNull(raw.current?.pm2_5),
    pm10: finiteOrNull(raw.current?.pm10),
    hourlyAqiByTime,
    dailyAqiMaxByDate,
  };

  if (!fromSwCache && !options.signal?.aborted) {
    writeCache(key, data, CACHE_TTL.airQuality);
  }
  return data;
}

interface MarineResponse {
  current?: {
    sea_surface_temperature?: number | null;
  };
  hourly?: {
    time: string[];
    sea_surface_temperature?: Array<number | null>;
  };
}

export async function fetchMarineWaterTemp(
  lat: number,
  lon: number,
  options: { force?: boolean; signal?: AbortSignal } = {}
): Promise<MarineData> {
  const key = `mr2.${coordKey(lat, lon)}`;
  const previousCachedFetchedAt = peekCachedFetchedAt(key);
  if (!options.force) {
    const cached = readCache<MarineData>(key, isValidMarineData);
    if (cached) return cached;
  }

  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current: 'sea_surface_temperature',
    hourly: 'sea_surface_temperature',
    forecast_days: '10',
    timezone: 'auto',
  });

  try {
    const {
      data: raw,
      fromSwCache,
      cachedAt,
    } = await fetchJsonWithMeta<MarineResponse>(`${MARINE_BASE}?${params}`, {
      signal: options.signal,
      force: options.force,
    });
    const buckets = new Map<string, number[]>();
    if (raw.hourly?.time && raw.hourly.sea_surface_temperature) {
      raw.hourly.time.forEach((t, i) => {
        const val = finiteOrNull(raw.hourly?.sea_surface_temperature?.[i]);
        if (val == null) return;
        const d = t.slice(0, 10);
        const arr = buckets.get(d);
        if (arr) arr.push(val);
        else buckets.set(d, [val]);
      });
    }
    const dailyWaterTempByDate: Record<string, number> = {};
    for (const [d, vals] of buckets.entries()) {
      dailyWaterTempByDate[d] = vals.reduce((a, b) => a + b, 0) / vals.length;
    }

    const currentWaterTemp = finiteOrNull(raw.current?.sea_surface_temperature);
    const available = currentWaterTemp != null || Object.keys(dailyWaterTempByDate).length > 0;
    const data: MarineData = {
      fetchedAt: fromSwCache ? (cachedAt ?? previousCachedFetchedAt ?? 0) : Date.now(),
      available,
      currentWaterTemp,
      dailyWaterTempByDate,
    };
    if (!fromSwCache && !options.signal?.aborted) {
      writeCache(key, data, CACHE_TTL.marine);
    }
    return data;
  } catch (err) {
    if (isAbortError(err, options.signal)) {
      throw err;
    }
    // Never cache failed network/HTTP requests as available:false
    throw err;
  }
}

interface ArchiveResponse {
  daily: {
    time: string[];
    weather_code: Array<number | null>;
    temperature_2m_max: Array<number | null>;
    temperature_2m_min: Array<number | null>;
    precipitation_sum: Array<number | null>;
    wind_speed_10m_max: Array<number | null>;
  };
}

/**
 * Fetches 10 full completed years of ERA5 daily history for the city (cached 7 days),
 * aggregates by MM-DD, and projects averages onto requested future YYYY-MM-DD dates.
 */
export async function fetchArchiveAveragesForDates(
  lat: number,
  lon: number,
  targetDates: string[],
  options: { signal?: AbortSignal } = {}
): Promise<ArchiveAverageDay[]> {
  if (targetDates.length === 0) return [];
  const currentYear = new Date().getFullYear();
  const startYear = currentYear - 10;
  const endYear = currentYear - 1;
  const cacheKey = `arch2.era5.${coordKey(lat, lon)}.${startYear}_${endYear}`;

  let agg = readCache<Record<string, ArchiveMonthDayAgg>>(cacheKey, isValidArchiveAgg);
  if (!agg) {
    if (options.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    let entry = inFlightArchive.get(cacheKey);
    if (!entry) {
      const controller = new AbortController();
      const params = new URLSearchParams({
        latitude: lat.toFixed(4),
        longitude: lon.toFixed(4),
        start_date: `${startYear}-01-01`,
        end_date: `${endYear}-12-31`,
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max',
        models: 'era5',
        wind_speed_unit: 'ms',
        timezone: 'auto',
      });

      const promise = fetchJson<ArchiveResponse>(`${ARCHIVE_BASE}?${params}`, {
        signal: controller.signal,
      })
        .then((raw) => {
          const buckets = new Map<
            string,
            {
              max: number[];
              min: number[];
              precip: number[];
              wind: number[];
              codes: number[];
            }
          >();

          (raw.daily?.time ?? []).forEach((date, i) => {
            const md = date.slice(5, 10);
            let b = buckets.get(md);
            if (!b) {
              b = { max: [], min: [], precip: [], wind: [], codes: [] };
              buckets.set(md, b);
            }
            const tmax = finiteOrNull(raw.daily.temperature_2m_max[i]);
            const tmin = finiteOrNull(raw.daily.temperature_2m_min[i]);
            const pr = finiteOrNull(raw.daily.precipitation_sum[i]);
            const ws = finiteOrNull(raw.daily.wind_speed_10m_max[i]);
            const wc = finiteOrNull(raw.daily.weather_code[i]);
            if (tmax != null) b.max.push(tmax);
            if (tmin != null) b.min.push(tmin);
            if (pr != null) b.precip.push(pr);
            if (ws != null) b.wind.push(ws);
            if (wc != null) b.codes.push(wc);
          });

          const built: Record<string, ArchiveMonthDayAgg> = {};
          for (const [md, b] of buckets.entries()) {
            if (b.max.length === 0 || b.min.length === 0) continue;
            const codeCounts = new Map<number, number>();
            for (const c of b.codes) {
              codeCounts.set(c, (codeCounts.get(c) ?? 0) + 1);
            }
            let bestCode = 3;
            let bestCount = -1;
            for (const [code, count] of codeCounts.entries()) {
              if (count > bestCount) {
                bestCode = code;
                bestCount = count;
              }
            }
            built[md] = {
              tempMax: b.max.reduce((a, v) => a + v, 0) / b.max.length,
              tempMin: b.min.reduce((a, v) => a + v, 0) / b.min.length,
              precipitationSum:
                b.precip.length > 0 ? b.precip.reduce((a, v) => a + v, 0) / b.precip.length : 0,
              windSpeedMax:
                b.wind.length > 0 ? b.wind.reduce((a, v) => a + v, 0) / b.wind.length : 0,
              weatherCode: bestCode,
              yearsSampled: b.max.length,
            };
          }

          if (!controller.signal.aborted) {
            writeCache(cacheKey, built, CACHE_TTL.archive);
          }
          return built;
        })
        .finally(() => {
          if (inFlightArchive.get(cacheKey)?.promise === promise) {
            inFlightArchive.delete(cacheKey);
          }
        });

      entry = { controller, waiters: 0, promise };
      inFlightArchive.set(cacheKey, entry);
    }

    const activeEntry = entry;
    activeEntry.waiters += 1;
    const callerSignal = options.signal;
    let onAbort: (() => void) | null = null;
    try {
      if (callerSignal) {
        agg = await new Promise<Record<string, ArchiveMonthDayAgg>>((resolve, reject) => {
          onAbort = () => reject(new DOMException('Aborted', 'AbortError'));
          if (callerSignal.aborted) {
            onAbort();
            return;
          }
          callerSignal.addEventListener('abort', onAbort, { once: true });
          activeEntry.promise.then(resolve, reject);
        });
      } else {
        agg = await activeEntry.promise;
      }
    } finally {
      if (callerSignal && onAbort) {
        callerSignal.removeEventListener('abort', onAbort);
      }
      activeEntry.waiters -= 1;
      if (activeEntry.waiters <= 0 && inFlightArchive.get(cacheKey) === activeEntry) {
        inFlightArchive.delete(cacheKey);
        activeEntry.controller.abort();
      }
    }
  }

  return targetDates
    .map((date): ArchiveAverageDay | null => {
      const md = date.slice(5, 10);
      const entry = agg?.[md] ?? (md === '02-29' ? agg?.['02-28'] : undefined);
      if (!entry) return null;
      return {
        monthDay: md,
        date,
        tempMax: entry.tempMax,
        tempMin: entry.tempMin,
        precipitationSum: entry.precipitationSum,
        weatherCode: entry.weatherCode,
        windSpeedMax: entry.windSpeedMax,
        pressureMean: null,
        humidityMean: null,
        yearsSampled: entry.yearsSampled,
      };
    })
    .filter((v): v is ArchiveAverageDay => v !== null);
}

interface GeocodingResultItem {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  country_code?: string;
  feature_code?: string;
  population?: number;
  latitude: number;
  longitude: number;
  timezone?: string;
}

interface GeocodingResponse {
  results?: GeocodingResultItem[];
}

const OMIT_COUNTRY_REGION_PATTERNS = [
  /крым/i,
  /crimea/i,
  /севастопол/i,
  /sevastopol/i,
  /донецк/i,
  /donetsk/i,
  /луганск/i,
  /luhansk/i,
  /lugansk/i,
  /запорож/i,
  /zaporizh/i,
  /zaporozh/i,
  /херсон/i,
  /kherson/i,
];

const OMIT_REGION_PATTERNS = [
  /донецк/i,
  /donetsk/i,
  /луганск/i,
  /luhansk/i,
  /lugansk/i,
  /запорож/i,
  /zaporizh/i,
  /zaporozh/i,
  /херсон/i,
  /kherson/i,
];

const SEVASTOPOL_NAME_RE = /^(севастополь|sevastopol)$/i;
export const SEVASTOPOL_REGION_RE = /^(gorod\s+)?sevastopol$|^(город\s+)?севастополь$/i;

const NON_SETTLEMENT_FEATURE_CODES = new Set([
  'AIRP',
  'AIRF',
  'AIRB',
  'UPLD',
  'HLL',
  'MT',
  'MTS',
  'PK',
  'LK',
  'STM',
  'RGN',
  'AREA',
  'CAPE',
]);

const NOMINATIM_SETTLEMENT_TYPES = new Set([
  'city',
  'town',
  'village',
  'hamlet',
  'municipality',
  'administrative',
  'suburb',
  'borough',
  'locality',
  'island',
]);

const NOMINATIM_SEARCH_CACHE_TTL_MS = 10 * 60 * 1000;
const NOMINATIM_SEARCH_TIMEOUT_MS = 4000;
const nominatimSearchCache = new Map<string, { expiresAt: number; items: NominatimCityCandidate[] }>();

interface NominatimSearchAddress {
  city?: string;
  town?: string;
  village?: string;
  hamlet?: string;
  municipality?: string;
  state?: string;
  region?: string;
  province?: string;
  country?: string;
}

interface NominatimSearchItem {
  place_id?: number;
  lat?: string;
  lon?: string;
  name?: string;
  display_name?: string;
  class?: string;
  type?: string;
  addresstype?: string;
  importance?: number;
  address?: NominatimSearchAddress;
}

interface NominatimCityCandidate {
  city: City;
  importance: number;
}

export function normalizeCityRegion(region?: string): string | undefined {
  if (!region) return undefined;
  const trimmed = region.trim();
  if (!trimmed) return undefined;
  if (OMIT_REGION_PATTERNS.some((re) => re.test(trimmed))) {
    return undefined;
  }
  if (SEVASTOPOL_REGION_RE.test(trimmed)) {
    return getActiveLanguage() === 'ru' ? 'Севастополь' : 'Sevastopol';
  }
  if (/^(автономная\s+республика\s+крым|autonomous\s+republic\s+of\s+crimea)$/i.test(trimmed)) {
    return getActiveLanguage() === 'ru' ? 'Крым' : 'Crimea';
  }
  return trimmed.replace(
    /(\s)(Область|Край|Округ|Район|Автономный|Автономная)(?=$|\s|,)/g,
    (_, space: string, word: string) => `${space}${word.toLowerCase()}`
  );
}

export function shouldOmitCountry(region?: string, name?: string): boolean {
  const trimmedRegion = region?.trim();
  if (trimmedRegion && OMIT_COUNTRY_REGION_PATTERNS.some((re) => re.test(trimmedRegion))) {
    return true;
  }
  if (!trimmedRegion && name && SEVASTOPOL_NAME_RE.test(name.trim())) {
    return true;
  }
  return false;
}

function filterGeocodingItems(results: GeocodingResultItem[]): GeocodingResultItem[] {
  // Prefer settlements over airports/landforms, and drop duplicate PCLI country rows when a matching PPLC exists
  const pplcKeys = new Set(
    results
      .filter((r) => r.feature_code === 'PPLC')
      .map((r) => `${r.name.trim().toLowerCase()}|${r.country_code ?? ''}`)
  );
  const filtered = results.filter((r) => {
    const fc = r.feature_code;
    if (fc && NON_SETTLEMENT_FEATURE_CODES.has(fc)) return false;
    if (fc === 'PCLI' && pplcKeys.has(`${r.name.trim().toLowerCase()}|${r.country_code ?? ''}`)) {
      return false;
    }
    return true;
  });
  return filtered.length > 0 ? filtered : results;
}

async function fetchNominatimSettlements(
  query: string,
  language: string,
  callerSignal?: AbortSignal
): Promise<NominatimCityCandidate[]> {
  const cacheKey = `${language}:${query.toLowerCase()}`;
  const now = Date.now();
  const cached = nominatimSearchCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.items;
  }

  const ctrl = new AbortController();
  const timer = globalThis.setTimeout(() => ctrl.abort(), NOMINATIM_SEARCH_TIMEOUT_MS);
  const onCallerAbort = () => ctrl.abort();
  if (callerSignal) {
    if (callerSignal.aborted) {
      globalThis.clearTimeout(timer);
      throw new DOMException('Aborted', 'AbortError');
    }
    callerSignal.addEventListener('abort', onCallerAbort, { once: true });
  }

  try {
    const params = new URLSearchParams({
      q: query,
      format: 'jsonv2',
      addressdetails: '1',
      featureType: 'settlement',
      limit: '6',
      'accept-language': language,
    });
    const res = await fetch(`${NOMINATIM_SEARCH_BASE}?${params}`, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const raw = (await res.json()) as unknown;
    if (!Array.isArray(raw)) return [];

    const candidates: NominatimCityCandidate[] = [];
    for (const item of raw as NominatimSearchItem[]) {
      const lat = item.lat != null ? Number(item.lat) : NaN;
      const lon = item.lon != null ? Number(item.lon) : NaN;
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;

      const addrType = (item.addresstype ?? item.type ?? '').toLowerCase();
      if (addrType && !NOMINATIM_SETTLEMENT_TYPES.has(addrType)) continue;

      const addr = item.address;
      const settlementName =
        item.name?.trim() ||
        addr?.city?.trim() ||
        addr?.town?.trim() ||
        addr?.village?.trim() ||
        addr?.hamlet?.trim() ||
        addr?.municipality?.trim();
      if (!settlementName) continue;

      const rawRegion = addr?.state?.trim() || addr?.region?.trim() || addr?.province?.trim();
      const region = normalizeCityRegion(rawRegion);
      const omitCountry = shouldOmitCountry(rawRegion, settlementName);
      const country = omitCountry ? undefined : addr?.country?.trim();
      const importance = typeof item.importance === 'number' && Number.isFinite(item.importance)
        ? item.importance
        : 0;

      candidates.push({
        city: {
          id: `osm-${item.place_id ?? `${lat.toFixed(4)}-${lon.toFixed(4)}`}`,
          name: settlementName,
          ...(region ? { region } : {}),
          ...(country ? { country } : {}),
          latitude: lat,
          longitude: lon,
        },
        importance,
      });
    }

    if (nominatimSearchCache.size >= 64) {
      const oldest = nominatimSearchCache.keys().next().value;
      if (oldest) nominatimSearchCache.delete(oldest);
    }
    nominatimSearchCache.set(cacheKey, {
      expiresAt: now + NOMINATIM_SEARCH_CACHE_TTL_MS,
      items: candidates,
    });
    return candidates;
  } finally {
    globalThis.clearTimeout(timer);
    if (callerSignal) {
      callerSignal.removeEventListener('abort', onCallerAbort);
    }
  }
}

function isNearbyCoord(aLat: number, aLon: number, bLat: number, bLon: number, tolDeg = 0.08): boolean {
  return Math.abs(aLat - bLat) < tolDeg && Math.abs(aLon - bLon) < tolDeg;
}

export async function searchCities(
  query: string,
  signal?: AbortSignal,
  language?: LanguageCode
): Promise<City[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const langCode = language ?? getActiveLanguage();
  const langMeta = LANGUAGE_META_MAP[langCode];
  const params = new URLSearchParams({
    name: trimmed,
    count: '10',
    language: langMeta.openMeteoLang,
    format: 'json',
  });
  const raw = await fetchJson<GeocodingResponse>(`${GEOCODING_BASE}?${params}`, { signal });
  const primaryFiltered = filterGeocodingItems(raw.results ?? []);

  const queryLower = trimmed.toLowerCase();
  const hasStrongPrimaryMatch = primaryFiltered.some((r) => {
    const nameLower = r.name.trim().toLowerCase();
    const isMajor =
      r.feature_code === 'PPLC' ||
      r.feature_code === 'PPLA' ||
      (typeof r.population === 'number' && r.population >= 10_000);
    return isMajor && (nameLower === queryLower || nameLower.startsWith(queryLower));
  });

  const omEntries: Array<{ city: City; score: number }> = primaryFiltered.map((r) => {
    const name = r.name.trim();
    const region = normalizeCityRegion(r.admin1);
    const omitCountry = shouldOmitCountry(r.admin1, name);
    const nameLower = name.toLowerCase();
    const isMajor =
      r.feature_code === 'PPLC' ||
      r.feature_code === 'PPLA' ||
      (typeof r.population === 'number' && r.population >= 10_000);
    const pop = typeof r.population === 'number' && Number.isFinite(r.population) ? r.population : 0;
    let rank = 1;
    if (nameLower === queryLower) rank = isMajor ? 5 : 3;
    else if (nameLower.startsWith(queryLower)) rank = isMajor ? 4 : 2;
    return {
      city: {
        id: `om-${r.id}`,
        name,
        region,
        country: omitCountry ? undefined : r.country,
        latitude: r.latitude,
        longitude: r.longitude,
        timezone: r.timezone,
        nameLang: langCode,
      },
      score: rank * 1e9 + pop,
    };
  });

  if (hasStrongPrimaryMatch) {
    return omEntries.slice(0, 8).map((e) => e.city);
  }

  // Language-agnostic fallback via OSM Nominatim when Open-Meteo/GeoNames lacks a localized major settlement
  let osmCandidates: NominatimCityCandidate[] = [];
  try {
    osmCandidates = await fetchNominatimSettlements(trimmed, langMeta.nominatimLang, signal);
  } catch (err) {
    if (isAbortError(err, signal)) throw err;
    // Non-fatal: keep primary Open-Meteo results if Nominatim fails or times out
  }

  if (osmCandidates.length === 0) {
    return omEntries.slice(0, 8).map((e) => e.city);
  }

  const merged: Array<{ city: City; score: number }> = [...omEntries];

  for (const cand of osmCandidates) {
    const localizedCand: City = { ...cand.city, nameLang: langCode };
    const nameLower = localizedCand.name.toLowerCase();
    const isMajorOsm = cand.importance >= 0.45;
    let rank = 1;
    if (nameLower === queryLower) rank = isMajorOsm ? 5 : 3;
    else if (nameLower.startsWith(queryLower)) rank = isMajorOsm ? 4 : 2;
    const osmScore = rank * 1e9 + Math.round(cand.importance * 1e6);

    const existingIdx = merged.findIndex((m) =>
      isNearbyCoord(m.city.latitude, m.city.longitude, localizedCand.latitude, localizedCand.longitude)
    );
    if (existingIdx >= 0) {
      const existing = merged[existingIdx];
      const existingNameLower = existing.city.name.toLowerCase();
      const existingMatches =
        existingNameLower === queryLower || existingNameLower.startsWith(queryLower);
      const osmMatches = nameLower === queryLower || nameLower.startsWith(queryLower);
      if (osmMatches && !existingMatches) {
        merged[existingIdx] = {
          city: {
            ...localizedCand,
            timezone: existing.city.timezone,
          },
          score: Math.max(existing.score, osmScore),
        };
      }
    } else {
      merged.push({ city: localizedCand, score: osmScore });
    }
  }

  merged.sort((a, b) => b.score - a.score);
  return merged.slice(0, 8).map((e) => e.city);
}

interface LocalizedCityMeta {
  name: string;
  region?: string;
  country?: string;
}

const LOCALIZED_CITY_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function isValidLocalizedCityMeta(v: unknown): v is LocalizedCityMeta {
  return (
    typeof v === 'object' &&
    v !== null &&
    typeof (v as LocalizedCityMeta).name === 'string' &&
    (v as LocalizedCityMeta).name.trim().length > 0
  );
}

export async function fetchLocalizedOmCity(
  omId: string,
  language: LanguageCode,
  signal?: AbortSignal
): Promise<LocalizedCityMeta | null> {
  if (!/^\d+$/.test(omId)) return null;
  const cacheKey = `cityloc1.${omId}.${language}`;
  const cached = readCache<LocalizedCityMeta>(cacheKey, isValidLocalizedCityMeta);
  if (cached) return cached;

  const langMeta = LANGUAGE_META_MAP[language];
  const params = new URLSearchParams({
    id: omId,
    language: langMeta.openMeteoLang,
    format: 'json',
  });
  const raw = await fetchJson<GeocodingResultItem>(`${GEOCODING_GET_BASE}?${params}`, { signal });
  const name = raw?.name?.trim();
  if (!name) return null;

  const region = normalizeCityRegion(raw.admin1);
  const omitCountry = shouldOmitCountry(raw.admin1, name);
  const resolved: LocalizedCityMeta = {
    name,
    ...(region ? { region } : {}),
    ...(!omitCountry && raw.country ? { country: raw.country } : {}),
  };
  writeCache(cacheKey, resolved, LOCALIZED_CITY_TTL_MS);
  return resolved;
}

export function computeTargetArchiveDates(todayIso: string, lastForecastIso: string): string[] {
  const [ty, tm, td] = todayIso.split('-').map(Number);
  const today = new Date(ty, (tm || 1) - 1, td || 1);
  // Cover full 30 days ahead, rounded up to Sunday so the final calendar week is complete
  const end = new Date(today);
  end.setDate(end.getDate() + 29);
  const dayOfWeek = end.getDay(); // 0=Sun..6=Sat
  const daysToSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
  end.setDate(end.getDate() + daysToSunday);

  const [ly, lm, ld] = lastForecastIso.split('-').map(Number);
  const cursor = new Date(ly, (lm || 1) - 1, ld || 1);
  cursor.setDate(cursor.getDate() + 1);

  const dates: string[] = [];
  while (cursor <= end) {
    dates.push(toIsoDate(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}
