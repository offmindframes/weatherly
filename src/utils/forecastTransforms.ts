import {
  AirQualityData,
  ArchiveAverageDay,
  DayPartKey,
  DayPartSummary,
  ForecastData,
  HourlyPoint,
  MarineData,
  UnifiedDay,
} from '../types/weather';
import { isWeekendDate } from './format';

const PART_SPECS: Array<{ key: DayPartKey; label: string; startHour: number; endHour: number; defaultIsDay: boolean }> = [
  { key: 'morning', label: 'Утром', startHour: 6, endHour: 11, defaultIsDay: true },
  { key: 'day', label: 'Днём', startHour: 12, endHour: 17, defaultIsDay: true },
  { key: 'evening', label: 'Вечером', startHour: 18, endHour: 23, defaultIsDay: false },
  { key: 'night', label: 'Ночью', startHour: 0, endHour: 5, defaultIsDay: false },
];

function finiteNums(values: Array<number | null | undefined>): number[] {
  const out: number[] = [];
  for (const v of values) {
    if (typeof v === 'number' && Number.isFinite(v)) out.push(v);
  }
  return out;
}

function avgOrNull(values: Array<number | null | undefined>): number | null {
  const nums = finiteNums(values);
  if (nums.length === 0) return null;
  return nums.reduce((acc, v) => acc + v, 0) / nums.length;
}

function sumOrNull(values: Array<number | null | undefined>): number | null {
  const nums = finiteNums(values);
  if (nums.length === 0) return null;
  return nums.reduce((acc, v) => acc + v, 0);
}

function maxOrNull(values: Array<number | null | undefined>): number | null {
  const nums = finiteNums(values);
  if (nums.length === 0) return null;
  return Math.max(...nums);
}

function minOrNull(values: Array<number | null | undefined>): number | null {
  const nums = finiteNums(values);
  if (nums.length === 0) return null;
  return Math.min(...nums);
}

function dominantCode(codes: Array<number | null | undefined>): number | null {
  const valid = finiteNums(codes);
  if (valid.length === 0) return null;
  // Prefer precipitation/storm codes when they appear noticeably, otherwise most frequent
  const counts = new Map<number, number>();
  let worst = valid[0];
  for (const c of valid) {
    counts.set(c, (counts.get(c) ?? 0) + 1);
    if (c > worst) worst = c;
  }
  const worstCount = counts.get(worst) ?? 0;
  if (worst >= 51 && worstCount >= Math.max(1, Math.floor(valid.length / 3))) {
    return worst;
  }
  let best = valid[0];
  let bestCount = 0;
  for (const [code, count] of counts.entries()) {
    if (count > bestCount || (count === bestCount && code > best)) {
      best = code;
      bestCount = count;
    }
  }
  return best;
}

function averageWindDirection(angles: Array<number | null | undefined>): number | null {
  const valid = finiteNums(angles);
  if (valid.length === 0) return null;
  let sinSum = 0;
  let cosSum = 0;
  for (const a of valid) {
    const rad = (a * Math.PI) / 180;
    sinSum += Math.sin(rad);
    cosSum += Math.cos(rad);
  }
  const deg = (Math.atan2(sinSum, cosSum) * 180) / Math.PI;
  return (deg + 360) % 360;
}

function resolvePartIsDay(slice: HourlyPoint[], defaultIsDay: boolean): boolean {
  let dayCount = 0;
  let nightCount = 0;
  for (const h of slice) {
    if (h.isDay === true) dayCount++;
    else if (h.isDay === false) nightCount++;
  }
  if (dayCount === 0 && nightCount === 0) return defaultIsDay;
  if (dayCount === nightCount) return defaultIsDay;
  return dayCount > nightCount;
}

function buildDayParts(hours: HourlyPoint[]): DayPartSummary[] {
  return PART_SPECS.map((spec) => {
    const slice = hours.filter((h) => {
      const hour = Number(h.time.slice(11, 13));
      return hour >= spec.startHour && hour <= spec.endHour;
    });

    if (slice.length === 0) {
      return {
        key: spec.key,
        label: spec.label,
        tempMin: null,
        tempMax: null,
        tempAvg: null,
        apparentAvg: null,
        weatherCode: null,
        isDay: spec.defaultIsDay,
        windSpeed: null,
        windGusts: null,
        windDirection: null,
        humidity: null,
        pressureMsl: null,
        precipitation: null,
        precipitationProbability: null,
        uvIndexMax: null,
      };
    }

    const humidityAvg = avgOrNull(slice.map((h) => h.humidity));

    return {
      key: spec.key,
      label: spec.label,
      tempMin: minOrNull(slice.map((h) => h.temperature)),
      tempMax: maxOrNull(slice.map((h) => h.temperature)),
      tempAvg: avgOrNull(slice.map((h) => h.temperature)),
      apparentAvg: avgOrNull(slice.map((h) => h.apparentTemperature)),
      weatherCode: dominantCode(slice.map((h) => h.weatherCode)),
      isDay: resolvePartIsDay(slice, spec.defaultIsDay),
      windSpeed: avgOrNull(slice.map((h) => h.windSpeed)),
      windGusts: maxOrNull(slice.map((h) => h.windGusts)),
      windDirection: averageWindDirection(slice.map((h) => h.windDirection)),
      humidity: humidityAvg != null ? Math.round(humidityAvg) : null,
      pressureMsl: avgOrNull(slice.map((h) => h.pressureMsl)),
      precipitation: sumOrNull(slice.map((h) => h.precipitation)),
      precipitationProbability: maxOrNull(slice.map((h) => h.precipitationProbability)),
      uvIndexMax: maxOrNull(slice.map((h) => h.uvIndex)),
    };
  });
}

export function buildUnifiedDays(
  forecast: ForecastData,
  airQuality: AirQualityData | null,
  marine: MarineData | null,
  archiveDays: ArchiveAverageDay[] | null
): UnifiedDay[] {
  const todayStr = forecast.current.time.slice(0, 10);
  const hourlyByDate = new Map<string, HourlyPoint[]>();
  for (const h of forecast.hourly) {
    const d = h.time.slice(0, 10);
    const arr = hourlyByDate.get(d);
    if (arr) arr.push(h);
    else hourlyByDate.set(d, [h]);
  }

  const days: UnifiedDay[] = forecast.daily.map((d) => {
    const hours = hourlyByDate.get(d.date) ?? [];
    const parts = buildDayParts(hours);
    const hourlyHumidityAvg = avgOrNull(hours.map((h) => h.humidity));
    const humidityMean =
      d.humidityMean ?? (hourlyHumidityAvg != null ? Math.round(hourlyHumidityAvg) : null);
    const pressureMean = d.pressureMean ?? avgOrNull(hours.map((h) => h.pressureMsl));

    const dayPart = parts.find((p) => p.key === 'day');
    const nightPart = parts.find((p) => p.key === 'night');
    const source = d.date < todayStr ? 'past' : 'forecast';

    return {
      date: d.date,
      source,
      isToday: d.date === todayStr,
      isWeekend: isWeekendDate(d.date),
      dayTemp: d.tempMax,
      nightTemp: d.tempMin,
      apparentDay: dayPart?.apparentAvg ?? d.apparentTempMax,
      apparentNight: nightPart?.apparentAvg ?? d.apparentTempMin,
      weatherCode: d.weatherCode,
      precipitationSum: d.precipitationSum,
      precipitationProbability: d.precipitationProbabilityMax,
      pressureMsl: pressureMean,
      humidity: humidityMean,
      windSpeed: dayPart?.windSpeed ?? d.windSpeedMax,
      windGusts: d.windGustsMax,
      windDirection: dayPart?.windDirection ?? d.windDirectionDominant,
      sunrise: d.sunrise,
      sunset: d.sunset,
      daylightDuration: d.daylightDuration,
      uvIndexMax: d.uvIndexMax,
      waterTemp: marine?.dailyWaterTempByDate[d.date] ?? null,
      aqiMax: airQuality?.dailyAqiMaxByDate[d.date] ?? null,
      parts,
    };
  });

  if (archiveDays && archiveDays.length > 0) {
    const existingDates = new Set(days.map((d) => d.date));
    for (const a of archiveDays) {
      if (existingDates.has(a.date)) continue;
      days.push({
        date: a.date,
        source: 'climate-avg',
        isToday: false,
        isWeekend: isWeekendDate(a.date),
        dayTemp: a.tempMax,
        nightTemp: a.tempMin,
        apparentDay: a.tempMax,
        apparentNight: a.tempMin,
        weatherCode: a.weatherCode,
        precipitationSum: a.precipitationSum,
        precipitationProbability: null,
        pressureMsl: a.pressureMean,
        humidity: a.humidityMean,
        windSpeed: a.windSpeedMax,
        windGusts: null,
        windDirection: null,
        sunrise: null,
        sunset: null,
        daylightDuration: null,
        uvIndexMax: null,
        waterTemp: null,
        aqiMax: null,
        parts: [],
        yearsSampled: a.yearsSampled,
      });
    }
  }

  return days.sort((a, b) => a.date.localeCompare(b.date));
}
