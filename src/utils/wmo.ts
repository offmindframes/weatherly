import { t } from '../i18n';

export type WeatherIconKind =
  | 'clear'
  | 'partly-cloudy'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'heavy-rain'
  | 'sleet'
  | 'snow'
  | 'heavy-snow'
  | 'hail'
  | 'thunder';

export type SkySceneKind =
  | 'clear'
  | 'partly-cloudy'
  | 'rain'
  | 'snow'
  | 'thunder'
  | 'clear-night'
  | 'overcast'
  | 'fog'
  | 'drizzle'
  | 'heavy-rain'
  | 'hail'
  | 'blizzard'
  | 'sleet';

export type SkyPrecipEffect = 'none' | 'rain' | 'snow' | 'hail' | 'mist';

export interface SkySceneSpec {
  kind: SkySceneKind;
  isNight: boolean;
  hasPrecipitation: boolean;
  hasLightning: boolean;
  precipEffect: SkyPrecipEffect;
  showGlints: boolean;
}

export interface WmoInfo {
  label: string;
  shortLabel: string;
  icon: WeatherIconKind;
}

const WMO_ICON_MAP: Record<number, WeatherIconKind> = {
  0: 'clear',
  1: 'partly-cloudy',
  2: 'partly-cloudy',
  3: 'overcast',
  45: 'fog',
  48: 'fog',
  51: 'drizzle',
  53: 'drizzle',
  55: 'drizzle',
  56: 'sleet',
  57: 'sleet',
  61: 'rain',
  63: 'rain',
  65: 'heavy-rain',
  66: 'sleet',
  67: 'sleet',
  71: 'snow',
  73: 'snow',
  75: 'heavy-snow',
  77: 'snow',
  80: 'rain',
  81: 'heavy-rain',
  82: 'heavy-rain',
  85: 'snow',
  86: 'heavy-snow',
  95: 'thunder',
  96: 'hail',
  99: 'hail',
};

const PRECIP_WMO_CODES = new Set([
  51, 53, 55, 56, 57,
  61, 63, 65, 66, 67,
  71, 73, 75, 77,
  80, 81, 82, 85, 86,
  95, 96, 99,
]);

export function isPrecipWmoCode(code: number | null | undefined): boolean {
  if (code == null || !Number.isFinite(code)) return false;
  return PRECIP_WMO_CODES.has(code);
}

export function describeWmo(code: number | null | undefined): WmoInfo {
  if (code == null || !Number.isFinite(code)) {
    return { ...t.wmo.noData, icon: 'overcast' };
  }
  const icon = WMO_ICON_MAP[code];
  const text = (t.wmo as Record<number, { label: string; shortLabel: string }>)[code];
  if (icon && text) {
    return { label: text.label, shortLabel: text.shortLabel, icon };
  }
  return { ...t.wmo.fallback, icon: 'overcast' };
}

/**
 * Maps real Open-Meteo WMO weather codes + isDay into the Neva hero landscape scene spec.
 * Unknown or missing codes fall back to a neutral overcast sky.
 * Night precipitation preserves precipitation type while signalling dark night palette blending.
 */
export function resolveSkyScene(code: number | null | undefined, isDay: boolean): SkySceneSpec {
  const isNight = !isDay;

  if (code == null || !Number.isFinite(code)) {
    return {
      kind: 'overcast',
      isNight,
      hasPrecipitation: false,
      hasLightning: false,
      precipEffect: 'none',
      showGlints: false,
    };
  }

  switch (code) {
    case 0:
      return {
        kind: isDay ? 'clear' : 'clear-night',
        isNight,
        hasPrecipitation: false,
        hasLightning: false,
        precipEffect: 'none',
        showGlints: true,
      };
    case 1:
    case 2:
      return {
        kind: 'partly-cloudy',
        isNight,
        hasPrecipitation: false,
        hasLightning: false,
        precipEffect: 'none',
        showGlints: true,
      };
    case 3:
      return {
        kind: 'overcast',
        isNight,
        hasPrecipitation: false,
        hasLightning: false,
        precipEffect: 'none',
        showGlints: false,
      };
    case 45:
    case 48:
      return {
        kind: 'fog',
        isNight,
        hasPrecipitation: false,
        hasLightning: false,
        precipEffect: 'none',
        showGlints: false,
      };
    case 51:
    case 53:
    case 55:
      return {
        kind: 'drizzle',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'mist',
        showGlints: false,
      };
    case 56:
    case 57:
    case 66:
    case 67:
      return {
        kind: 'sleet',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'snow',
        showGlints: false,
      };
    case 61:
    case 63:
    case 80:
      return {
        kind: 'rain',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'rain',
        showGlints: false,
      };
    case 65:
    case 81:
    case 82:
      return {
        kind: 'heavy-rain',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'rain',
        showGlints: false,
      };
    case 71:
    case 73:
    case 77:
    case 85:
      return {
        kind: 'snow',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'snow',
        showGlints: false,
      };
    case 75:
    case 86:
      return {
        kind: 'blizzard',
        isNight,
        hasPrecipitation: true,
        hasLightning: false,
        precipEffect: 'snow',
        showGlints: false,
      };
    case 95:
      return {
        kind: 'thunder',
        isNight,
        hasPrecipitation: true,
        hasLightning: true,
        precipEffect: 'rain',
        showGlints: false,
      };
    case 96:
    case 99:
      return {
        kind: 'hail',
        isNight,
        hasPrecipitation: true,
        hasLightning: true,
        precipEffect: 'hail',
        showGlints: false,
      };
    default:
      return {
        kind: 'overcast',
        isNight,
        hasPrecipitation: false,
        hasLightning: false,
        precipEffect: 'none',
        showGlints: false,
      };
  }
}
