import { detectSystemLanguage, isLanguageCode } from '../i18n/languages';
import { AppSettings, City, LanguageCode, MiniMapPosition, ModuleToggles, ResolvedTheme, ThemeMode } from '../types/weather';

const SETTINGS_KEY = 'weatherly.settings.v1';
const FAVORITES_KEY = 'weatherly.favorites.v1';
const ACTIVE_CITY_KEY = 'weatherly.activeCity.v1';
const CACHE_KEY_PREFIX = 'weatherly.cache.';

const LEGACY_CITY_IDS: Record<string, string> = {
  'spb-498817': 'om-498817',
  'msk-524901': 'om-524901',
  'kzn-551487': 'om-551487',
};

export const DEFAULT_TOGGLES: ModuleToggles = {
  tabMap: true,
  tabThirtyDay: true,
  tabUv: true,

  homeMiniMap: true,
  homeHourly: true,
  homeWellness: true,
  homeTenDayChart: true,
  homeDayCards: true,

  showDescription: true,
  showFeelsLike: true,
  showWind: true,
  showWindGusts: true,
  showHumidity: true,
  showPressure: true,
  showPrecipitation: true,
  showDaylight: true,
  showWaterTemp: false,
  showMoonPhase: false,
  showUvIndex: true,
  showAirQuality: true,

  mapLayerPrecipitation: true,
  mapLayerTemperature: true,
  mapLayerWind: true,
  mapLayerPressure: true,
  mapLayerSnowDepth: true,
  mapLayerAirQuality: true,

  mapZoomButtons: true,
  mapLeftHand: false,

  hideUvOnHomeWhenLow: false,
  enableGeolocation: true,
  weatherAnimations: true,
};

export function getSystemDefaultTheme(): ResolvedTheme {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
}

export function resolveTheme(theme: ThemeMode, systemTheme: ResolvedTheme): ResolvedTheme {
  return theme === 'system' ? systemTheme : theme;
}

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  language: 'en',
  tempUnit: 'c',
  windUnit: 'ms',
  pressureUnit: 'mmhg',
  miniMapPosition: 'below-hourly',
  toggles: DEFAULT_TOGGLES,
};

export function createDefaultSettings(language?: LanguageCode): AppSettings {
  return {
    ...DEFAULT_SETTINGS,
    theme: 'system',
    language: language ?? detectSystemLanguage(),
    toggles: { ...DEFAULT_TOGGLES },
  };
}

export const DEFAULT_CITIES: City[] = [
  {
    id: 'om-498817',
    name: 'Санкт-Петербург',
    region: 'Санкт-Петербург',
    country: 'Россия',
    latitude: 59.9386,
    longitude: 30.3141,
    timezone: 'Europe/Moscow',
  },
  {
    id: 'om-524901',
    name: 'Москва',
    region: 'Москва',
    country: 'Россия',
    latitude: 55.7522,
    longitude: 37.6156,
    timezone: 'Europe/Moscow',
  },
  {
    id: 'om-551487',
    name: 'Казань',
    region: 'Республика Татарстан',
    country: 'Россия',
    latitude: 55.7887,
    longitude: 49.1221,
    timezone: 'Europe/Moscow',
  },
];

export const ONBOARDING_CITIES: City[] = [
  DEFAULT_CITIES[1], // Москва
  DEFAULT_CITIES[0], // Санкт-Петербург
  DEFAULT_CITIES[2], // Казань
  {
    id: 'om-1496747',
    name: 'Новосибирск',
    region: 'Новосибирская область',
    country: 'Россия',
    latitude: 55.0415,
    longitude: 82.9346,
    timezone: 'Asia/Novosibirsk',
  },
  {
    id: 'om-1486209',
    name: 'Екатеринбург',
    region: 'Свердловская область',
    country: 'Россия',
    latitude: 56.8519,
    longitude: 60.6122,
    timezone: 'Asia/Yekaterinburg',
  },
  {
    id: 'om-491422',
    name: 'Сочи',
    region: 'Краснодарский край',
    country: 'Россия',
    latitude: 43.5992,
    longitude: 39.7257,
    timezone: 'Europe/Moscow',
  },
];

const ONBOARDING_CITIES_BY_LANG: Record<LanguageCode, City[]> = {
  ru: ONBOARDING_CITIES,
  en: [
    { id: 'om-2643743', name: 'London', region: 'England', country: 'United Kingdom', latitude: 51.5085, longitude: -0.1257, timezone: 'Europe/London' },
    { id: 'om-5128581', name: 'New York', region: 'New York', country: 'United States', latitude: 40.7143, longitude: -74.006, timezone: 'America/New_York' },
    { id: 'om-1850147', name: 'Tokyo', region: 'Tokyo', country: 'Japan', latitude: 35.6895, longitude: 139.6917, timezone: 'Asia/Tokyo' },
    { id: 'om-2988507', name: 'Paris', region: 'Île-de-France', country: 'France', latitude: 48.8534, longitude: 2.3488, timezone: 'Europe/Paris' },
    { id: 'om-2147714', name: 'Sydney', region: 'New South Wales', country: 'Australia', latitude: -33.8679, longitude: 151.2073, timezone: 'Australia/Sydney' },
    { id: 'om-6167865', name: 'Toronto', region: 'Ontario', country: 'Canada', latitude: 43.7001, longitude: -79.4163, timezone: 'America/Toronto' },
  ],
  de: [
    { id: 'om-2950159', name: 'Berlin', region: 'Berlin', country: 'Deutschland', latitude: 52.5244, longitude: 13.4105, timezone: 'Europe/Berlin' },
    { id: 'om-2867714', name: 'München', region: 'Bayern', country: 'Deutschland', latitude: 48.1374, longitude: 11.5755, timezone: 'Europe/Berlin' },
    { id: 'om-2911298', name: 'Hamburg', region: 'Hamburg', country: 'Deutschland', latitude: 53.5507, longitude: 9.993, timezone: 'Europe/Berlin' },
    { id: 'om-2761369', name: 'Wien', region: 'Wien', country: 'Österreich', latitude: 48.2085, longitude: 16.3721, timezone: 'Europe/Vienna' },
    { id: 'om-2657896', name: 'Zürich', region: 'Zürich', country: 'Schweiz', latitude: 47.3667, longitude: 8.55, timezone: 'Europe/Zurich' },
    { id: 'om-2925533', name: 'Frankfurt', region: 'Hessen', country: 'Deutschland', latitude: 50.1155, longitude: 8.6842, timezone: 'Europe/Berlin' },
  ],
  fr: [
    { id: 'om-2988507', name: 'Paris', region: 'Île-de-France', country: 'France', latitude: 48.8534, longitude: 2.3488, timezone: 'Europe/Paris' },
    { id: 'om-2996944', name: 'Lyon', region: 'Auvergne-Rhône-Alpes', country: 'France', latitude: 45.7485, longitude: 4.8467, timezone: 'Europe/Paris' },
    { id: 'om-2995469', name: 'Marseille', region: 'Provence-Alpes-Côte d’Azur', country: 'France', latitude: 43.297, longitude: 5.3811, timezone: 'Europe/Paris' },
    { id: 'om-6077243', name: 'Montréal', region: 'Québec', country: 'Canada', latitude: 45.5088, longitude: -73.5878, timezone: 'America/Toronto' },
    { id: 'om-2800866', name: 'Bruxelles', region: 'Bruxelles-Capitale', country: 'Belgique', latitude: 50.8505, longitude: 4.3488, timezone: 'Europe/Brussels' },
    { id: 'om-2660646', name: 'Genève', region: 'Genève', country: 'Suisse', latitude: 46.2022, longitude: 6.1457, timezone: 'Europe/Zurich' },
  ],
  es: [
    { id: 'om-3117735', name: 'Madrid', region: 'Comunidad de Madrid', country: 'España', latitude: 40.4165, longitude: -3.7026, timezone: 'Europe/Madrid' },
    { id: 'om-3128760', name: 'Barcelona', region: 'Cataluña', country: 'España', latitude: 41.3888, longitude: 2.159, timezone: 'Europe/Madrid' },
    { id: 'om-3530597', name: 'Ciudad de México', region: 'Ciudad de México', country: 'México', latitude: 19.4285, longitude: -99.1277, timezone: 'America/Mexico_City' },
    { id: 'om-3435910', name: 'Buenos Aires', region: 'Buenos Aires', country: 'Argentina', latitude: -34.6132, longitude: -58.3772, timezone: 'America/Argentina/Buenos_Aires' },
    { id: 'om-3688689', name: 'Bogotá', region: 'Bogotá D.C.', country: 'Colombia', latitude: 4.6097, longitude: -74.0818, timezone: 'America/Bogota' },
    { id: 'om-3871336', name: 'Santiago', region: 'Región Metropolitana', country: 'Chile', latitude: -33.4569, longitude: -70.6483, timezone: 'America/Santiago' },
  ],
  it: [
    { id: 'om-3169070', name: 'Roma', region: 'Lazio', country: 'Italia', latitude: 41.8919, longitude: 12.5113, timezone: 'Europe/Rome' },
    { id: 'om-3173435', name: 'Milano', region: 'Lombardia', country: 'Italia', latitude: 45.4643, longitude: 9.1895, timezone: 'Europe/Rome' },
    { id: 'om-3172394', name: 'Napoli', region: 'Campania', country: 'Italia', latitude: 40.8522, longitude: 14.2681, timezone: 'Europe/Rome' },
    { id: 'om-3165524', name: 'Torino', region: 'Piemonte', country: 'Italia', latitude: 45.0705, longitude: 7.6868, timezone: 'Europe/Rome' },
    { id: 'om-3176959', name: 'Firenze', region: 'Toscana', country: 'Italia', latitude: 43.7793, longitude: 11.2463, timezone: 'Europe/Rome' },
    { id: 'om-3164603', name: 'Venezia', region: 'Veneto', country: 'Italia', latitude: 45.4371, longitude: 12.3327, timezone: 'Europe/Rome' },
  ],
  pt: [
    { id: 'om-3448439', name: 'São Paulo', region: 'São Paulo', country: 'Brasil', latitude: -23.5475, longitude: -46.6361, timezone: 'America/Sao_Paulo' },
    { id: 'om-3451190', name: 'Rio de Janeiro', region: 'Rio de Janeiro', country: 'Brasil', latitude: -22.9064, longitude: -43.1822, timezone: 'America/Sao_Paulo' },
    { id: 'om-2267057', name: 'Lisboa', region: 'Lisboa', country: 'Portugal', latitude: 38.7167, longitude: -9.1333, timezone: 'Europe/Lisbon' },
    { id: 'om-2735943', name: 'Porto', region: 'Porto', country: 'Portugal', latitude: 41.1496, longitude: -8.611, timezone: 'Europe/Lisbon' },
    { id: 'om-3469058', name: 'Brasília', region: 'Distrito Federal', country: 'Brasil', latitude: -15.7797, longitude: -47.9297, timezone: 'America/Sao_Paulo' },
    { id: 'om-3464975', name: 'Curitiba', region: 'Paraná', country: 'Brasil', latitude: -25.4278, longitude: -49.2731, timezone: 'America/Sao_Paulo' },
  ],
  pl: [
    { id: 'om-756135', name: 'Warszawa', region: 'Mazowieckie', country: 'Polska', latitude: 52.2298, longitude: 21.0118, timezone: 'Europe/Warsaw' },
    { id: 'om-3094802', name: 'Kraków', region: 'Małopolskie', country: 'Polska', latitude: 50.0614, longitude: 19.9366, timezone: 'Europe/Warsaw' },
    { id: 'om-3099434', name: 'Gdańsk', region: 'Pomorskie', country: 'Polska', latitude: 54.3521, longitude: 18.6464, timezone: 'Europe/Warsaw' },
    { id: 'om-3081368', name: 'Wrocław', region: 'Dolnośląskie', country: 'Polska', latitude: 51.1, longitude: 17.0333, timezone: 'Europe/Warsaw' },
    { id: 'om-3088171', name: 'Poznań', region: 'Wielkopolskie', country: 'Polska', latitude: 52.4069, longitude: 16.9299, timezone: 'Europe/Warsaw' },
    { id: 'om-3093133', name: 'Łódź', region: 'Łódzkie', country: 'Polska', latitude: 51.7706, longitude: 19.4739, timezone: 'Europe/Warsaw' },
  ],
  tr: [
    { id: 'om-745044', name: 'İstanbul', region: 'İstanbul', country: 'Türkiye', latitude: 41.0138, longitude: 28.9497, timezone: 'Europe/Istanbul' },
    { id: 'om-323786', name: 'Ankara', region: 'Ankara', country: 'Türkiye', latitude: 39.9199, longitude: 32.8543, timezone: 'Europe/Istanbul' },
    { id: 'om-311046', name: 'İzmir', region: 'İzmir', country: 'Türkiye', latitude: 38.4127, longitude: 27.1384, timezone: 'Europe/Istanbul' },
    { id: 'om-323777', name: 'Antalya', region: 'Antalya', country: 'Türkiye', latitude: 36.9081, longitude: 30.6956, timezone: 'Europe/Istanbul' },
    { id: 'om-750269', name: 'Bursa', region: 'Bursa', country: 'Türkiye', latitude: 40.1956, longitude: 29.0601, timezone: 'Europe/Istanbul' },
    { id: 'om-325363', name: 'Adana', region: 'Adana', country: 'Türkiye', latitude: 37.0017, longitude: 35.3289, timezone: 'Europe/Istanbul' },
  ],
  'zh-CN': [
    { id: 'om-1816670', name: '北京', region: '北京市', country: '中国', latitude: 39.9075, longitude: 116.3972, timezone: 'Asia/Shanghai' },
    { id: 'om-1796236', name: '上海', region: '上海市', country: '中国', latitude: 31.2222, longitude: 121.4581, timezone: 'Asia/Shanghai' },
    { id: 'om-1809858', name: '广州', region: '广东省', country: '中国', latitude: 23.1167, longitude: 113.25, timezone: 'Asia/Shanghai' },
    { id: 'om-1795565', name: '深圳', region: '广东省', country: '中国', latitude: 22.5455, longitude: 114.0683, timezone: 'Asia/Shanghai' },
    { id: 'om-1815286', name: '成都', region: '四川省', country: '中国', latitude: 30.6667, longitude: 104.0667, timezone: 'Asia/Shanghai' },
    { id: 'om-1880252', name: '新加坡', region: '新加坡', country: '新加坡', latitude: 1.2897, longitude: 103.8501, timezone: 'Asia/Singapore' },
  ],
  'zh-TW': [
    { id: 'om-1668341', name: '台北', region: '台北市', country: '台灣', latitude: 25.0478, longitude: 121.5319, timezone: 'Asia/Taipei' },
    { id: 'om-1819729', name: '香港', region: '香港', country: '香港', latitude: 22.2783, longitude: 114.1747, timezone: 'Asia/Hong_Kong' },
    { id: 'om-1673820', name: '高雄', region: '高雄市', country: '台灣', latitude: 22.6163, longitude: 120.3133, timezone: 'Asia/Taipei' },
    { id: 'om-1668399', name: '台中', region: '台中市', country: '台灣', latitude: 24.1469, longitude: 120.6839, timezone: 'Asia/Taipei' },
    { id: 'om-1850147', name: '東京', region: '東京都', country: '日本', latitude: 35.6895, longitude: 139.6917, timezone: 'Asia/Tokyo' },
    { id: 'om-1880252', name: '新加坡', region: '新加坡', country: '新加坡', latitude: 1.2897, longitude: 103.8501, timezone: 'Asia/Singapore' },
  ],
  ja: [
    { id: 'om-1850147', name: '東京', region: '東京都', country: '日本', latitude: 35.6895, longitude: 139.6917, timezone: 'Asia/Tokyo' },
    { id: 'om-1853909', name: '大阪', region: '大阪府', country: '日本', latitude: 34.6937, longitude: 135.5022, timezone: 'Asia/Tokyo' },
    { id: 'om-1857910', name: '京都', region: '京都府', country: '日本', latitude: 35.0211, longitude: 135.7538, timezone: 'Asia/Tokyo' },
    { id: 'om-2128295', name: '札幌', region: '北海道', country: '日本', latitude: 43.0667, longitude: 141.35, timezone: 'Asia/Tokyo' },
    { id: 'om-1863967', name: '福岡', region: '福岡県', country: '日本', latitude: 33.6, longitude: 130.4167, timezone: 'Asia/Tokyo' },
    { id: 'om-1856057', name: '名古屋', region: '愛知県', country: '日本', latitude: 35.1815, longitude: 136.9064, timezone: 'Asia/Tokyo' },
  ],
  ko: [
    { id: 'om-1835848', name: '서울', region: '서울특별시', country: '대한민국', latitude: 37.566, longitude: 126.9784, timezone: 'Asia/Seoul' },
    { id: 'om-1838524', name: '부산', region: '부산광역시', country: '대한민국', latitude: 35.1028, longitude: 129.0403, timezone: 'Asia/Seoul' },
    { id: 'om-1843564', name: '인천', region: '인천광역시', country: '대한민국', latitude: 37.4565, longitude: 126.7052, timezone: 'Asia/Seoul' },
    { id: 'om-1835329', name: '대구', region: '대구광역시', country: '대한민국', latitude: 35.8703, longitude: 128.5911, timezone: 'Asia/Seoul' },
    { id: 'om-1846266', name: '제주', region: '제주특별자치도', country: '대한민국', latitude: 33.5097, longitude: 126.5219, timezone: 'Asia/Seoul' },
    { id: 'om-1835235', name: '대전', region: '대전광역시', country: '대한민국', latitude: 36.3491, longitude: 127.3849, timezone: 'Asia/Seoul' },
  ],
  vi: [
    { id: 'om-1581130', name: 'Hà Nội', region: 'Hà Nội', country: 'Việt Nam', latitude: 21.0245, longitude: 105.8412, timezone: 'Asia/Bangkok' },
    { id: 'om-1566083', name: 'TP. Hồ Chí Minh', region: 'TP. Hồ Chí Minh', country: 'Việt Nam', latitude: 10.823, longitude: 106.6297, timezone: 'Asia/Ho_Chi_Minh' },
    { id: 'om-1583992', name: 'Đà Nẵng', region: 'Đà Nẵng', country: 'Việt Nam', latitude: 16.0678, longitude: 108.2208, timezone: 'Asia/Ho_Chi_Minh' },
    { id: 'om-1581298', name: 'Hải Phòng', region: 'Hải Phòng', country: 'Việt Nam', latitude: 20.8648, longitude: 106.6835, timezone: 'Asia/Bangkok' },
    { id: 'om-1572151', name: 'Nha Trang', region: 'Khánh Hòa', country: 'Việt Nam', latitude: 12.2451, longitude: 109.1943, timezone: 'Asia/Ho_Chi_Minh' },
    { id: 'om-1586203', name: 'Cần Thơ', region: 'Cần Thơ', country: 'Việt Nam', latitude: 10.0371, longitude: 105.7883, timezone: 'Asia/Ho_Chi_Minh' },
  ],
  th: [
    { id: 'om-1609350', name: 'กรุงเทพมหานคร', region: 'กรุงเทพมหานคร', country: 'ไทย', latitude: 13.754, longitude: 100.5014, timezone: 'Asia/Bangkok' },
    { id: 'om-1153671', name: 'เชียงใหม่', region: 'เชียงใหม่', country: 'ไทย', latitude: 18.7904, longitude: 98.9847, timezone: 'Asia/Bangkok' },
    { id: 'om-1151254', name: 'ภูเก็ต', region: 'ภูเก็ต', country: 'ไทย', latitude: 7.8906, longitude: 98.3981, timezone: 'Asia/Bangkok' },
    { id: 'om-1614295', name: 'พัทยา', region: 'ชลบุรี', country: 'ไทย', latitude: 12.9333, longitude: 100.8833, timezone: 'Asia/Bangkok' },
    { id: 'om-1611407', name: 'หาดใหญ่', region: 'สงขลา', country: 'ไทย', latitude: 7.0084, longitude: 100.4767, timezone: 'Asia/Bangkok' },
    { id: 'om-1609776', name: 'ขอนแก่น', region: 'ขอนแก่น', country: 'ไทย', latitude: 16.4467, longitude: 102.833, timezone: 'Asia/Bangkok' },
  ],
  id: [
    { id: 'om-1642911', name: 'Jakarta', region: 'DKI Jakarta', country: 'Indonesia', latitude: -6.2146, longitude: 106.8451, timezone: 'Asia/Jakarta' },
    { id: 'om-1625822', name: 'Surabaya', region: 'Jawa Timur', country: 'Indonesia', latitude: -7.2492, longitude: 112.7508, timezone: 'Asia/Jakarta' },
    { id: 'om-1650357', name: 'Bandung', region: 'Jawa Barat', country: 'Indonesia', latitude: -6.9222, longitude: 107.6069, timezone: 'Asia/Jakarta' },
    { id: 'om-1645528', name: 'Denpasar', region: 'Bali', country: 'Indonesia', latitude: -8.65, longitude: 115.2167, timezone: 'Asia/Makassar' },
    { id: 'om-1214520', name: 'Medan', region: 'Sumatera Utara', country: 'Indonesia', latitude: 3.5833, longitude: 98.6667, timezone: 'Asia/Jakarta' },
    { id: 'om-1621177', name: 'Yogyakarta', region: 'DI Yogyakarta', country: 'Indonesia', latitude: -7.8014, longitude: 110.3647, timezone: 'Asia/Jakarta' },
  ],
  hi: [
    { id: 'om-1261481', name: 'नई दिल्ली', region: 'दिल्ली', country: 'भारत', latitude: 28.6358, longitude: 77.2245, timezone: 'Asia/Kolkata' },
    { id: 'om-1275339', name: 'मुंबई', region: 'महाराष्ट्र', country: 'भारत', latitude: 19.0728, longitude: 72.8826, timezone: 'Asia/Kolkata' },
    { id: 'om-1277333', name: 'बेंगलुरु', region: 'कर्नाटक', country: 'भारत', latitude: 12.9719, longitude: 77.5937, timezone: 'Asia/Kolkata' },
    { id: 'om-1275004', name: 'कोलकाता', region: 'पश्चिम बंगाल', country: 'भारत', latitude: 22.5626, longitude: 88.363, timezone: 'Asia/Kolkata' },
    { id: 'om-1264527', name: 'चेन्नई', region: 'तमिलनाडु', country: 'भारत', latitude: 13.0878, longitude: 80.2785, timezone: 'Asia/Kolkata' },
    { id: 'om-1269515', name: 'जयपुर', region: 'राजस्थान', country: 'भारत', latitude: 26.9196, longitude: 75.7878, timezone: 'Asia/Kolkata' },
  ],
  bn: [
    { id: 'om-1185241', name: 'ঢাকা', region: 'ঢাকা', country: 'বাংলাদেশ', latitude: 23.7104, longitude: 90.4074, timezone: 'Asia/Dhaka' },
    { id: 'om-1275004', name: 'কলকাতা', region: 'পশ্চিমবঙ্গ', country: 'ভারত', latitude: 22.5626, longitude: 88.363, timezone: 'Asia/Kolkata' },
    { id: 'om-1205733', name: 'চট্টগ্রাম', region: 'চট্টগ্রাম', country: 'বাংলাদেশ', latitude: 22.3384, longitude: 91.8317, timezone: 'Asia/Dhaka' },
    { id: 'om-1185099', name: 'সিলেট', region: 'সিলেট', country: 'বাংলাদেশ', latitude: 24.899, longitude: 91.872, timezone: 'Asia/Dhaka' },
    { id: 'om-1336135', name: 'খুলনা', region: 'খুলনা', country: 'বাংলাদেশ', latitude: 22.8098, longitude: 89.5644, timezone: 'Asia/Dhaka' },
    { id: 'om-1185128', name: 'রাজশাহী', region: 'রাজশাহী', country: 'বাংলাদেশ', latitude: 24.374, longitude: 88.6011, timezone: 'Asia/Dhaka' },
  ],
};

export function getOnboardingCities(language: LanguageCode): City[] {
  const list = ONBOARDING_CITIES_BY_LANG[language] ?? ONBOARDING_CITIES_BY_LANG.en;
  return list.map((city) => ({ ...city, nameLang: language }));
}

export function isSameCity(a: City, b: City): boolean {
  const idA = LEGACY_CITY_IDS[a.id] ?? a.id;
  const idB = LEGACY_CITY_IDS[b.id] ?? b.id;
  return (
    idA === idB ||
    (Math.abs(a.latitude - b.latitude) < 0.02 && Math.abs(a.longitude - b.longitude) < 0.02)
  );
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function isValidCity(v: unknown): v is City {
  if (!isPlainObject(v)) return false;
  if (typeof v.id !== 'string' || v.id.trim().length === 0) return false;
  if (typeof v.name !== 'string' || v.name.trim().length === 0) return false;
  if (typeof v.latitude !== 'number' || !Number.isFinite(v.latitude) || v.latitude < -90 || v.latitude > 90) {
    return false;
  }
  if (
    typeof v.longitude !== 'number' ||
    !Number.isFinite(v.longitude) ||
    v.longitude < -180 ||
    v.longitude > 180
  ) {
    return false;
  }
  if (v.district !== undefined && typeof v.district !== 'string') return false;
  if (v.region !== undefined && typeof v.region !== 'string') return false;
  if (v.country !== undefined && typeof v.country !== 'string') return false;
  if (v.timezone !== undefined && typeof v.timezone !== 'string') return false;
  if (v.nameLang !== undefined && !isLanguageCode(v.nameLang)) return false;
  return true;
}

function normalizeCity(city: City): City {
  const mappedId = LEGACY_CITY_IDS[city.id] ?? city.id;
  const district = city.district?.trim();
  return {
    id: mappedId,
    name: city.name.trim(),
    ...(district ? { district } : {}),
    ...(city.region ? { region: city.region } : {}),
    ...(city.country ? { country: city.country } : {}),
    latitude: city.latitude,
    longitude: city.longitude,
    ...(city.timezone ? { timezone: city.timezone } : {}),
    ...(city.nameLang && isLanguageCode(city.nameLang) ? { nameLang: city.nameLang } : {}),
  };
}

function evictWeatherCacheEntries(removeAll: boolean): number {
  let removed = 0;
  try {
    const now = Date.now();
    const candidates: Array<{ key: string; expiresAt: number }> = [];
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(CACHE_KEY_PREFIX)) continue;
      if (removeAll) {
        localStorage.removeItem(k);
        removed++;
        continue;
      }
      try {
        const parsed = JSON.parse(localStorage.getItem(k) ?? '') as { expiresAt?: unknown };
        const exp = typeof parsed?.expiresAt === 'number' ? parsed.expiresAt : 0;
        if (!Number.isFinite(exp) || exp <= now) {
          localStorage.removeItem(k);
          removed++;
        } else {
          candidates.push({ key: k, expiresAt: exp });
        }
      } catch {
        localStorage.removeItem(k);
        removed++;
      }
    }
    if (!removeAll && removed === 0 && candidates.length > 0) {
      candidates.sort((a, b) => a.expiresAt - b.expiresAt);
      const drop = Math.max(1, Math.ceil(candidates.length / 2));
      for (let i = 0; i < drop; i++) {
        localStorage.removeItem(candidates[i].key);
        removed++;
      }
    }
  } catch {
    // ignore storage access errors
  }
  return removed;
}

function safeSetLocalStorageItem(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    // First clear expired or oldest weather cache entries and retry
    if (evictWeatherCacheEntries(false) > 0) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch {
        // fall through to clearing all cache entries
      }
    }
    if (evictWeatherCacheEntries(true) > 0) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return createDefaultSettings();
    const parsed = JSON.parse(raw);
    if (!isPlainObject(parsed)) return createDefaultSettings();
    const rawToggles = isPlainObject(parsed.toggles) ? parsed.toggles : {};
    const toggles: ModuleToggles = { ...DEFAULT_TOGGLES };
    for (const key of Object.keys(DEFAULT_TOGGLES) as Array<keyof ModuleToggles>) {
      if (typeof rawToggles[key] === 'boolean') {
        toggles[key] = rawToggles[key];
      }
    }
    if (typeof rawToggles.homeDayCards !== 'boolean' && typeof rawToggles.homeTodayCard === 'boolean') {
      toggles.homeDayCards = rawToggles.homeTodayCard;
    }
    const miniMapPosition: MiniMapPosition =
      parsed.miniMapPosition === 'below-hero' || parsed.miniMapPosition === 'auto'
        ? parsed.miniMapPosition
        : 'below-hourly';
    const theme: ThemeMode =
      parsed.theme === 'system' || parsed.theme === 'light' || parsed.theme === 'dark'
        ? parsed.theme
        : 'system';
    const language = isLanguageCode(parsed.language)
      ? parsed.language
      : detectSystemLanguage();
    return {
      theme,
      language,
      tempUnit: parsed.tempUnit === 'f' ? 'f' : 'c',
      windUnit: parsed.windUnit === 'kmh' ? 'kmh' : 'ms',
      pressureUnit: parsed.pressureUnit === 'hpa' ? 'hpa' : 'mmhg',
      miniMapPosition,
      toggles,
    };
  } catch {
    return createDefaultSettings();
  }
}

export function saveSettings(settings: AppSettings): boolean {
  return safeSetLocalStorageItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadFavorites(): City[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return DEFAULT_CITIES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CITIES;
    const valid: City[] = [];
    for (const item of parsed) {
      if (!isValidCity(item)) continue;
      const normalized = normalizeCity(item);
      if (!valid.some((existing) => isSameCity(existing, normalized))) {
        valid.push(normalized);
      }
    }
    return valid;
  } catch {
    return DEFAULT_CITIES;
  }
}

export function saveFavorites(favorites: City[]): boolean {
  return safeSetLocalStorageItem(FAVORITES_KEY, JSON.stringify(favorites));
}

export function hasSavedFavorites(): boolean {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.some((item) => isValidCity(item));
  } catch {
    return false;
  }
}

export function loadSavedActiveCity(favorites: City[]): City | null {
  try {
    const raw = localStorage.getItem(ACTIVE_CITY_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidCity(parsed)) {
        const normalized = normalizeCity(parsed);
        const matchFav = favorites.find((f) => isSameCity(f, normalized));
        return matchFav ?? normalized;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveActiveCity(city: City): boolean {
  return safeSetLocalStorageItem(ACTIVE_CITY_KEY, JSON.stringify(city));
}
