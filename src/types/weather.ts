export type ThemeMode = 'dark' | 'light';
export type TempUnit = 'c' | 'f';
export type WindUnit = 'ms' | 'kmh';
export type PressureUnit = 'mmhg' | 'hpa';

export type ViewId = 'home' | 'map' | 'ten-day' | 'thirty-day' | 'uv' | 'settings';

export type MapLayerId =
  | 'precipitation'
  | 'temperature'
  | 'wind'
  | 'pressure'
  | 'snow_depth';

export interface City {
  id: string;
  name: string;
  region?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface ModuleToggles {
  // Navigation tabs
  tabMap: boolean;
  tabTenDay: boolean;
  tabThirtyDay: boolean;
  tabUv: boolean;

  // Home sections
  homeMiniMap: boolean;
  homeHourly: boolean;
  homeWellness: boolean;
  homeTenDayChart: boolean;
  homeTodayCard: boolean;

  // Table columns / popover & card metrics
  showDescription: boolean;
  showFeelsLike: boolean;
  showWind: boolean;
  showWindGusts: boolean;
  showHumidity: boolean;
  showPressure: boolean;
  showPrecipitation: boolean;
  showDaylight: boolean;
  showWaterTemp: boolean;
  showMoonPhase: boolean;
  showUvIndex: boolean;
  showAirQuality: boolean;

  // Conditional behavior & optional features
  hideUvOnHomeWhenLow: boolean;
  enableGeolocation: boolean;
}

export interface AppSettings {
  theme: ThemeMode;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  pressureUnit: PressureUnit;
  toggles: ModuleToggles;
}

export interface CurrentWeather {
  time: string;
  intervalSeconds: number | null;
  temperature: number | null;
  apparentTemperature: number | null;
  humidity: number | null;
  pressureMsl: number | null;
  precipitation: number | null;
  rain: number | null;
  snowfall: number | null;
  weatherCode: number | null;
  isDay: boolean;
  windSpeed: number | null;
  windDirection: number | null;
  windGusts: number | null;
  cloudCover: number | null;
  uvIndex: number | null;
}

export interface HourlyPoint {
  time: string;
  temperature: number | null;
  apparentTemperature: number | null;
  humidity: number | null;
  pressureMsl: number | null;
  precipitation: number | null;
  precipitationProbability: number | null;
  weatherCode: number | null;
  isDay: boolean | null;
  windSpeed: number | null;
  windDirection: number | null;
  windGusts: number | null;
  uvIndex: number | null;
}

export interface DailyRaw {
  date: string;
  weatherCode: number | null;
  tempMax: number;
  tempMin: number;
  apparentTempMax: number | null;
  apparentTempMin: number | null;
  sunrise: string | null;
  sunset: string | null;
  daylightDuration: number | null;
  precipitationSum: number | null;
  precipitationProbabilityMax: number | null;
  uvIndexMax: number | null;
  windSpeedMax: number | null;
  windGustsMax: number | null;
  windDirectionDominant: number | null;
  pressureMean: number | null;
  humidityMean: number | null;
}

export interface ForecastData {
  timezone: string;
  timezoneAbbreviation: string;
  utcOffsetSeconds: number;
  fetchedAt: number;
  current: CurrentWeather;
  hourly: HourlyPoint[];
  daily: DailyRaw[];
}

export interface AirQualityData {
  fetchedAt: number;
  currentAqi: number | null;
  pm25: number | null;
  pm10: number | null;
  hourlyAqiByTime: Record<string, number>;
  dailyAqiMaxByDate: Record<string, number>;
}

export interface MarineData {
  fetchedAt: number;
  available: boolean;
  currentWaterTemp: number | null;
  dailyWaterTempByDate: Record<string, number>;
}

export interface ArchiveAverageDay {
  monthDay: string; // MM-DD
  date: string; // YYYY-MM-DD (projected onto target future date)
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  weatherCode: number;
  windSpeedMax: number;
  pressureMean: number | null;
  humidityMean: number | null;
  yearsSampled: number;
}

export type DayPartKey = 'morning' | 'day' | 'evening' | 'night';

export interface DayPartSummary {
  key: DayPartKey;
  label: string;
  tempMin: number | null;
  tempMax: number | null;
  tempAvg: number | null;
  apparentAvg: number | null;
  weatherCode: number | null;
  isDay: boolean;
  windSpeed: number | null;
  windGusts: number | null;
  windDirection: number | null;
  humidity: number | null;
  pressureMsl: number | null;
  precipitation: number | null;
  precipitationProbability: number | null;
}

export type DaySourceKind = 'past' | 'forecast' | 'climate-avg';

export interface UnifiedDay {
  date: string;
  source: DaySourceKind;
  isToday: boolean;
  isWeekend: boolean;
  dayTemp: number;
  nightTemp: number;
  apparentDay: number | null;
  apparentNight: number | null;
  weatherCode: number | null;
  precipitationSum: number | null;
  precipitationProbability: number | null;
  pressureMsl: number | null;
  humidity: number | null;
  windSpeed: number | null;
  windGusts: number | null;
  windDirection: number | null;
  sunrise: string | null;
  sunset: string | null;
  daylightDuration: number | null;
  uvIndexMax: number | null;
  waterTemp: number | null;
  aqiMax: number | null;
  parts: DayPartSummary[];
  yearsSampled?: number;
}

export interface CityPinWeather {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  temperature: number;
  weatherCode: number | null;
  isDay: boolean;
}

export interface CityPinSnapshot {
  temperature: number;
  weatherCode: number | null;
  isDay: boolean;
}

export interface CityPinSeries {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  current: CityPinSnapshot | null;
  hourlyByUtcHour: Record<string, CityPinSnapshot>;
}
