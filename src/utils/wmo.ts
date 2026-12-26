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

const WMO_MAP: Record<number, WmoInfo> = {
  0: { label: 'Ясно', shortLabel: 'Ясно', icon: 'clear' },
  1: { label: 'Преимущественно ясно', shortLabel: 'Малообл.', icon: 'partly-cloudy' },
  2: { label: 'Переменная облачность', shortLabel: 'Облачно', icon: 'partly-cloudy' },
  3: { label: 'Пасмурно', shortLabel: 'Пасмурно', icon: 'overcast' },
  45: { label: 'Туман', shortLabel: 'Туман', icon: 'fog' },
  48: { label: 'Изморозь и туман', shortLabel: 'Туман', icon: 'fog' },
  51: { label: 'Лёгкая морось', shortLabel: 'Морось', icon: 'drizzle' },
  53: { label: 'Морось', shortLabel: 'Морось', icon: 'drizzle' },
  55: { label: 'Сильная морось', shortLabel: 'Морось', icon: 'drizzle' },
  56: { label: 'Замерзающая морось', shortLabel: 'Гололёд', icon: 'sleet' },
  57: { label: 'Сильная замерз. морось', shortLabel: 'Гололёд', icon: 'sleet' },
  61: { label: 'Небольшой дождь', shortLabel: 'Дождь', icon: 'rain' },
  63: { label: 'Дождь', shortLabel: 'Дождь', icon: 'rain' },
  65: { label: 'Сильный дождь', shortLabel: 'Ливень', icon: 'heavy-rain' },
  66: { label: 'Ледяной дождь', shortLabel: 'Лёд. дождь', icon: 'sleet' },
  67: { label: 'Сильный ледяной дождь', shortLabel: 'Лёд. дождь', icon: 'sleet' },
  71: { label: 'Небольшой снег', shortLabel: 'Снег', icon: 'snow' },
  73: { label: 'Снег', shortLabel: 'Снег', icon: 'snow' },
  75: { label: 'Сильный снег', shortLabel: 'Метель', icon: 'heavy-snow' },
  77: { label: 'Снежные зёрна', shortLabel: 'Снег', icon: 'snow' },
  80: { label: 'Небольшой ливень', shortLabel: 'Дождь', icon: 'rain' },
  81: { label: 'Ливень', shortLabel: 'Ливень', icon: 'heavy-rain' },
  82: { label: 'Сильный ливень', shortLabel: 'Ливень', icon: 'heavy-rain' },
  85: { label: 'Снегопад', shortLabel: 'Снег', icon: 'snow' },
  86: { label: 'Сильный снегопад', shortLabel: 'Метель', icon: 'heavy-snow' },
  95: { label: 'Гроза', shortLabel: 'Гроза', icon: 'thunder' },
  96: { label: 'Гроза с градом', shortLabel: 'Град', icon: 'hail' },
  99: { label: 'Сильная гроза с градом', shortLabel: 'Град', icon: 'hail' },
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
    return { label: 'Нет данных', shortLabel: '—', icon: 'overcast' };
  }
  return WMO_MAP[code] ?? { label: 'Переменная облачность', shortLabel: 'Облачно', icon: 'overcast' };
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
