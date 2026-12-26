import type { LanguageCode } from '../types/weather';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  locale: string;
  /** Open-Meteo Geocoding `language` parameter */
  openMeteoLang: string;
  /** OSM Nominatim `accept-language` value */
  nominatimLang: string;
  /** BigDataCloud `localityLanguage` value */
  bdcLang: string;
  /** Preferred OpenFreeMap / OpenMapTiles `name:*` keys in priority order */
  mapLabelKeys: readonly string[];
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  {
    code: 'ru',
    nativeName: 'Русский',
    locale: 'ru-RU',
    openMeteoLang: 'ru',
    nominatimLang: 'ru',
    bdcLang: 'ru',
    mapLabelKeys: ['name:ru', 'name', 'name:en'],
  },
  {
    code: 'en',
    nativeName: 'English',
    locale: 'en-US',
    openMeteoLang: 'en',
    nominatimLang: 'en',
    bdcLang: 'en',
    mapLabelKeys: ['name:en', 'name:latin', 'name'],
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    locale: 'de-DE',
    openMeteoLang: 'de',
    nominatimLang: 'de',
    bdcLang: 'de',
    mapLabelKeys: ['name:de', 'name:en', 'name'],
  },
  {
    code: 'fr',
    nativeName: 'Français',
    locale: 'fr-FR',
    openMeteoLang: 'fr',
    nominatimLang: 'fr',
    bdcLang: 'fr',
    mapLabelKeys: ['name:fr', 'name:en', 'name'],
  },
  {
    code: 'es',
    nativeName: 'Español',
    locale: 'es-ES',
    openMeteoLang: 'es',
    nominatimLang: 'es',
    bdcLang: 'es',
    mapLabelKeys: ['name:es', 'name:en', 'name'],
  },
  {
    code: 'it',
    nativeName: 'Italiano',
    locale: 'it-IT',
    openMeteoLang: 'it',
    nominatimLang: 'it',
    bdcLang: 'it',
    mapLabelKeys: ['name:it', 'name:en', 'name'],
  },
  {
    code: 'pt',
    nativeName: 'Português',
    locale: 'pt-BR',
    openMeteoLang: 'pt',
    nominatimLang: 'pt',
    bdcLang: 'pt',
    mapLabelKeys: ['name:pt', 'name:en', 'name'],
  },
  {
    code: 'pl',
    nativeName: 'Polski',
    locale: 'pl-PL',
    openMeteoLang: 'pl',
    nominatimLang: 'pl',
    bdcLang: 'pl',
    mapLabelKeys: ['name:pl', 'name:en', 'name'],
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    locale: 'tr-TR',
    openMeteoLang: 'tr',
    nominatimLang: 'tr',
    bdcLang: 'tr',
    mapLabelKeys: ['name:tr', 'name:en', 'name'],
  },
  {
    code: 'zh-CN',
    nativeName: '简体中文',
    locale: 'zh-CN',
    openMeteoLang: 'zh',
    nominatimLang: 'zh-CN,zh;q=0.8',
    bdcLang: 'zh',
    mapLabelKeys: ['name:zh-Hans', 'name:zh', 'name', 'name:en'],
  },
  {
    code: 'zh-TW',
    nativeName: '繁體中文',
    locale: 'zh-TW',
    openMeteoLang: 'zh',
    nominatimLang: 'zh-TW,zh-Hant;q=0.9,zh;q=0.7',
    bdcLang: 'zh-Hant',
    mapLabelKeys: ['name:zh-Hant', 'name:zh', 'name', 'name:en'],
  },
  {
    code: 'ja',
    nativeName: '日本語',
    locale: 'ja-JP',
    openMeteoLang: 'ja',
    nominatimLang: 'ja',
    bdcLang: 'ja',
    mapLabelKeys: ['name:ja', 'name', 'name:en'],
  },
  {
    code: 'ko',
    nativeName: '한국어',
    locale: 'ko-KR',
    openMeteoLang: 'ko',
    nominatimLang: 'ko',
    bdcLang: 'ko',
    mapLabelKeys: ['name:ko', 'name', 'name:en'],
  },
  {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    locale: 'vi-VN',
    openMeteoLang: 'vi',
    nominatimLang: 'vi',
    bdcLang: 'vi',
    mapLabelKeys: ['name:vi', 'name:en', 'name'],
  },
  {
    code: 'th',
    nativeName: 'ไทย',
    locale: 'th-TH',
    openMeteoLang: 'th',
    nominatimLang: 'th',
    bdcLang: 'th',
    mapLabelKeys: ['name:th', 'name', 'name:en'],
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    locale: 'id-ID',
    openMeteoLang: 'id',
    nominatimLang: 'id',
    bdcLang: 'id',
    mapLabelKeys: ['name:id', 'name:en', 'name'],
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    locale: 'hi-IN',
    openMeteoLang: 'hi',
    nominatimLang: 'hi',
    bdcLang: 'hi',
    mapLabelKeys: ['name:hi', 'name', 'name:en'],
  },
  {
    code: 'bn',
    nativeName: 'বাংলা',
    locale: 'bn-BD',
    openMeteoLang: 'bn',
    nominatimLang: 'bn',
    bdcLang: 'bn',
    mapLabelKeys: ['name:bn', 'name', 'name:en'],
  },
] as const;

export const LANGUAGE_META_MAP: Record<LanguageCode, LanguageMeta> = Object.fromEntries(
  SUPPORTED_LANGUAGES.map((meta) => [meta.code, meta])
) as Record<LanguageCode, LanguageMeta>;

const VALID_LANGUAGE_SET = new Set<string>(SUPPORTED_LANGUAGES.map((m) => m.code));

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === 'string' && VALID_LANGUAGE_SET.has(value);
}

export function matchLanguageTag(rawTag: string): LanguageCode | null {
  const normalized = rawTag.trim().replace(/_/g, '-');
  if (!normalized) return null;
  const lower = normalized.toLowerCase();

  if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' || lower.startsWith('zh-hant')) {
    return 'zh-TW';
  }
  if (lower === 'zh' || lower === 'zh-cn' || lower === 'zh-sg' || lower.startsWith('zh-hans') || lower.startsWith('zh-')) {
    return 'zh-CN';
  }

  const base = lower.split('-')[0];
  if (base === 'in') return 'id'; // Legacy ISO 639-1 code for Indonesian
  if (isLanguageCode(base)) return base;
  return null;
}

export function detectSystemLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const candidates: string[] = [];
  if (Array.isArray(navigator.languages)) {
    candidates.push(...navigator.languages);
  }
  if (typeof navigator.language === 'string') {
    candidates.push(navigator.language);
  }
  for (const tag of candidates) {
    const matched = matchLanguageTag(tag);
    if (matched) return matched;
  }
  return 'en';
}
