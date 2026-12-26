import { PressureUnit, TempUnit, WindUnit } from '../types/weather';

const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const WEEKDAYS_FULL = [
  'Воскресенье',
  'Понедельник',
  'Вторник',
  'Среда',
  'Четверг',
  'Пятница',
  'Суббота',
];
const MONTHS_GEN = [
  'января',
  'февраля',
  'марта',
  'апреля',
  'мая',
  'июня',
  'июля',
  'августа',
  'сентября',
  'октября',
  'ноября',
  'декабря',
];
const MONTHS_SHORT = [
  'янв',
  'фев',
  'мар',
  'апр',
  'мая',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

export function parseIsoDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isWeekendDate(dateStr: string): boolean {
  const day = parseIsoDate(dateStr).getDay();
  return day === 0 || day === 6;
}

export function formatWeekdayShort(dateStr: string): string {
  return WEEKDAYS_SHORT[parseIsoDate(dateStr).getDay()];
}

export function formatWeekdayFull(dateStr: string): string {
  return WEEKDAYS_FULL[parseIsoDate(dateStr).getDay()];
}

export function formatDayMonthShort(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`;
}

export function formatDayMonthFull(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
}

export function formatDayWithWeekday(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  const wd = WEEKDAYS_SHORT[d.getDay()].toLowerCase();
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}, ${wd}`;
}

export function formatRelativeDayLabel(dateStr: string, todayStr: string): string {
  const target = parseIsoDate(dateStr).getTime();
  const today = parseIsoDate(todayStr).getTime();
  const diffDays = Math.round((target - today) / 86_400_000);
  if (diffDays === -1) return 'Вчера';
  if (diffDays === 0) return 'Сегодня';
  if (diffDays === 1) return 'Завтра';
  const d = parseIsoDate(dateStr);
  return `${WEEKDAYS_SHORT[d.getDay()]}, ${d.getDate()}`;
}

export function formatHourFromIso(iso: string | null): string {
  if (!iso) return '—';
  const match = iso.match(/T(\d{2}:\d{2})/);
  return match ? match[1] : iso.slice(11, 16) || '—';
}

export type PolarDaylightState = 'polar-night' | 'polar-day' | 'normal';

export function getPolarDaylightState(
  durationSeconds: number | null | undefined
): PolarDaylightState {
  if (durationSeconds == null || !Number.isFinite(durationSeconds)) return 'normal';
  if (durationSeconds < 60) return 'polar-night';
  if (durationSeconds >= 23 * 3600 + 59 * 60) return 'polar-day';
  return 'normal';
}

export function formatDuration(seconds: number | null): string {
  if (seconds == null || !Number.isFinite(seconds)) return '—';
  const polar = getPolarDaylightState(seconds);
  if (polar === 'polar-night') return 'Полярная ночь';
  if (polar === 'polar-day') return 'Полярный день';
  const totalMin = Math.max(0, Math.round(seconds / 60));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h} ч ${String(m).padStart(2, '0')} мин`;
}

export function formatDaylightSubLabel(
  sunrise: string | null,
  sunset: string | null,
  durationSeconds: number | null
): string {
  const polar = getPolarDaylightState(durationSeconds);
  if (polar === 'polar-night') return 'Солнце не восходит';
  if (polar === 'polar-day') return 'Солнце не заходит';
  return `${formatHourFromIso(sunrise)} — ${formatHourFromIso(sunset)}`;
}

export function convertTemp(tempC: number, unit: TempUnit): number {
  return unit === 'f' ? (tempC * 9) / 5 + 32 : tempC;
}

export function formatTemp(tempC: number | null | undefined, unit: TempUnit, withSign = true): string {
  if (tempC == null || !Number.isFinite(tempC)) return '—';
  const v = Math.round(convertTemp(tempC, unit));
  if (v === 0) return '0°';
  if (withSign && v > 0) return `+${v}°`;
  if (v < 0) return `−${Math.abs(v)}°`;
  return `${v}°`;
}

export function formatWind(speedMs: number | null | undefined, unit: WindUnit): string {
  if (speedMs == null || !Number.isFinite(speedMs)) return '—';
  if (unit === 'kmh') {
    return `${Math.round(speedMs * 3.6)} км/ч`;
  }
  const rounded = speedMs < 10 ? Math.round(speedMs * 10) / 10 : Math.round(speedMs);
  return `${String(rounded).replace('.', ',')} м/с`;
}

export function formatWindNumber(speedMs: number | null | undefined, unit: WindUnit): string {
  if (speedMs == null || !Number.isFinite(speedMs)) return '—';
  if (unit === 'kmh') return String(Math.round(speedMs * 3.6));
  const rounded = speedMs < 10 ? Math.round(speedMs * 10) / 10 : Math.round(speedMs);
  return String(rounded).replace('.', ',');
}

export function windUnitLabel(unit: WindUnit): string {
  return unit === 'kmh' ? 'км/ч' : 'м/с';
}

export function convertPressure(hpa: number, unit: PressureUnit): number {
  return unit === 'mmhg' ? hpa * 0.750061683 : hpa;
}

export function formatPressure(hpa: number | null | undefined, unit: PressureUnit): string {
  if (hpa == null || !Number.isFinite(hpa)) return '—';
  const v = Math.round(convertPressure(hpa, unit));
  return unit === 'mmhg' ? `${v} мм рт. ст.` : `${v} гПа`;
}

export function formatPressureShort(hpa: number | null | undefined, unit: PressureUnit): string {
  if (hpa == null || !Number.isFinite(hpa)) return '—';
  const v = Math.round(convertPressure(hpa, unit));
  return unit === 'mmhg' ? `${v}` : `${v}`;
}

export function pressureUnitLabel(unit: PressureUnit): string {
  return unit === 'mmhg' ? 'мм рт. ст.' : 'гПа';
}

const COMPASS_RU = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

export function windDirectionLabel(deg: number | null | undefined): string {
  if (deg == null || !Number.isFinite(deg)) return '';
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return COMPASS_RU[idx];
}

export function formatPercent(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—';
  return `${Math.round(val)}%`;
}

export function formatPrecip(mm: number | null | undefined): string {
  if (mm == null || !Number.isFinite(mm)) return '—';
  if (mm <= 0) return '0 мм';
  const v = mm < 10 ? Math.round(mm * 10) / 10 : Math.round(mm);
  return `${String(v).replace('.', ',')} мм`;
}

export function formatCurrentPrecipLabel(
  mm: number | null | undefined,
  intervalSeconds: number | null | undefined
): string | null {
  if (mm == null || !Number.isFinite(mm) || mm <= 0) return null;
  const amount = formatPrecip(mm);
  if (intervalSeconds === 3600) {
    return `Осадки: ${amount}/ч`;
  }
  if (intervalSeconds != null && Number.isFinite(intervalSeconds) && intervalSeconds > 0) {
    if (intervalSeconds < 3600) {
      const mins = Math.max(1, Math.round(intervalSeconds / 60));
      return `Осадки за ${mins} мин: ${amount}`;
    }
    if (intervalSeconds % 3600 === 0) {
      return `Осадки за ${intervalSeconds / 3600} ч: ${amount}`;
    }
  }
  return `Осадки: ${amount}`;
}

const ruPlural = new Intl.PluralRules('ru');

export function formatDaysCountRu(n: number): string {
  const form = ruPlural.select(Math.abs(n));
  if (form === 'one') return `${n} день`;
  if (form === 'few') return `${n} дня`;
  return `${n} дней`;
}

export function aqiLabel(aqi: number): { label: string; color: string } {
  if (aqi <= 20) return { label: 'Отличный', color: '#38c172' };
  if (aqi <= 40) return { label: 'Хороший', color: '#8dd33f' };
  if (aqi <= 60) return { label: 'Умеренный', color: '#f5b82e' };
  if (aqi <= 80) return { label: 'Плохой', color: '#f27830' };
  if (aqi <= 100) return { label: 'Очень плохой', color: '#e64545' };
  return { label: 'Опасный', color: '#9c4dff' };
}
