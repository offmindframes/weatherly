/**
 * English UI dictionary for Weatherly.
 *
 * All user-facing strings live in this file.
 * Curly-brace placeholders like {city}, {temp}, {time} must keep their exact names.
 */
import type { TranslationDict } from './types';

export const en: TranslationDict = {
  locale: 'en-US',
  decimalSep: '.',

  // ===========================================================================
  // Common buttons & short labels
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Close',
    cancel: 'Cancel',
    retry: 'Retry',
    hide: 'Hide',
    add: 'Add',
    moreDetails: 'Details',
    myLocation: 'My location',
    noData: 'No data',
    now: 'Now',
    today: 'Today',
    tomorrow: 'Tomorrow',
    yesterday: 'Yesterday',
    day: 'Day',
    night: 'Night',
    pastDay: 'Past day',
    pastDayBadge: 'past day',
    factBadge: 'Observed',
    factBadgeLower: 'observed',
    avgShort: 'avg.',
    avgForYears: '{years}-yr avg.',
    avgForYearsLower: '{years}-yr avg.',
  },

  // ===========================================================================
  // Navigation & top bar
  // ===========================================================================
  nav: {
    navigationAria: 'Navigation',
    sectionsAria: 'Sections',
    mobileNavigationAria: 'Mobile navigation',
    brandToHomeAria: 'Weatherly — home',
    toHomeAria: 'Go to home',
    home: 'Home',
    map: 'Map',
    thirtyDay: '30 days',
    uv: 'UV index',
    settings: 'Settings',
    favorites: 'Favorites',
    searchCityAria: 'Search city · {city}',
    locateMe: 'Locate me',
    locating: 'Locating…',
    locatingShort: 'Locating…',
    refreshForecastAria: 'Refresh forecast',
    lightThemeTitle: 'Light theme',
    darkThemeTitle: 'Dark theme',
    enableLightThemeAria: 'Switch to light theme',
    enableDarkThemeAria: 'Switch to dark theme',
    toggleThemeTitle: 'Toggle theme',
    removeFavoriteAria: 'Remove from favorites · {city}',
    addFavoriteAria: 'Add to favorites · {city}',
  },

  // ===========================================================================
  // Units & compass directions
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'm/s',
    windKmh: 'km/h',
    pressureMmhg: 'mmHg',
    pressureHpa: 'hPa',
    precipMm: 'mm',
    precipMmPerHour: 'mm/h',
    snowCm: 'cm',
    airPmUnit: 'µg/m³',
    compass: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const,
  },

  // ===========================================================================
  // Dates, weekdays, daylight duration
  // ===========================================================================
  dates: {
    // 0 = Sunday .. 6 = Saturday (Date.getDay() order)
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const,
    weekdaysFull: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ] as const,
    // Calendar column headers (Mon–Sun)
    weekdaysCalendar: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const,
    monthsGenitive: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ] as const,
    monthsShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ] as const,
    dayMonthShort: '{month} {day}',
    dayMonthFull: '{month} {day}',
    dayWithWeekday: '{wd}, {dayMonth}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Polar night',
    polarDay: 'Polar day',
    sunNeverRises: 'Sun does not rise',
    sunNeverSets: 'Sun does not set',
    daysPlural: {
      one: '{n} day',
      few: '{n} days',
      many: '{n} days',
    },
  },

  // ===========================================================================
  // Parts of day
  // ===========================================================================
  dayParts: {
    morning: 'Morning',
    day: 'Afternoon',
    evening: 'Evening',
    night: 'Night',
  },

  // ===========================================================================
  // Weather condition descriptions (WMO codes)
  // ===========================================================================
  wmo: {
    0: { label: 'Clear', shortLabel: 'Clear' },
    1: { label: 'Mainly clear', shortLabel: 'Mostly clear' },
    2: { label: 'Partly cloudy', shortLabel: 'Partly cloudy' },
    3: { label: 'Overcast', shortLabel: 'Overcast' },
    45: { label: 'Fog', shortLabel: 'Fog' },
    48: { label: 'Rime fog', shortLabel: 'Fog' },
    51: { label: 'Light drizzle', shortLabel: 'Drizzle' },
    53: { label: 'Drizzle', shortLabel: 'Drizzle' },
    55: { label: 'Heavy drizzle', shortLabel: 'Drizzle' },
    56: { label: 'Freezing drizzle', shortLabel: 'Freezing' },
    57: { label: 'Heavy freezing drizzle', shortLabel: 'Freezing' },
    61: { label: 'Light rain', shortLabel: 'Rain' },
    63: { label: 'Rain', shortLabel: 'Rain' },
    65: { label: 'Heavy rain', shortLabel: 'Heavy rain' },
    66: { label: 'Freezing rain', shortLabel: 'Freezing' },
    67: { label: 'Heavy freezing rain', shortLabel: 'Freezing' },
    71: { label: 'Light snow', shortLabel: 'Snow' },
    73: { label: 'Snow', shortLabel: 'Snow' },
    75: { label: 'Heavy snow', shortLabel: 'Heavy snow' },
    77: { label: 'Snow grains', shortLabel: 'Snow' },
    80: { label: 'Light showers', shortLabel: 'Showers' },
    81: { label: 'Rain showers', shortLabel: 'Showers' },
    82: { label: 'Heavy showers', shortLabel: 'Heavy rain' },
    85: { label: 'Snow showers', shortLabel: 'Snow' },
    86: { label: 'Heavy snow showers', shortLabel: 'Heavy snow' },
    95: { label: 'Thunderstorm', shortLabel: 'Storm' },
    96: { label: 'Thunderstorm with hail', shortLabel: 'Hail' },
    99: { label: 'Severe thunderstorm with hail', shortLabel: 'Hail' },
    fallback: { label: 'Partly cloudy', shortLabel: 'Cloudy' },
    noData: { label: 'No data', shortLabel: '—' },
  },

  // ===========================================================================
  // Air quality (AQI & PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Excellent',
    good: 'Good',
    moderate: 'Moderate',
    poor: 'Poor',
    veryPoor: 'Very poor',
    hazardous: 'Hazardous',
  },

  pm25Quality: {
    excellent: 'Excellent',
    good: 'Good',
    moderate: 'Moderate',
    poor: 'Poor',
    veryPoor: 'Very poor',
    hazardous: 'Hazardous',
  },

  // ===========================================================================
  // Moon phases
  // ===========================================================================
  moon: {
    newMoon: 'New moon',
    waxingCrescent: 'Waxing crescent',
    firstQuarter: 'First quarter',
    waxingGibbous: 'Waxing gibbous',
    fullMoon: 'Full moon',
    waningGibbous: 'Waning gibbous',
    lastQuarter: 'Last quarter',
    waningCrescent: 'Waning crescent',
  },

  // ===========================================================================
  // Home view
  // ===========================================================================
  home: {
    feelsLike: 'Feels like {temp}',
    hourlyTitle: 'Hourly',
    hourlyAria: 'Hourly forecast',
    hourlyEarlier: 'Earlier',
    hourlyLater: 'Later',
    wellnessTitle: 'Weather & wellness',
    uvLowLink: 'UV is low right now ({uv}) →',
    tenDayTitle: '10-day forecast',

    // Weather & wellness cards
    windTitle: 'Wind',
    windDirEmpty: 'Direction —',
    windGustsUpTo: ' · up to {gust}',
    humidityTitle: 'Humidity',
    cloudCover: 'Cloud cover {value}',
    cloudCoverEmpty: 'Cloud cover —',
    pressureTitle: 'Pressure',
    pressureLow: 'Low',
    pressureHigh: 'High',
    pressureNormal: 'Normal',
    daylightTitle: 'Daylight',
    uvTitle: 'UV index',
    uvMaxShort: '· max {value}',
    airTitle: 'Air',
    waterTitle: 'Water',
    waterSubtitle: 'Surface temp.',
    moonTitle: 'Moon phase',

    // Mini-map on Home view
    miniMapTitle: 'Precipitation map',
    miniMapLayerUnavailable: ' · layer unavailable',
    miniMapOpen: 'Open',
    miniMapAria: 'Precipitation mini-map · {city}. Open full map',
    miniMapFallback: 'Mini-map is temporarily unavailable — use the “Map” section',

    // Short hints under current temperature (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'thunderstorms', verbStop: 'will ease', verbStart: 'expected' },
        heavySnow: { subject: 'heavy snow', verbStop: 'will ease', verbStart: 'expected' },
        snow: { subject: 'snow', verbStop: 'will stop', verbStart: 'expected' },
        freezingRain: { subject: 'freezing rain', verbStop: 'will stop', verbStart: 'expected' },
        drizzle: { subject: 'drizzle', verbStop: 'will stop', verbStart: 'expected' },
        heavyRain: { subject: 'heavy rain', verbStop: 'will ease', verbStart: 'expected' },
        rain: { subject: 'rain', verbStop: 'will stop', verbStart: 'expected' },
        generic: { subject: 'precipitation', verbStop: 'will stop', verbStart: 'expected' },
      },
      soonMinutes: 'in ~{mins} min',
      soonOneHour: 'in about an hour',
      soonTwoHours: 'in about 2 hours',
      soonHoursMin: 'in ~{h} h {rem} min',
      stopSoon: '{subject} {verbStop} {when}',
      stopAt: '{subject} {verbStop} by {time}',
      continuesHours: '{subject} will continue for the next few hours',
      startSoon: '{subject} {verbStart} {when}',
      startAfter: '{subject} {verbStart} after {time}',
      fogClearsAt: 'Fog will clear by {time}',
      fogContinues: 'Fog will persist for the next few hours',
      nightCooling: 'Cooling down to {temp} by morning',
      dryUntilSunset: 'No precipitation until sunset',
      dryNextHours: 'No precipitation for the next few hours',
      currentPrecipPerHour: 'Precipitation: {amount}/h',
      currentPrecipMins: 'Precipitation over {mins} min: {amount}',
      currentPrecipHours: 'Precipitation over {hours} h: {amount}',
      currentPrecip: 'Precipitation: {amount}',
    },
  },

  // ===========================================================================
  // Day card (desktop, mobile details, daylight arc, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Time',
    colWeather: 'Weather',
    colFeelsLike: 'Feels',
    colWind: 'Wind, {unit}',
    colHumidity: 'Humid.',
    colPressure: 'Press., {unit}',
    colPrecip: 'Precip.',
    gustsTitle: 'Gusts up to {value} {unit}',
    sideUv: 'UV index',
    sideUvMax: 'UV index (max)',
    sideAqi: 'Air (AQI)',
    sideWaterTemp: 'Water temperature',
    sideMoon: 'Moon',
    sideMoonPhase: 'Moon phase',
    waterShort: 'Water {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Daylight',
    sunrise: 'Sunrise',
    sunset: 'Sunset',

    // Mobile day details view
    mobileDateRailAria: 'Select forecast date',
    mobileTempTitle: 'Temperature, {unit}',
    mobileFeelsNote: 'Below — feels like',
    mobilePrecipTitle: 'Precipitation chance',
    mobileWindTitle: 'Wind, {unit}',
    mobileGustsNote: '↑ Wind gusts',
    mobilePressureTitle: 'Pressure, {unit}',
    mobileHumidityTitle: 'Humidity',
    mobileUvTitle: 'UV index',
  },

  // ===========================================================================
  // 30-day view
  // ===========================================================================
  thirtyDay: {
    title: '30 days',
    legendForecastUntil: 'Forecast until {date} ({days})',
    legendForecastGeneric: 'Open-Meteo forecast',
    legendClimate: '10-year average',
    archiveLoading: 'Loading 10-year climate averages',
    archiveError: 'Archive data is temporarily unavailable. {error}',
    climateDivider: 'From {date} — 10-year average',
    cellSourceClimate: '10-year average',
    cellSourceForecast: 'forecast',
    cellSourcePast: 'past day',
    cellAriaDay: '{todayPrefix}{date}, {source}, day {dayTemp}, night {nightTemp}',
    cellAriaEmpty: '{date}, no data',
    sheetTitleForecast: 'Daily forecast',
    sheetTitleClimate: 'Climate averages',
    sheetTitlePast: 'Past day',
    sheetClimateNote:
      'Climate average from the {years}-year ERA5 archive — historical statistics, not an exact forecast.',
    sheetAction: 'Details',
  },

  // ===========================================================================
  // UV index view
  // ===========================================================================
  uv: {
    title: 'UV index',
    daySelectorAria: 'Select day for UV index',
    noDataTitle: 'No UV index data',
    noDataDesc: 'Daily UV index forecast is temporarily unavailable for this city.',
    dayNoDataTitle: 'UV index · {day}',
    dayNoDataDesc: 'UV index data is unavailable for the selected day.',
    kickerCurrent: 'Today · Now ({time})',
    kickerDailyMax: '{day} · Daily maximum',
    dailyMaxWithPeak: 'Daily max {uv} · around {time}',
    dailyMaxOnly: 'Daily max {uv}',
    peakAround: 'Peak around {time}',
    hourlyTitle: 'Hourly',
    hourlyUnavailable: 'Hourly UV index data is unavailable',
    hourlyPeakWithTier: 'Peak around {peakTime} · “{level}” from {tierTime}',
    hourlyLowAllDay: 'Low all day (0)',
    hourlyNoData: 'No hourly data for the selected day.',
    legendNow: 'Now',
    legendPeak: 'Peak',
    barStatusNow: 'now',
    barStatusPeak: 'daily peak',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'no data',
    scaleTitle: 'UV index scale',
    modalLevelsAria: 'UV index levels',

    levels: {
      low: {
        label: 'Low',
        shortLabel: 'Low',
        advice: 'No protection needed — safe to spend time outdoors.',
        protections: {
          glasses: 'Sunglasses in bright sun',
        },
      },
      moderate: {
        label: 'Moderate',
        shortLabel: 'Mod.',
        advice: 'Stay in the shade around midday and use SPF 30+ sunscreen.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Sunglasses',
          hat: 'Hat',
        },
      },
      high: {
        label: 'High',
        shortLabel: 'High',
        advice:
          'SPF 50+, sunglasses, and a hat are essential. Avoid direct sun from 11:00 to 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Hat',
          glasses: 'Sunglasses',
          shade: 'Midday shade',
        },
      },
      'very-high': {
        label: 'Very high',
        shortLabel: 'V. high',
        advice: 'High risk of sunburn in 15–25 minutes. Maximum protection and shade are needed.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Hat',
          glasses: 'Sunglasses',
          clothes: 'Protective clothing',
          shade: 'Indoors / shade',
        },
      },
      extreme: {
        label: 'Extreme',
        shortLabel: 'Extreme',
        advice: 'Direct sun exposure is hazardous — best to stay indoors during midday.',
        protections: {
          shade: 'Stay indoors',
          spf: 'SPF 50+',
          clothes: 'Protective clothing',
          hat: 'Hat',
          glasses: 'Sunglasses',
        },
      },
    },
  },

  // ===========================================================================
  // Weather map
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Precipitation',
      temperature: 'Temperature',
      wind: 'Wind',
      pressure: 'Pressure',
      snow_depth: 'Snow depth',
      air_quality: 'Air (PM2.5)',
    },
    layersAria: 'Map layers',
    controlsAria: 'Map controls',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    recenterCity: 'Center on current location',
    pause: 'Pause',
    play: 'Play',
    prevStep: 'Previous step',
    nextStep: 'Next step',
    timelineAria: 'Map timeline',
    closeProbeAria: 'Close tooltip',
    mobileScaleAria: 'Scale: {layer}, {unit}',
    allLayersDisabled: 'All map layers are disabled — enable the ones you need in Settings',
    layerUnsupported: 'Selected layer is not supported by this model',
    loadingLayer: 'Loading layer…',
    loadingLayerShown: ' (showing {layer}, {time})',
    loadingLayers: 'Loading layers…',
    modelPrefix: 'Model: ',
    unavailableTitle: 'Map unavailable',
    unavailableFallbackNote: 'All other sections of the app continue to work.',
    webglError: 'Map unavailable (WebGL2): {message}',
    webglGenericError: 'Could not initialize the WebGL2 map',
    basemapError: 'Could not load the basemap',
    layerAttachError: 'Could not attach the map layer',
    layerLoadError: 'Could not load the weather layer',
    layerUpdateError: 'Could not update the weather layer',
    manifestError: 'Could not load the Open-Meteo weather map manifest',
    invalidManifestError: 'Invalid manifest {modelId}',
  },

  // ===========================================================================
  // City search & favorites modal
  // ===========================================================================
  search: {
    modalTitle: 'Cities',
    inputPlaceholder: 'Search city',
    inputAria: 'Search city',
    clearAria: 'Clear search',
    searching: 'Searching cities…',
    searchingShort: 'Searching…',
    empty: 'Nothing found',
    emptyFavorites: 'No favorite cities yet',
    favoritesLabel: 'Favorites',
    resultsAria: 'Search results',
    removeCityFavoriteAria: 'Remove {city} from favorites',
    addCityFavoriteAria: 'Add {city} to favorites',
    removeFavoriteTitle: 'Remove from favorites',
    addFavoriteTitle: 'Add to favorites',
  },

  // ===========================================================================
  // First launch (city selection)
  // ===========================================================================
  onboarding: {
    themeLight: 'Light',
    themeDark: 'Dark',
    languageAria: 'Interface language',
    title: 'Choose your location',
    subtitle:
      'Enter a city or town for your weather forecast. You can change it later.',
    placeholder: 'e.g. London, Tokyo, New York…',
    locateButton: 'Detect my location',
    locatingButton: 'Detecting location…',
    geoError: 'Could not get coordinates — please choose a location from search',
    popularLabel: 'Popular cities',
  },

  // ===========================================================================
  // Settings
  // ===========================================================================
  settings: {
    title: 'Settings',
    reset: 'Reset',
    appearanceTitle: 'Appearance & data',
    languageLabel: 'Language',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    refreshLabel: 'Forecast refresh',
    refreshButton: 'Refresh',
    refreshingButton: 'Refreshing…',
    updatedAt: 'Last updated: {time}',
    updatedLoaded: 'Data loaded',
    updatedNever: 'Not updated yet',
    cachedCopyAt: 'Saved copy from {time}',
    cachedCopy: 'Showing saved copy',
    refreshErrorWithCache:
      'Could not refresh the forecast. {error} Showing previously loaded data.',
    refreshErrorNoCache: 'Could not load the forecast. {error}',
    offlineCachedBanner: 'Cannot reach the weather service. Showing saved data{atTime}.',
    offlineCachedAt: ' from {time}',

    unitsTitle: 'Units',
    unitTemp: 'Temperature',
    unitWind: 'Wind speed',
    unitPressure: 'Pressure',

    groupTabsTitle: 'Navigation sections',
    groupTabsSub: 'Hide tabs you do not need from the menu',
    groupMapLayersTitle: 'Map layers',
    groupMapLayersSub: 'Choose which weather layers appear in the “Map” section',
    groupMapControlsTitle: 'Map options',
    groupMapControlsSub: 'Customize the map layout to your preference',
    groupHomeTitle: 'Home screen',
    groupHomeSub: 'Build your own home screen',
    groupMetricsTitle: 'Metrics',
    groupMetricsSub: 'Applies everywhere: tables, cards, and tooltips',
    groupExtraTitle: 'More',

    miniMapPlacementLabel: 'Mini-map placement',
    miniMapBelowHourly: 'Below “Hourly”',
    miniMapBelowHero: 'Below summary',
    miniMapAuto: 'Auto',
    miniMapAutoDesc:
      'If precipitation is expected within the next 2 hours, the map appears right below the current weather. Otherwise, below the hourly forecast.',

    resetModalTitle: 'Reset settings?',
    resetModalText:
      'Appearance, units, and widgets will return to their defaults. Favorite cities will be kept.',

    toggles: {
      tabMap: {
        label: '“Map” tab',
        desc: 'Interactive Open-Meteo weather map',
      },
      tabThirtyDay: {
        label: '“30 days” tab',
        desc: 'Calendar with individual day selection',
      },
      tabUv: {
        label: '“UV index” tab',
        desc: 'Guidance, hourly bars, and UV scale',
      },
      mapLayerPrecipitation: {
        label: 'Precipitation',
        desc: 'Rain and snow intensity (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperature',
        desc: 'Air temperature at 2 m height',
      },
      mapLayerWind: {
        label: 'Wind',
        desc: 'Wind speed and particle animation',
      },
      mapLayerPressure: {
        label: 'Pressure',
        desc: 'Atmospheric pressure and isobars',
      },
      mapLayerSnowDepth: {
        label: 'Snow depth',
        desc: 'Snowpack thickness (cm)',
      },
      mapLayerAirQuality: {
        label: 'Air (PM2.5)',
        desc: 'Fine particulate air pollution',
      },
      mapZoomButtons: {
        label: 'Map zoom buttons',
        desc: '+ and − buttons on the map; pinch and scroll zoom work regardless',
      },
      mapLeftHand: {
        label: 'Left-handed mode',
        desc: 'Mirrors button placement in the “Map” section',
      },
      homeHourly: {
        label: 'Hourly',
        desc: 'Forecast for the next 24 hours',
      },
      homeMiniMap: {
        label: 'Precipitation map',
        desc: 'Live precipitation layer over the current city',
      },
      homeWellness: {
        label: 'Weather & wellness',
        desc: 'Cards with key weather metrics',
      },
      homeTenDayChart: {
        label: '10-day chart',
        desc: '10-day forecast with temperature trend',
      },
      homeDayCards: {
        label: 'Detailed daily forecast',
        desc: 'List of cards with detailed data for each day',
      },
      showDescription: {
        label: 'Weather description',
        desc: 'For example: “Overcast”, “Light snow”',
      },
      showFeelsLike: {
        label: 'Feels like',
        desc: 'Perceived air temperature',
      },
      showWind: {
        label: 'Wind & direction',
        desc: 'Shows wind speed and direction',
      },
      showWindGusts: {
        label: 'Wind gusts',
        desc: 'Shown when gusts are noticeably higher than average wind',
      },
      showHumidity: {
        label: 'Humidity',
        desc: 'Relative air humidity',
      },
      showPressure: {
        label: 'Pressure',
        desc: 'In selected units (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Precipitation (mm / %)',
        desc: 'Amount and chance of precipitation',
      },
      showDaylight: {
        label: 'Daylight',
        desc: 'Sunrise, sunset, and day length',
      },
      showUvIndex: {
        label: 'UV index',
        desc: 'Ultraviolet radiation level',
      },
      showAirQuality: {
        label: 'Air quality (AQI)',
        desc: 'Fine particulate air quality index',
      },
      showWaterTemp: {
        label: 'Water temperature',
        desc: 'Hidden for inland cities',
      },
      showMoonPhase: {
        label: 'Moon phase',
        desc: 'Appearance of the moon on a given day',
      },
      hideUvOnHomeWhenLow: {
        label: 'Hide UV ≤ 2',
        desc: 'The card appears automatically when UV is higher',
      },
      enableGeolocation: {
        label: 'Show “Locate me”',
        desc: 'Coordinates are requested only when you tap the button',
      },
      weatherAnimations: {
        label: 'Weather animations',
        desc: 'Subtle sky and precipitation effects in the main card',
      },
    },
  },

  // ===========================================================================
  // Notices, banners & loading screens
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Could not save settings — local storage is full.',
    storageFavoritesFull:
      'Could not save favorite cities — local storage is full.',
    storageActiveCityFull:
      'Could not save the selected city — local storage is full.',
    geoUnavailable: 'Geolocation is unavailable',
    geoPermissionDenied: 'Location access was denied',
    geoTimeout: 'Could not determine location in time',
    geoFailed: 'Could not determine your location',
    forecastLoadErrorTitle: 'Could not load forecast: {city}',
    forecastLoading: 'Loading forecast: {city}…',
  },

  // ===========================================================================
  // Network & service errors
  // ===========================================================================
  errors: {
    rateLimited: 'Too many requests. Please try again in a minute.',
    server5xxSearch: 'Search service is temporarily unavailable (error {code}).',
    server5xxArchive: 'Archive data service is temporarily unavailable (error {code}).',
    server5xxForecast: 'Weather service is temporarily unavailable (error {code}).',
    httpGeneric: 'The service returned an error ({code}).',
    offline: 'No internet connection.',
    networkSearch: 'Cannot reach the search service. Check your internet connection.',
    networkArchive: 'Cannot reach the archive data service.',
    networkMap: 'Cannot reach the map service.',
    networkForecast: 'Cannot reach the weather service. Check your internet connection.',
    timeout: 'The service took too long to respond. Please try again.',
    parseError: 'Received invalid data.',
    genericSearch: 'Search failed. Please try again.',
    genericArchive: 'Could not load archive data.',
    genericMap: 'Could not load map data.',
    genericForecast: 'Could not load the forecast. Please try again.',
  },
};
