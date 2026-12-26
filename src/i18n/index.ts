import type { LanguageCode } from '../types/weather';
import { bn } from './bn';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { hi } from './hi';
import { id } from './id';
import { it } from './it';
import { ja } from './ja';
import { ko } from './ko';
import {
  detectSystemLanguage,
  isLanguageCode,
  LANGUAGE_META_MAP,
  SUPPORTED_LANGUAGES,
  type LanguageMeta,
} from './languages';
import { pl } from './pl';
import { pt } from './pt';
import { ru } from './ru';
import { th } from './th';
import { tr } from './tr';
import type { TranslationDict } from './types';
import { vi } from './vi';
import { zhCN } from './zh-CN';
import { zhTW } from './zh-TW';

export {
  detectSystemLanguage,
  isLanguageCode,
  LANGUAGE_META_MAP,
  ru,
  SUPPORTED_LANGUAGES,
};
export type { LanguageMeta, TranslationDict };

export const DICTIONARIES: Record<LanguageCode, TranslationDict> = {
  ru,
  en,
  de,
  fr,
  es,
  it,
  pt,
  pl,
  tr,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
  vi,
  th,
  id,
  hi,
  bn,
};

let activeLanguage: LanguageCode = 'ru';
let activeDict: TranslationDict = ru;

export function getActiveLanguage(): LanguageCode {
  return activeLanguage;
}

export function getActiveLanguageMeta(): LanguageMeta {
  return LANGUAGE_META_MAP[activeLanguage];
}

export function getDictionary(lang: LanguageCode): TranslationDict {
  return DICTIONARIES[lang] ?? en;
}

export function setActiveLanguage(lang: LanguageCode): void {
  activeLanguage = lang;
  activeDict = DICTIONARIES[lang] ?? en;
}

/**
 * Live proxy pointing to the currently active translation dictionary.
 * Reading any property on `t` always reflects the latest `setActiveLanguage()` call.
 */
export const t: TranslationDict = new Proxy(ru as TranslationDict, {
  get(_target, prop, receiver) {
    return Reflect.get(activeDict, prop, receiver);
  },
  ownKeys() {
    return Reflect.ownKeys(activeDict);
  },
  getOwnPropertyDescriptor(_target, prop) {
    return Reflect.getOwnPropertyDescriptor(activeDict, prop);
  },
  has(_target, prop) {
    return Reflect.has(activeDict, prop);
  },
});

export function fmt(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match
  );
}
