import { getActiveLanguage, LANGUAGE_META_MAP, t } from '../i18n';
import { City, LanguageCode } from '../types/weather';
import {
  normalizeCityRegion,
  SEVASTOPOL_REGION_RE,
  shouldOmitCountry,
} from './openMeteo';

const NOMINATIM_REVERSE_BASE = 'https://nominatim.openstreetmap.org/reverse';
const BIGDATACLOUD_REVERSE_BASE = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

const CACHE_PREFIX = 'weatherly.cache.rg2.';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 h
const PROVIDER_TIMEOUT_MS = 4500;

interface ResolvedPlace {
  name: string;
  district?: string;
  region?: string;
  country?: string;
}

const memCache = new Map<string, { expiresAt: number; data: ResolvedPlace }>();

function isAbortError(err: unknown, signal?: AbortSignal): boolean {
  if (signal?.aborted) return true;
  return err instanceof DOMException && err.name === 'AbortError';
}

/**
 * Rounds coordinates to ~500m grid (~0.005°) for reverse-geocoding cache hits
 * without ever altering the exact GPS coordinates used for weather forecasts.
 */
function cacheBucketKey(lat: number, lon: number, language: string): string {
  const rLat = Math.round(lat / 0.005) * 0.005;
  const rLon = Math.round(lon / 0.005) * 0.005;
  return `${language}_${rLat.toFixed(3)}_${rLon.toFixed(3)}`;
}

function isValidResolvedPlace(v: unknown): v is ResolvedPlace {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const obj = v as Record<string, unknown>;
  if (typeof obj.name !== 'string' || obj.name.trim().length === 0) return false;
  if (obj.district !== undefined && typeof obj.district !== 'string') return false;
  if (obj.region !== undefined && typeof obj.region !== 'string') return false;
  if (obj.country !== undefined && typeof obj.country !== 'string') return false;
  return true;
}

function readCachedPlace(bucketKey: string): ResolvedPlace | null {
  const now = Date.now();
  const mem = memCache.get(bucketKey);
  if (mem) {
    if (mem.expiresAt > now) return mem.data;
    memCache.delete(bucketKey);
  }
  const lsKey = `${CACHE_PREFIX}${bucketKey}`;
  try {
    const raw = localStorage.getItem(lsKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { expiresAt?: unknown; data?: unknown };
    if (
      typeof parsed?.expiresAt === 'number' &&
      Number.isFinite(parsed.expiresAt) &&
      parsed.expiresAt > now &&
      isValidResolvedPlace(parsed.data)
    ) {
      memCache.set(bucketKey, { expiresAt: parsed.expiresAt, data: parsed.data });
      return parsed.data;
    }
    localStorage.removeItem(lsKey);
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedPlace(bucketKey: string, data: ResolvedPlace): void {
  const expiresAt = Date.now() + CACHE_TTL_MS;
  if (memCache.size >= 24) {
    const oldest = memCache.keys().next().value;
    if (oldest) memCache.delete(oldest);
  }
  memCache.set(bucketKey, { expiresAt, data });
  try {
    localStorage.setItem(`${CACHE_PREFIX}${bucketKey}`, JSON.stringify({ expiresAt, data }));
  } catch {
    // ignore storage quota errors
  }
}

async function fetchJsonWithTimeout<T>(url: string, callerSignal?: AbortSignal): Promise<T> {
  const ctrl = new AbortController();
  const timer = globalThis.setTimeout(() => ctrl.abort(), PROVIDER_TIMEOUT_MS);
  const onCallerAbort = () => ctrl.abort();
  if (callerSignal) {
    if (callerSignal.aborted) {
      globalThis.clearTimeout(timer);
      throw new DOMException('Aborted', 'AbortError');
    }
    callerSignal.addEventListener('abort', onCallerAbort, { once: true });
  }
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    globalThis.clearTimeout(timer);
    if (callerSignal) {
      callerSignal.removeEventListener('abort', onCallerAbort);
    }
  }
}

function firstNonEmpty(...values: Array<string | undefined | null>): string | undefined {
  for (const v of values) {
    const trimmed = v?.trim();
    if (trimmed) return trimmed;
  }
  return undefined;
}

const DISTRICT_LIKE_RE = /(^|\s)(район|округ|поселение|district|borough|okrug)($|\s)/i;
const FEDERAL_CITY_STATE_RE = /^(москва|санкт-петербург|севастополь|moscow|saint petersburg|sevastopol)$/i;

type ScriptFamily = 'latin' | 'cyrillic' | 'cjk' | 'hangul' | 'thai' | 'devanagari' | 'bengali';

function detectPrimaryScript(text: string): ScriptFamily | null {
  if (/\p{Script=Hangul}/u.test(text)) return 'hangul';
  if (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text)) return 'cjk';
  if (/\p{Script=Cyrillic}/u.test(text)) return 'cyrillic';
  if (/\p{Script=Devanagari}/u.test(text)) return 'devanagari';
  if (/\p{Script=Bengali}/u.test(text)) return 'bengali';
  if (/\p{Script=Thai}/u.test(text)) return 'thai';
  if (/\p{Script=Latin}/u.test(text)) return 'latin';
  return null;
}

export function isDistrictScriptCompatible(cityName: string, district: string): boolean {
  const cityScript = detectPrimaryScript(cityName);
  const districtScript = detectPrimaryScript(district);
  if (!cityScript || !districtScript) return true;
  return cityScript === districtScript;
}

function normalizeDistinctDistrict(
  candidate: string | undefined,
  cityName: string,
  region?: string
): string | undefined {
  const trimmed = candidate?.trim();
  if (!trimmed) return undefined;
  const lower = trimmed.toLowerCase();
  if (lower === cityName.toLowerCase()) return undefined;
  if (region && lower === region.toLowerCase()) return undefined;
  if (!isDistrictScriptCompatible(cityName, trimmed)) return undefined;
  return trimmed;
}

interface NominatimAddress {
  city?: string;
  town?: string;
  village?: string;
  hamlet?: string;
  municipality?: string;
  suburb?: string;
  borough?: string;
  city_district?: string;
  quarter?: string;
  neighbourhood?: string;
  state_district?: string;
  county?: string;
  state?: string;
  region?: string;
  country?: string;
}

interface NominatimResponse {
  address?: NominatimAddress;
  name?: string;
}

async function queryNominatim(
  lat: number,
  lon: number,
  language: string,
  signal?: AbortSignal
): Promise<ResolvedPlace | null> {
  const params = new URLSearchParams({
    format: 'jsonv2',
    lat: lat.toFixed(5),
    lon: lon.toFixed(5),
    'accept-language': language,
    addressdetails: '1',
  });
  const raw = await fetchJsonWithTimeout<NominatimResponse>(
    `${NOMINATIM_REVERSE_BASE}?${params}`,
    signal
  );
  const addr = raw?.address;
  if (!addr) return null;

  const rawState = firstNonEmpty(addr.state, addr.region);
  const region = normalizeCityRegion(rawState);

  let cityName = firstNonEmpty(addr.city, addr.town, addr.village, addr.hamlet, addr.municipality);
  let districtCandidate = firstNonEmpty(
    addr.suburb,
    addr.borough,
    addr.city_district,
    addr.quarter,
    addr.neighbourhood
  );

  // Federal cities (e.g. Sevastopol, Moscow, Saint Petersburg) may return a municipal okrug in `city`
  if (rawState && FEDERAL_CITY_STATE_RE.test(rawState)) {
    const normalizedFederalCity = SEVASTOPOL_REGION_RE.test(rawState)
      ? (normalizeCityRegion(rawState) ?? rawState)
      : rawState;
    if (!cityName || DISTRICT_LIKE_RE.test(cityName)) {
      districtCandidate = firstNonEmpty(
        addr.suburb,
        addr.state_district,
        cityName,
        addr.city_district,
        addr.borough
      );
      cityName = normalizedFederalCity;
    }
  }

  const finalName = firstNonEmpty(cityName, region, addr.county, addr.country);
  if (!finalName) return null;

  const district = normalizeDistinctDistrict(districtCandidate, finalName, region);
  const omitCountry = shouldOmitCountry(rawState, finalName);
  const country = omitCountry ? undefined : firstNonEmpty(addr.country);

  return {
    name: finalName,
    ...(district ? { district } : {}),
    ...(region ? { region } : {}),
    ...(country ? { country } : {}),
  };
}

interface BigDataCloudAdminItem {
  name?: string;
  adminLevel?: number;
}

interface BigDataCloudResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
  localityInfo?: {
    administrative?: BigDataCloudAdminItem[];
  };
}

async function queryBigDataCloud(
  lat: number,
  lon: number,
  language: string,
  signal?: AbortSignal
): Promise<ResolvedPlace | null> {
  const params = new URLSearchParams({
    latitude: lat.toFixed(5),
    longitude: lon.toFixed(5),
    localityLanguage: language,
  });
  const raw = await fetchJsonWithTimeout<BigDataCloudResponse>(
    `${BIGDATACLOUD_REVERSE_BASE}?${params}`,
    signal
  );
  if (!raw) return null;

  const rawState = firstNonEmpty(raw.principalSubdivision);
  const region = normalizeCityRegion(rawState);

  let cityName = firstNonEmpty(raw.city, raw.locality);
  let districtCandidate: string | undefined;

  if (raw.city?.trim() && raw.locality?.trim()) {
    districtCandidate = raw.locality.trim();
  } else if (Array.isArray(raw.localityInfo?.administrative)) {
    const subAdmins = raw.localityInfo.administrative
      .filter(
        (item) =>
          typeof item?.name === 'string' &&
          item.name.trim().length > 0 &&
          typeof item.adminLevel === 'number' &&
          item.adminLevel >= 8
      )
      .sort((a, b) => (b.adminLevel ?? 0) - (a.adminLevel ?? 0));
    districtCandidate = subAdmins[0]?.name?.trim();
  }

  if (rawState && FEDERAL_CITY_STATE_RE.test(rawState)) {
    const normalizedFederalCity = SEVASTOPOL_REGION_RE.test(rawState)
      ? (normalizeCityRegion(rawState) ?? rawState)
      : rawState;
    if (!cityName || DISTRICT_LIKE_RE.test(cityName)) {
      districtCandidate = firstNonEmpty(districtCandidate, cityName);
      cityName = normalizedFederalCity;
    }
  }

  const finalName = firstNonEmpty(cityName, region, raw.countryName);
  if (!finalName) return null;

  const district = normalizeDistinctDistrict(districtCandidate, finalName, region);
  const omitCountry = shouldOmitCountry(rawState, finalName);
  const country = omitCountry ? undefined : firstNonEmpty(raw.countryName);

  return {
    name: finalName,
    ...(district ? { district } : {}),
    ...(region ? { region } : {}),
    ...(country ? { country } : {}),
  };
}

/**
 * Resolves GPS coordinates to a human-readable City (with optional district) using
 * OSM Nominatim as primary (best Russian district accuracy) and BigDataCloud as fallback.
 * Never throws on provider failure — falls back cleanly to "Моё место" with exact coordinates.
 */
export async function reverseGeocodeCity(
  lat: number,
  lon: number,
  options: { signal?: AbortSignal; language?: LanguageCode } = {}
): Promise<City> {
  const langCode = options.language ?? getActiveLanguage();
  const langMeta = LANGUAGE_META_MAP[langCode];
  const baseCity: City = {
    id: `geo-${lat.toFixed(4)}-${lon.toFixed(4)}`,
    name: t.common.myLocation,
    latitude: lat,
    longitude: lon,
  };

  const bucketKey = cacheBucketKey(lat, lon, langCode);
  const cached = readCachedPlace(bucketKey);
  if (cached) {
    return { ...baseCity, ...cached, nameLang: langCode };
  }

  let resolved: ResolvedPlace | null = null;

  try {
    resolved = await queryNominatim(lat, lon, langMeta.nominatimLang, options.signal);
  } catch (err) {
    if (isAbortError(err, options.signal)) throw err;
    // fall through to BigDataCloud
  }

  if (!resolved) {
    try {
      resolved = await queryBigDataCloud(lat, lon, langMeta.bdcLang, options.signal);
    } catch (err) {
      if (isAbortError(err, options.signal)) throw err;
      // fall through to localized fallback place name
    }
  }

  if (resolved) {
    writeCachedPlace(bucketKey, resolved);
    return { ...baseCity, ...resolved, nameLang: langCode };
  }

  return baseCity;
}
