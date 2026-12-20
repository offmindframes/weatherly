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
  | 'thunder';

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
  55: { label: 'Сильная морось', shortLabel: 'Морось', icon: 'rain' },
  56: { label: 'Замерзающая морось', shortLabel: 'Гололёд', icon: 'sleet' },
  57: { label: 'Сильная замерз. морось', shortLabel: 'Гололёд', icon: 'sleet' },
  61: { label: 'Небольшой дождь', shortLabel: 'Дождь', icon: 'rain' },
  63: { label: 'Дождь', shortLabel: 'Дождь', icon: 'rain' },
  65: { label: 'Сильный дождь', shortLabel: 'Ливень', icon: 'heavy-rain' },
  66: { label: 'Ледяной дождь', shortLabel: 'Лёд. дождь', icon: 'sleet' },
  67: { label: 'Сильный ледяной дождь', shortLabel: 'Лёд. дождь', icon: 'sleet' },
  71: { label: 'Небольшой снег', shortLabel: 'Снег', icon: 'snow' },
  73: { label: 'Снег', shortLabel: 'Снег', icon: 'snow' },
  75: { label: 'Сильный снег', shortLabel: 'Снегопад', icon: 'heavy-snow' },
  77: { label: 'Снежные зёрна', shortLabel: 'Снег', icon: 'snow' },
  80: { label: 'Небольшой ливень', shortLabel: 'Дождь', icon: 'rain' },
  81: { label: 'Ливень', shortLabel: 'Ливень', icon: 'heavy-rain' },
  82: { label: 'Сильный ливень', shortLabel: 'Ливень', icon: 'heavy-rain' },
  85: { label: 'Снегопад', shortLabel: 'Снег', icon: 'snow' },
  86: { label: 'Сильный снегопад', shortLabel: 'Снегопад', icon: 'heavy-snow' },
  95: { label: 'Гроза', shortLabel: 'Гроза', icon: 'thunder' },
  96: { label: 'Гроза с градом', shortLabel: 'Гроза', icon: 'thunder' },
  99: { label: 'Сильная гроза с градом', shortLabel: 'Гроза', icon: 'thunder' },
};

export function describeWmo(code: number | null | undefined): WmoInfo {
  if (code == null || !Number.isFinite(code)) {
    return { label: 'Нет данных', shortLabel: '—', icon: 'overcast' };
  }
  return WMO_MAP[code] ?? { label: 'Переменная облачность', shortLabel: 'Облачно', icon: 'overcast' };
}
