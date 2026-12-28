export type ResolvedTheme = 'dark' | 'light';
export type ThemeMode = 'system' | ResolvedTheme;
export type TempUnit = 'c' | 'f';
export type WindUnit = 'ms' | 'kmh';
export type PressureUnit = 'mmhg' | 'hpa';
export type MiniMapPosition = 'below-hourly' | 'below-hero' | 'auto';
export type LanguageCode =
  | 'ru'
  | 'en'
  | 'de'
  | 'fr'
  | 'es'
  | 'it'
  | 'pt'
  | 'pl'
  | 'tr'
  | 'zh-CN'
  | 'zh-TW'
  | 'ja'
  | 'ko'
  | 'vi'
  | 'th'
  | 'id'
  | 'hi'
  | 'bn';

export type ViewId = 'home' | 'map' | 'thirty-day' | 'uv' | 'settings';

export type MapLayerId =
  | 'precipitation'
  | 'temperature'
  | 'wind'
  | 'pressure'
  | 'snow_depth'
  | 'air_quality';

export interface City {
  id: string;
  name: string;
  district?: string;
  region?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  nameLang?: LanguageCode;
}

export interface ModuleToggles {
  // Navigation tabs
  tabMap: boolean;
  tabThirtyDay: boolean;
  tabUv: boolean;

  // Home sections
  homeMiniMap: boolean;
  homeHourly: boolean;
  homeWellness: boolean;
  homeTenDayChart: boolean;
  homeDayCards: boolean;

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

  // Map layers
  mapLayerPrecipitation: boolean;
  mapLayerTemperature: boolean;
  mapLayerWind: boolean;
  mapLayerPressure: boolean;
  mapLayerSnowDepth: boolean;
  mapLayerAirQuality: boolean;

  // Map controls
  mapZoomButtons: boolean;
  mapLeftHand: boolean;

  // Conditional behavior & optional features
  hideUvOnHomeWhenLow: boolean;
  enableGeolocation: boolean;
  weatherAnimations: boolean;
}

export interface AppSettings {
  theme: ThemeMode;
  language: LanguageCode;
  tempUnit: TempUnit;
  windUnit: WindUnit;
  pressureUnit: PressureUnit;
  miniMapPosition: MiniMapPosition;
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
  fromCache?: boolean;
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
  uvIndexMax: number | null;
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
