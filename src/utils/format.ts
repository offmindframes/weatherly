import { fmt, t } from '../i18n';
import { PressureUnit, TempUnit, WindUnit } from '../types/weather';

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
  return t.dates.weekdaysShort[parseIsoDate(dateStr).getDay()];
}

export function formatWeekdayFull(dateStr: string): string {
  return t.dates.weekdaysFull[parseIsoDate(dateStr).getDay()];
}

export function formatDayMonthShort(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  return fmt(t.dates.dayMonthShort, {
    day: d.getDate(),
    month: t.dates.monthsShort[d.getMonth()],
  });
}

export function formatDayMonthFull(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  return fmt(t.dates.dayMonthFull, {
    day: d.getDate(),
    month: t.dates.monthsGenitive[d.getMonth()],
  });
}

export function formatDayWithWeekday(dateStr: string): string {
  const d = parseIsoDate(dateStr);
  const rawWd = t.dates.weekdaysShort[d.getDay()];
  const wd = t.locale.startsWith('ru') ? rawWd.toLowerCase() : rawWd;
  const dayMonth = formatDayMonthFull(dateStr);
  return fmt(t.dates.dayWithWeekday, { dayMonth, wd });
}

export function formatRelativeDayLabel(dateStr: string, todayStr: string): string {
  const target = parseIsoDate(dateStr).getTime();
  const today = parseIsoDate(todayStr).getTime();
  const diffDays = Math.round((target - today) / 86_400_000);
  if (diffDays === -1) return t.common.yesterday;
  if (diffDays === 0) return t.common.today;
  if (diffDays === 1) return t.common.tomorrow;
  const d = parseIsoDate(dateStr);
  return fmt(t.dates.relativeDay, {
    wd: t.dates.weekdaysShort[d.getDay()],
    day: d.getDate(),
  });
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
  if (polar === 'polar-night') return t.dates.polarNight;
  if (polar === 'polar-day') return t.dates.polarDay;
  const totalMin = Math.max(0, Math.round(seconds / 60));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return fmt(t.dates.durationHoursMin, { h, m: String(m).padStart(2, '0') });
}

export function formatDaylightSubLabel(
  sunrise: string | null,
  sunset: string | null,
  durationSeconds: number | null
): string {
  const polar = getPolarDaylightState(durationSeconds);
  if (polar === 'polar-night') return t.dates.sunNeverRises;
  if (polar === 'polar-day') return t.dates.sunNeverSets;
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

export function formatDecimal(val: number): string {
  return String(val).replace('.', t.decimalSep);
}

export function formatWind(speedMs: number | null | undefined, unit: WindUnit): string {
  if (speedMs == null || !Number.isFinite(speedMs)) return '—';
  if (unit === 'kmh') {
    return `${Math.round(speedMs * 3.6)} ${t.units.windKmh}`;
  }
  const rounded = speedMs < 10 ? Math.round(speedMs * 10) / 10 : Math.round(speedMs);
  return `${formatDecimal(rounded)} ${t.units.windMs}`;
}

export function formatWindNumber(speedMs: number | null | undefined, unit: WindUnit): string {
  if (speedMs == null || !Number.isFinite(speedMs)) return '—';
  if (unit === 'kmh') return String(Math.round(speedMs * 3.6));
  const rounded = speedMs < 10 ? Math.round(speedMs * 10) / 10 : Math.round(speedMs);
  return formatDecimal(rounded);
}

export function windUnitLabel(unit: WindUnit): string {
  return unit === 'kmh' ? t.units.windKmh : t.units.windMs;
}

export function convertPressure(hpa: number, unit: PressureUnit): number {
  return unit === 'mmhg' ? hpa * 0.750061683 : hpa;
}

export function formatPressure(hpa: number | null | undefined, unit: PressureUnit): string {
  if (hpa == null || !Number.isFinite(hpa)) return '—';
  const v = Math.round(convertPressure(hpa, unit));
  return `${v} ${pressureUnitLabel(unit)}`;
}

export function formatPressureShort(hpa: number | null | undefined, unit: PressureUnit): string {
  if (hpa == null || !Number.isFinite(hpa)) return '—';
  const v = Math.round(convertPressure(hpa, unit));
  return `${v}`;
}

export function pressureUnitLabel(unit: PressureUnit): string {
  return unit === 'mmhg' ? t.units.pressureMmhg : t.units.pressureHpa;
}

export function windDirectionLabel(deg: number | null | undefined): string {
  if (deg == null || !Number.isFinite(deg)) return '';
  const idx = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return t.units.compass[idx];
}

export function formatPercent(val: number | null | undefined): string {
  if (val == null || !Number.isFinite(val)) return '—';
  return `${Math.round(val)}%`;
}

export function formatPrecip(mm: number | null | undefined): string {
  if (mm == null || !Number.isFinite(mm)) return '—';
  if (mm <= 0) return `0 ${t.units.precipMm}`;
  const v = mm < 10 ? Math.round(mm * 10) / 10 : Math.round(mm);
  return `${formatDecimal(v)} ${t.units.precipMm}`;
}

export function formatCurrentPrecipLabel(
  mm: number | null | undefined,
  intervalSeconds: number | null | undefined
): string | null {
  if (mm == null || !Number.isFinite(mm) || mm <= 0) return null;
  const amount = formatPrecip(mm);
  if (intervalSeconds === 3600) {
    return fmt(t.home.hints.currentPrecipPerHour, { amount });
  }
  if (intervalSeconds != null && Number.isFinite(intervalSeconds) && intervalSeconds > 0) {
    if (intervalSeconds < 3600) {
      const mins = Math.max(1, Math.round(intervalSeconds / 60));
      return fmt(t.home.hints.currentPrecipMins, { mins, amount });
    }
    if (intervalSeconds % 3600 === 0) {
      return fmt(t.home.hints.currentPrecipHours, { hours: intervalSeconds / 3600, amount });
    }
  }
  return fmt(t.home.hints.currentPrecip, { amount });
}

const pluralRulesCache = new Map<string, Intl.PluralRules>();

function getPluralRules(locale: string): Intl.PluralRules {
  let pr = pluralRulesCache.get(locale);
  if (!pr) {
    pr = new Intl.PluralRules(locale);
    pluralRulesCache.set(locale, pr);
  }
  return pr;
}

export function formatDaysCountRu(n: number): string {
  const form = getPluralRules(t.locale).select(Math.abs(n));
  if (form === 'one') return fmt(t.dates.daysPlural.one, { n });
  if (form === 'few') return fmt(t.dates.daysPlural.few, { n });
  return fmt(t.dates.daysPlural.many, { n });
}

export function aqiLabel(aqi: number): { label: string; color: string } {
  if (aqi <= 20) return { label: t.aqi.excellent, color: '#38c172' };
  if (aqi <= 40) return { label: t.aqi.good, color: '#8dd33f' };
  if (aqi <= 60) return { label: t.aqi.moderate, color: '#f5b82e' };
  if (aqi <= 80) return { label: t.aqi.poor, color: '#f27830' };
  if (aqi <= 100) return { label: t.aqi.veryPoor, color: '#e64545' };
  return { label: t.aqi.hazardous, color: '#9c4dff' };
}
