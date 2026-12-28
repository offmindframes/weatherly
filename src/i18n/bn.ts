/**
 * Weatherly ইন্টারফেসের বাংলা অভিধান।
 *
 * অ্যাপের সব ব্যবহারকারী-মুখী লেখা এই ফাইলে রাখা হয়েছে।
 * {city}, {temp}, {time}-এর মতো প্লেসহোল্ডারের নাম পরিবর্তন করবেন না।
 */

import type { TranslationDict } from './types';

export const bn: TranslationDict = {
  locale: 'bn-BD',
  decimalSep: '.',

  // ===========================================================================
  // সাধারণ বাটন ও সংক্ষিপ্ত লেবেল
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'বন্ধ করুন',
    cancel: 'বাতিল',
    retry: 'আবার চেষ্টা করুন',
    hide: 'লুকান',
    add: 'যোগ করুন',
    moreDetails: 'বিস্তারিত',
    myLocation: 'আমার অবস্থান',
    noData: 'ডেটা নেই',
    now: 'এখন',
    today: 'আজ',
    tomorrow: 'আগামীকাল',
    yesterday: 'গতকাল',
    day: 'দিন',
    night: 'রাত',
    pastDay: 'অতীত দিন',
    pastDayBadge: 'অতীত দিন',
    factBadge: 'প্রকৃত',
    factBadgeLower: 'প্রকৃত',
    avgShort: 'গড়',
    avgForYears: '{years} বছরের গড়',
    avgForYearsLower: '{years} বছরের গড়',
  },

  // ===========================================================================
  // নেভিগেশন ও উপরের বার
  // ===========================================================================
  nav: {
    navigationAria: 'নেভিগেশন',
    sectionsAria: 'বিভাগসমূহ',
    mobileNavigationAria: 'মোবাইল নেভিগেশন',
    brandToHomeAria: 'Weatherly — হোমে যান',
    toHomeAria: 'হোমে যান',
    home: 'হোম',
    map: 'মানচিত্র',
    thirtyDay: '30 দিন',
    uv: 'ইউভি সূচক',
    settings: 'সেটিংস',
    favorites: 'পছন্দের তালিকা',
    searchCityAria: 'শহর খুঁজুন · {city}',
    locateMe: 'আমার অবস্থান',
    locating: 'খোঁজা হচ্ছে…',
    locatingShort: 'নির্ণয় হচ্ছে…',
    refreshForecastAria: 'পূর্বাভাস রিফ্রেশ করুন',
    lightThemeTitle: 'হালকা থিম',
    darkThemeTitle: 'ডার্ক থিম',
    enableLightThemeAria: 'হালকা থিম চালু করুন',
    enableDarkThemeAria: 'ডার্ক থিম চালু করুন',
    toggleThemeTitle: 'থিম বদলান',
    removeFavoriteAria: 'পছন্দের তালিকা থেকে সরান · {city}',
    addFavoriteAria: 'পছন্দের তালিকায় যোগ করুন · {city}',
  },

  // ===========================================================================
  // পরিমাপের একক ও দিকনির্দেশনা
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'মি/সে',
    windKmh: 'কিমি/ঘ',
    pressureMmhg: 'মিমি পারদ',
    pressureHpa: 'hPa',
    precipMm: 'মিমি',
    precipMmPerHour: 'মিমি/ঘ',
    snowCm: 'সেমি',
    airPmUnit: 'µg/m³',
    compass: ['উ', 'উপূ', 'পূ', 'দপূ', 'দ', 'দপ', 'প', 'উপ'] as const,
  },

  // ===========================================================================
  // তারিখ, সপ্তাহের দিন, দিনের আলোর সময়কাল
  // ===========================================================================
  dates: {
    // 0 = রবিবার .. 6 = শনিবার (Date.getDay() ক্রম)
    weekdaysShort: ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'] as const,
    weekdaysFull: [
      'রবিবার',
      'সোমবার',
      'মঙ্গলবার',
      'বুধবার',
      'বৃহস্পতিবার',
      'শুক্রবার',
      'শনিবার',
    ] as const,
    // ক্যালেন্ডার কলামের শিরোনাম (সোম–রবি)
    weekdaysCalendar: ['সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি', 'রবি'] as const,
    monthsGenitive: [
      'জানুয়ারি',
      'ফেব্রুয়ারি',
      'মার্চ',
      'এপ্রিল',
      'মে',
      'জুন',
      'জুলাই',
      'আগস্ট',
      'সেপ্টেম্বর',
      'অক্টোবর',
      'নভেম্বর',
      'ডিসেম্বর',
    ] as const,
    monthsShort: [
      'জানু',
      'ফেব্রু',
      'মার্চ',
      'এপ্রি',
      'মে',
      'জুন',
      'জুলাই',
      'আগ',
      'সেপ্টে',
      'অক্টো',
      'নভে',
      'ডিসে',
    ] as const,
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} ঘ. {m} মি.',
    polarNight: 'মেরু রাত্রি',
    polarDay: 'মেরু দিবস',
    sunNeverRises: 'সূর্য উদিত হয় না',
    sunNeverSets: 'সূর্য অস্ত যায় না',
    daysPlural: {
      one: '{n} দিন',
      few: '{n} দিন',
      many: '{n} দিন',
    },
  },

  // ===========================================================================
  // দিনের বেলাভাগ
  // ===========================================================================
  dayParts: {
    morning: 'সকাল',
    day: 'দুপুর',
    evening: 'সন্ধ্যা',
    night: 'রাত',
  },

  // ===========================================================================
  // আবহাওয়ার অবস্থা (WMO কোড)
  // ===========================================================================
  wmo: {
    0: { label: 'পরিষ্কার আকাশ', shortLabel: 'পরিষ্কার' },
    1: { label: 'প্রধানত পরিষ্কার', shortLabel: 'হালকা মেঘ' },
    2: { label: 'আংশিক মেঘলা', shortLabel: 'মেঘলা' },
    3: { label: 'ঘন মেঘলা', shortLabel: 'ঘন মেঘ' },
    45: { label: 'কুয়াশা', shortLabel: 'কুয়াশা' },
    48: { label: 'তুষারকণা ও কুয়াশা', shortLabel: 'কুয়াশা' },
    51: { label: 'হালকা গুঁড়ি বৃষ্টি', shortLabel: 'গুঁড়ি বৃষ্টি' },
    53: { label: 'গুঁড়ি গুঁড়ি বৃষ্টি', shortLabel: 'গুঁড়ি বৃষ্টি' },
    55: { label: 'ঘন গুঁড়ি বৃষ্টি', shortLabel: 'গুঁড়ি বৃষ্টি' },
    56: { label: 'হিমশীতল গুঁড়ি বৃষ্টি', shortLabel: 'হিমবৃষ্টি' },
    57: { label: 'তীব্র হিমশীতল গুঁড়ি বৃষ্টি', shortLabel: 'হিমবৃষ্টি' },
    61: { label: 'হালকা বৃষ্টি', shortLabel: 'বৃষ্টি' },
    63: { label: 'বৃষ্টি', shortLabel: 'বৃষ্টি' },
    65: { label: 'ভারী বৃষ্টি', shortLabel: 'ভারী বৃষ্টি' },
    66: { label: 'হিমশীতল বৃষ্টি', shortLabel: 'হিমবৃষ্টি' },
    67: { label: 'ভারী হিমশীতল বৃষ্টি', shortLabel: 'হিমবৃষ্টি' },
    71: { label: 'হালকা তুষারপাত', shortLabel: 'তুষারপাত' },
    73: { label: 'তুষারপাত', shortLabel: 'তুষারপাত' },
    75: { label: 'ভারী তুষারপাত', shortLabel: 'তুষারঝড়' },
    77: { label: 'তুষারকণা', shortLabel: 'তুষারপাত' },
    80: { label: 'হালকা বর্ষণ', shortLabel: 'বৃষ্টি' },
    81: { label: 'বর্ষণ', shortLabel: 'বর্ষণ' },
    82: { label: 'প্রবল বর্ষণ', shortLabel: 'বর্ষণ' },
    85: { label: 'তুষারবৃষ্টি', shortLabel: 'তুষারপাত' },
    86: { label: 'ভারী তুষারবৃষ্টি', shortLabel: 'তুষারঝড়' },
    95: { label: 'বজ্রবৃষ্টি', shortLabel: 'বজ্রবৃষ্টি' },
    96: { label: 'শিলাসহ বজ্রবৃষ্টি', shortLabel: 'শিলাবৃষ্টি' },
    99: { label: 'তীব্র বজ্র ও শিলাবৃষ্টি', shortLabel: 'শিলাবৃষ্টি' },
    fallback: { label: 'আংশিক মেঘলা', shortLabel: 'মেঘলা' },
    noData: { label: 'ডেটা নেই', shortLabel: '—' },
  },

  // ===========================================================================
  // বায়ুর মান (AQI ও PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'চমৎকার',
    good: 'ভালো',
    moderate: 'মাঝারি',
    poor: 'খারাপ',
    veryPoor: 'খুব খারাপ',
    hazardous: 'বিপজ্জনক',
  },

  pm25Quality: {
    excellent: 'চমৎকার',
    good: 'ভালো',
    moderate: 'মাঝারি',
    poor: 'খারাপ',
    veryPoor: 'খুব খারাপ',
    hazardous: 'বিপজ্জনক',
  },

  // ===========================================================================
  // চাঁদের দশা
  // ===========================================================================
  moon: {
    newMoon: 'অমাবস্যা',
    waxingCrescent: 'শুক্ল নবচন্দ্র',
    firstQuarter: 'প্রথম চতুর্থাংশ',
    waxingGibbous: 'বর্ধমান চাঁদ',
    fullMoon: 'পূর্ণিমা',
    waningGibbous: 'ক্ষয়িষ্ণু চাঁদ',
    lastQuarter: 'শেষ চতুর্থাংশ',
    waningCrescent: 'কৃষ্ণ নবচন্দ্র',
  },

  // ===========================================================================
  // মূল পর্দা
  // ===========================================================================
  home: {
    feelsLike: 'অনুভূত হচ্ছে {temp}',
    hourlyTitle: 'ঘণ্টাভিত্তিক',
    hourlyAria: 'ঘণ্টাভিত্তিক পূর্বাভাস',
    hourlyEarlier: 'আগে',
    hourlyLater: 'পরে',
    wellnessTitle: 'আবহাওয়া ও সুস্থতা',
    uvLowLink: 'এখন ইউভি কম ({uv}) →',
    tenDayTitle: '10 দিনের পূর্বাভাস',

    // «আবহাওয়া ও সুস্থতা» কার্ডসমূহ
    windTitle: 'বাতাস',
    windDirEmpty: 'দিক —',
    windGustsUpTo: ' · দমকা {gust} পর্যন্ত',
    humidityTitle: 'আর্দ্রতা',
    cloudCover: 'মেঘলা ভাব {value}',
    cloudCoverEmpty: 'মেঘলা ভাব —',
    pressureTitle: 'বায়ুচাপ',
    pressureLow: 'কম',
    pressureHigh: 'বেশি',
    pressureNormal: 'স্বাভাবিক',
    daylightTitle: 'দিনের আলো',
    uvTitle: 'ইউভি সূচক',
    uvMaxShort: '· সর্বোচ্চ {value}',
    airTitle: 'বায়ু',
    waterTitle: 'পানি',
    waterSubtitle: 'পৃষ্ঠের তাপমাত্রা',
    moonTitle: 'চাঁদের দশা',

    // হোমে মিনি-ম্যাপ
    miniMapTitle: 'বৃষ্টিপাতের মানচিত্র',
    miniMapLayerUnavailable: ' · স্তর অনুপলব্ধ',
    miniMapOpen: 'খুলুন',
    miniMapAria: 'বৃষ্টিপাতের মিনি-ম্যাপ · {city}। সম্পূর্ণ মানচিত্র খুলুন',
    miniMapFallback: 'মিনি-ম্যাপ সাময়িকভাবে অনুপলব্ধ — «মানচিত্র» বিভাগ ব্যবহার করুন',

    // তাপমাত্রার নিচে সংক্ষিপ্ত ইঙ্গিত (Hero)
    hints: {
      precipNouns: {
        thunder: {
          subject: 'বজ্রবৃষ্টি',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
        heavySnow: {
          subject: 'ভারী তুষারপাত',
          verbStop: 'কমে যাবে',
          verbStart: 'হতে পারে',
        },
        snow: {
          subject: 'তুষারপাত',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
        freezingRain: {
          subject: 'হিমশীতল বৃষ্টি',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
        drizzle: {
          subject: 'গুঁড়ি গুঁড়ি বৃষ্টি',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
        heavyRain: {
          subject: 'ভারী বৃষ্টি',
          verbStop: 'কমে যাবে',
          verbStart: 'হতে পারে',
        },
        rain: {
          subject: 'বৃষ্টি',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
        generic: {
          subject: 'বৃষ্টিপাত',
          verbStop: 'থেমে যাবে',
          verbStart: 'হতে পারে',
        },
      },
      soonMinutes: 'প্রায় {mins} মিনিটে',
      soonOneHour: 'প্রায় 1 ঘণ্টায়',
      soonTwoHours: 'প্রায় 2 ঘণ্টায়',
      soonHoursMin: 'প্রায় {h} ঘণ্টা {rem} মিনিটে',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: '{time}-এর মধ্যে {subject} {verbStop}',
      continuesHours: '{subject} আগামী কয়েক ঘণ্টা চলবে',
      startSoon: '{when} {subject} {verbStart}',
      startAfter: '{time}-এর পরে {subject} {verbStart}',
      fogClearsAt: '{time}-এর মধ্যে কুয়াশা কেটে যাবে',
      fogContinues: 'আগামী কয়েক ঘণ্টা কুয়াশা থাকবে',
      nightCooling: 'সকালের মধ্যে তাপমাত্রা {temp} পর্যন্ত নামবে',
      dryUntilSunset: 'সূর্যাস্ত পর্যন্ত আবহাওয়া শুষ্ক থাকবে',
      dryNextHours: 'আগামী কয়েক ঘণ্টা আবহাওয়া শুষ্ক থাকবে',
      currentPrecipPerHour: 'বৃষ্টিপাত: {amount}/ঘ',
      currentPrecipMins: '{mins} মিনিটে বৃষ্টিপাত: {amount}',
      currentPrecipHours: '{hours} ঘণ্টায় বৃষ্টিপাত: {amount}',
      currentPrecip: 'বৃষ্টিপাত: {amount}',
    },
  },

  // ===========================================================================
  // দিনের কার্ড (ডেস্কটপ, মোবাইল বিস্তারিত, সূর্যচাপ, পপওভার)
  // ===========================================================================
  dayCard: {
    colTime: 'সময়',
    colWeather: 'আবহাওয়া',
    colFeelsLike: 'অনুভূত',
    colWind: 'বাতাস, {unit}',
    colHumidity: 'আর্দ্রতা',
    colPressure: 'চাপ, {unit}',
    colPrecip: 'বৃষ্টিপাত',
    gustsTitle: '{value} {unit} পর্যন্ত দমকা বাতাস',
    sideUv: 'ইউভি সূচক',
    sideUvMax: 'ইউভি সূচক (সর্বোচ্চ)',
    sideAqi: 'বায়ু (AQI)',
    sideWaterTemp: 'পানির তাপমাত্রা',
    sideMoon: 'চাঁদ',
    sideMoonPhase: 'চাঁদের দশা',
    waterShort: 'পানি {temp}',
    uvShort: 'ইউভি {value} · {level}',
    daylightLabel: 'দিনের আলো',
    sunrise: 'সূর্যোদয়',
    sunset: 'সূর্যাস্ত',

    // মোবাইল বিস্তারিত দিনের পর্দা
    mobileDateRailAria: 'পূর্বাভাসের তারিখ বেছে নিন',
    mobileTempTitle: 'তাপমাত্রা, {unit}',
    mobileFeelsNote: 'নিচে — অনুভূত তাপমাত্রা',
    mobilePrecipTitle: 'বৃষ্টিপাতের সম্ভাবনা',
    mobileWindTitle: 'বাতাস, {unit}',
    mobileGustsNote: '↑ দমকা বাতাস',
    mobilePressureTitle: 'বায়ুচাপ, {unit}',
    mobileHumidityTitle: 'আর্দ্রতা',
    mobileUvTitle: 'ইউভি সূচক',
  },

  // ===========================================================================
  // «30 দিন» বিভাগ
  // ===========================================================================
  thirtyDay: {
    title: '30 দিন',
    legendForecastUntil: '{date} পর্যন্ত পূর্বাভাস ({days})',
    legendForecastGeneric: 'Open-Meteo পূর্বাভাস',
    legendClimate: '10 বছরের গড়',
    archiveLoading: 'গত 10 বছরের গড় ডেটা লোড হচ্ছে',
    archiveError: 'আর্কাইভ ডেটা সাময়িকভাবে অনুপলব্ধ। {error}',
    climateDivider: '{date} থেকে — 10 বছরের গড়',
    cellSourceClimate: '10 বছরের গড়',
    cellSourceForecast: 'পূর্বাভাস',
    cellSourcePast: 'অতীত দিন',
    cellAriaDay: '{todayPrefix}{date}, {source}, দিনে {dayTemp}, রাতে {nightTemp}',
    cellAriaEmpty: '{date}, ডেটা নেই',
    sheetTitleForecast: 'দৈনিক পূর্বাভাস',
    sheetTitleClimate: 'গড় মানসমূহ',
    sheetTitlePast: 'অতীত দিন',
    sheetClimateNote:
      '{years} বছরের ERA5 আর্কাইভের জলবায়ু গড় — এটি বিগত বছরগুলোর পরিসংখ্যান, সুনির্দিষ্ট পূর্বাভাস নয়।',
    sheetAction: 'বিস্তারিত',
  },

  // ===========================================================================
  // «ইউভি সূচক» বিভাগ
  // ===========================================================================
  uv: {
    title: 'ইউভি সূচক',
    daySelectorAria: 'ইউভি সূচকের জন্য দিন বেছে নিন',
    noDataTitle: 'ইউভি সূচকের ডেটা নেই',
    noDataDesc: 'এই শহরের দৈনিক ইউভি সূচকের পূর্বাভাস সাময়িকভাবে অনুপলব্ধ।',
    dayNoDataTitle: 'ইউভি সূচক · {day}',
    dayNoDataDesc: 'নির্বাচিত দিনের জন্য ইউভি সূচকের কোনো ডেটা নেই।',
    kickerCurrent: 'আজ · এখন ({time})',
    kickerDailyMax: '{day} · দিনের সর্বোচ্চ',
    dailyMaxWithPeak: 'দিনের সর্বোচ্চ {uv} · প্রায় {time}',
    dailyMaxOnly: 'দিনের সর্বোচ্চ {uv}',
    peakAround: 'সর্বোচ্চ প্রায় {time}',
    hourlyTitle: 'ঘণ্টাভিত্তিক',
    hourlyUnavailable: 'ঘণ্টাভিত্তিক ইউভি সূচকের ডেটা অনুপলব্ধ',
    hourlyPeakWithTier: 'সর্বোচ্চ প্রায় {peakTime} · {tierTime} থেকে «{level}»',
    hourlyLowAllDay: 'সারাদিন কম (0)',
    hourlyNoData: 'নির্বাচিত দিনের জন্য ঘণ্টাভিত্তিক ডেটা নেই।',
    legendNow: 'এখন',
    legendPeak: 'সর্বোচ্চ',
    barStatusNow: 'এখন',
    barStatusPeak: 'দিনের সর্বোচ্চ',
    barStatusUv: 'ইউভি {uv}',
    barStatusNoData: 'ডেটা নেই',
    scaleTitle: 'ইউভি সূচকের স্কেল',
    modalLevelsAria: 'ইউভি সূচকের মাত্রা',

    levels: {
      low: {
        label: 'কম',
        shortLabel: 'কম',
        advice: 'বাড়তি সুরক্ষার প্রয়োজন নেই — আপনি নিশ্চিন্তে বাইরে ঘুরতে পারেন।',
        protections: {
          glasses: 'কড়া রোদে চশমা',
        },
      },
      moderate: {
        label: 'মাঝারি',
        shortLabel: 'মাঝারি',
        advice: 'দুপুরে ছায়ায় থাকুন এবং SPF 30+ সানস্ক্রিন ব্যবহার করুন।',
        protections: {
          spf: 'SPF 30+',
          glasses: 'রোদচশমা',
          hat: 'টুপি',
        },
      },
      high: {
        label: 'বেশি',
        shortLabel: 'বেশি',
        advice:
          'SPF 50+, রোদচশমা ও টুপি আবশ্যক। 11:00 থেকে 16:00 পর্যন্ত সরাসরি রোদ এড়িয়ে চলুন।',
        protections: {
          spf: 'SPF 50+',
          hat: 'টুপি',
          glasses: 'রোদচশমা',
          shade: 'দুপুরে ছায়া',
        },
      },
      'very-high': {
        label: 'খুব বেশি',
        shortLabel: 'খুব বেশি',
        advice: '15–25 মিনিটে রোদে ত্বক পুড়ে যাওয়ার ঝুঁকি রয়েছে। সর্বোচ্চ সুরক্ষা ও ছায়া জরুরি।',
        protections: {
          spf: 'SPF 50+',
          hat: 'টুপি',
          glasses: 'রোদচশমা',
          clothes: 'ঢাকা পোশাক',
          shade: 'ঘরের ভেতর / ছায়া',
        },
      },
      extreme: {
        label: 'চরম',
        shortLabel: 'চরম',
        advice: 'সরাসরি রোদে থাকা বিপজ্জনক — দুপুরে ঘরের ভেতরে থাকাই নিরাপদ।',
        protections: {
          shade: 'ঘরের ভেতরে থাকুন',
          spf: 'SPF 50+',
          clothes: 'ঢাকা পোশাক',
          hat: 'টুপি',
          glasses: 'রোদচশমা',
        },
      },
    },
  },

  // ===========================================================================
  // আবহাওয়া মানচিত্র
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'বৃষ্টিপাত',
      temperature: 'তাপমাত্রা',
      wind: 'বাতাস',
      pressure: 'বায়ুচাপ',
      snow_depth: 'তুষারের গভীরতা',
      air_quality: 'বায়ু (PM2.5)',
    },
    layersAria: 'মানচিত্রের স্তর',
    controlsAria: 'মানচিত্র নিয়ন্ত্রণ',
    zoomIn: 'জুম ইন',
    zoomOut: 'জুম আউট',
    recenterCity: 'বর্তমান অবস্থানে যান',
    pause: 'বিরতি',
    play: 'চালান',
    prevStep: 'আগের ধাপ',
    nextStep: 'পরের ধাপ',
    timelineAria: 'মানচিত্রের সময়রেখা',
    closeProbeAria: 'তথ্য বন্ধ করুন',
    mobileScaleAria: 'স্কেল: {layer}, {unit}',
    allLayersDisabled: 'মানচিত্রের সব স্তর বন্ধ আছে — «সেটিংস» থেকে প্রয়োজনীয় স্তর চালু করুন',
    layerUnsupported: 'নির্বাচিত স্তরটি এই মডেলে সমর্থিত নয়',
    loadingLayer: 'স্তর লোড হচ্ছে…',
    loadingLayerShown: ' (দেখানো হচ্ছে: {layer}, {time})',
    loadingLayers: 'স্তরগুলো লোড হচ্ছে…',
    modelPrefix: 'মডেল: ',
    unavailableTitle: 'মানচিত্র অনুপলব্ধ',
    unavailableFallbackNote: 'অ্যাপের অন্যান্য বিভাগ স্বাভাবিকভাবেই কাজ করছে।',
    webglError: 'মানচিত্র অনুপলব্ধ (WebGL2): {message}',
    webglGenericError: 'WebGL2 মানচিত্র চালু করা যায়নি',
    basemapError: 'মানচিত্রের বেসম্যাপ লোড করা যায়নি',
    layerAttachError: 'মানচিত্রের স্তর যুক্ত করা যায়নি',
    layerLoadError: 'আবহাওয়া স্তর লোড করতে ত্রুটি হয়েছে',
    layerUpdateError: 'আবহাওয়া স্তর আপডেট করতে ত্রুটি হয়েছে',
    manifestError: 'Open-Meteo আবহাওয়া মানচিত্রের ম্যানিফেস্ট লোড করা যায়নি',
    invalidManifestError: 'অবৈধ ম্যানিফেস্ট: {modelId}',
  },

  // ===========================================================================
  // শহর অনুসন্ধান ও পছন্দের তালিকা (মোডাল)
  // ===========================================================================
  search: {
    modalTitle: 'শহর',
    inputPlaceholder: 'শহর খুঁজুন',
    inputAria: 'শহর খুঁজুন',
    clearAria: 'অনুসন্ধান মুছুন',
    searching: 'শহর খোঁজা হচ্ছে…',
    searchingShort: 'খোঁজা হচ্ছে…',
    empty: 'কিছু পাওয়া যায়নি',
    emptyFavorites: 'এখনো কোনো পছন্দের শহর নেই',
    favoritesLabel: 'পছন্দের তালিকা',
    resultsAria: 'অনুসন্ধানের ফলাফল',
    removeCityFavoriteAria: '{city}-কে পছন্দের তালিকা থেকে সরান',
    addCityFavoriteAria: '{city}-কে পছন্দের তালিকায় যোগ করুন',
    removeFavoriteTitle: 'পছন্দের তালিকা থেকে সরান',
    addFavoriteTitle: 'পছন্দের তালিকায় যোগ করুন',
  },

  // ===========================================================================
  // প্রথম চালু (শহর নির্বাচন)
  // ===========================================================================
  onboarding: {
    themeLight: 'হালকা',
    themeDark: 'ডার্ক',
    languageAria: 'ইন্টারফেসের ভাষা',
    title: 'আপনার শহর বা এলাকা বেছে নিন',
    subtitle:
      'আবহাওয়ার পূর্বাভাস দেখতে একটি স্থান নির্বাচন করুন। আপনি পরে এটি পরিবর্তন করতে পারবেন।',
    placeholder: 'যেমন: ঢাকা, কলকাতা, টোকিও…',
    locateButton: 'আমার অবস্থান নির্ণয় করুন',
    locatingButton: 'অবস্থান নির্ণয় হচ্ছে…',
    geoError: 'অবস্থান পাওয়া যায়নি — অনুগ্রহ করে খুঁজে আপনার শহর বেছে নিন',
    popularLabel: 'জনপ্রিয় শহর',
  },

  // ===========================================================================
  // সেটিংস
  // ===========================================================================
  settings: {
    title: 'সেটিংস',
    reset: 'রিসেট করুন',
    appearanceTitle: 'চেহারা ও ডেটা',
    languageLabel: 'ভাষা',
    themeSystem: 'সিস্টেম',
    themeLight: 'হালকা',
    themeDark: 'ডার্ক',
    refreshLabel: 'পূর্বাভাস আপডেট',
    refreshButton: 'আপডেট করুন',
    refreshingButton: 'আপডেট হচ্ছে…',
    updatedAt: 'সর্বশেষ আপডেট: {time}',
    updatedLoaded: 'ডেটা লোড হয়েছে',
    updatedNever: 'এখনো আপডেট হয়নি',
    cachedCopyAt: '{time}-এর সংরক্ষিত অনুলিপি',
    cachedCopy: 'সংরক্ষিত অনুলিপি দেখানো হচ্ছে',
    refreshErrorWithCache:
      'পূর্বাভাস আপডেট করা যায়নি। {error} আগে লোড করা ডেটা দেখানো হচ্ছে।',
    refreshErrorNoCache: 'পূর্বাভাস লোড করা যায়নি। {error}',
    offlineCachedBanner:
      'আবহাওয়া সেবার সাথে সংযোগ নেই। সংরক্ষিত ডেটা দেখানো হচ্ছে{atTime}।',
    offlineCachedAt: ' ({time}-এর)',

    unitsTitle: 'পরিমাপের একক',
    unitTemp: 'তাপমাত্রা',
    unitWind: 'বাতাসের গতি',
    unitPressure: 'বায়ুচাপ',

    groupTabsTitle: 'নেভিগেশন বিভাগ',
    groupTabsSub: 'আপনি মেনু থেকে অপ্রয়োজনীয় ট্যাব লুকিয়ে রাখতে পারেন',
    groupMapLayersTitle: 'মানচিত্রের স্তর',
    groupMapLayersSub: '«মানচিত্র» বিভাগে কোন আবহাওয়া স্তরগুলো দেখাবে তা বেছে নিন',
    groupMapControlsTitle: 'মানচিত্রের বিকল্প',
    groupMapControlsSub: 'মানচিত্রটি নিজের মতো সাজিয়ে নিন',
    groupHomeTitle: 'হোম স্ক্রিনে',
    groupHomeSub: 'নিজের মতো করে হোম স্ক্রিন সাজান',
    groupMetricsTitle: 'সূচকসমূহ',
    groupMetricsSub: 'সব জায়গায় একসাথে প্রযোজ্য: টেবিল, কার্ড ও ইঙ্গিতে',
    groupExtraTitle: 'অতিরিক্ত',

    miniMapPlacementLabel: 'মানচিত্র কোথায় দেখাবে',
    miniMapBelowHourly: '«ঘণ্টাভিত্তিক» অংশের নিচে',
    miniMapBelowHero: 'সারাংশের নিচে',
    miniMapAuto: 'অটো',
    miniMapAutoDesc:
      'আগামী 2 ঘণ্টার মধ্যে বৃষ্টিপাতের সম্ভাবনা থাকলে মানচিত্রটি বর্তমান আবহাওয়ার ঠিক নিচে দেখাবে। বাকি সময় ঘণ্টাভিত্তিক পূর্বাভাসের নিচে থাকবে।',

    resetModalTitle: 'সেটিংস রিসেট করবেন?',
    resetModalText:
      'থিম, পরিমাপের একক ও উইজেটগুলো মূল অবস্থায় ফিরে যাবে। পছন্দের শহরগুলো সংরক্ষিত থাকবে।',

    toggles: {
      tabMap: {
        label: '«মানচিত্র» ট্যাব',
        desc: 'Open-Meteo ইন্টারঅ্যাক্টিভ আবহাওয়া মানচিত্র',
      },
      tabThirtyDay: {
        label: '«30 দিন» ট্যাব',
        desc: 'নির্দিষ্ট দিন বেছে নেওয়ার ক্যালেন্ডার',
      },
      tabUv: {
        label: '«ইউভি সূচক» ট্যাব',
        desc: 'নির্দেশিকা, ঘণ্টাভিত্তিক গ্রাফ ও স্কেল',
      },
      mapLayerPrecipitation: {
        label: 'বৃষ্টিপাত',
        desc: 'বৃষ্টি ও তুষারপাতের তীব্রতা (মিমি/ঘ)',
      },
      mapLayerTemperature: {
        label: 'তাপমাত্রা',
        desc: '2 মিটার উচ্চতায় বাতাসের তাপমাত্রা',
      },
      mapLayerWind: {
        label: 'বাতাস',
        desc: 'বাতাসের গতি ও কণা অ্যানিমেশন',
      },
      mapLayerPressure: {
        label: 'বায়ুচাপ',
        desc: 'বায়ুমণ্ডলীয় চাপ ও সমচাপ রেখা',
      },
      mapLayerSnowDepth: {
        label: 'তুষারের গভীরতা',
        desc: 'তুষারস্তরের পুরুত্ব (সেমি)',
      },
      mapLayerAirQuality: {
        label: 'বায়ু (PM2.5)',
        desc: 'সূক্ষ্ম কণাজনিত বায়ুদূষণ',
      },
      mapZoomButtons: {
        label: 'মানচিত্রে জুম বাটন',
        desc: 'মানচিত্রে + ও − বাটন; জেসচার ও স্ক্রল জুম সবসময় কাজ করে',
      },
      mapLeftHand: {
        label: 'বাঁ-হাতি মোড',
        desc: '«মানচিত্র» বিভাগের বাটনগুলো বিপরীত পাশে সরিয়ে নেয়',
      },
      homeHourly: {
        label: 'ঘণ্টাভিত্তিক',
        desc: 'আগামী 24 ঘণ্টার পূর্বাভাস',
      },
      homeMiniMap: {
        label: 'বৃষ্টিপাতের মানচিত্র',
        desc: 'বর্তমান শহরের ওপর লাইভ বৃষ্টিপাতের স্তর',
      },
      homeWellness: {
        label: 'আবহাওয়া ও সুস্থতা',
        desc: 'বিভিন্ন সূচকসহ কার্ডসমূহ',
      },
      homeTenDayChart: {
        label: '10 দিনের গ্রাফ',
        desc: 'তাপমাত্রার ওঠানামাসহ 10 দিনের পূর্বাভাস',
      },
      homeDayCards: {
        label: 'দৈনিক বিস্তারিত পূর্বাভাস',
        desc: 'প্রতিদিনের বিস্তারিত তথ্যসহ কার্ডের তালিকা',
      },
      showDescription: {
        label: 'আবহাওয়ার শাব্দিক বিবরণ',
        desc: 'যেমন: «ঘন মেঘলা», «হালকা তুষারপাত»',
      },
      showFeelsLike: {
        label: 'অনুভূত তাপমাত্রা',
        desc: 'শরীরে যেমন তাপমাত্রা অনুভূত হয়',
      },
      showWind: {
        label: 'বাতাস ও দিক',
        desc: 'বাতাসের গতি ও দিক দেখায়',
      },
      showWindGusts: {
        label: 'দমকা বাতাস',
        desc: 'দমকা হাওয়া গড় গতির চেয়ে অনেক বেশি হলে দেখায়',
      },
      showHumidity: {
        label: 'আর্দ্রতা',
        desc: 'বাতাসের আপেক্ষিক আর্দ্রতা',
      },
      showPressure: {
        label: 'বায়ুচাপ',
        desc: 'নির্বাচিত এককে (মিমি পারদ / hPa)',
      },
      showPrecipitation: {
        label: 'বৃষ্টিপাত (মিমি / %)',
        desc: 'বৃষ্টিপাতের পরিমাণ ও সম্ভাবনা',
      },
      showDaylight: {
        label: 'দিনের আলো',
        desc: 'সূর্যোদয়, সূর্যাস্ত ও দিনের দৈর্ঘ্য',
      },
      showUvIndex: {
        label: 'ইউভি সূচক',
        desc: 'অতিবেগুনি রশ্মির মাত্রা',
      },
      showAirQuality: {
        label: 'বায়ুর মান (AQI)',
        desc: 'সূক্ষ্ম কণার ভিত্তিতে বায়ুদূষণের সূচক',
      },
      showWaterTemp: {
        label: 'পানির তাপমাত্রা',
        desc: 'সমুদ্রতীরবর্তী নয় এমন শহরে দেখায় না',
      },
      showMoonPhase: {
        label: 'চাঁদের দশা',
        desc: 'নির্দিষ্ট দিনে চাঁদের আকার',
      },
      hideUvOnHomeWhenLow: {
        label: 'ইউভি ≤ 2 হলে লুকান',
        desc: 'ইউভি বেড়ে গেলে কার্ডটি নিজে থেকেই দেখাবে',
      },
      enableGeolocation: {
        label: '«আমার অবস্থান» দেখান',
        desc: 'বাটনে চাপ দিলেই কেবল অবস্থানের অনুমতি চাওয়া হয়',
      },
      weatherAnimations: {
        label: 'আবহাওয়া অ্যানিমেশন',
        desc: 'প্রধান কার্ডের পটভূমিতে পানির ঝিলিক ও বৃষ্টিপাতের গতি',
      },
    },
  },

  // ===========================================================================
  // বিজ্ঞপ্তি, ব্যানার ও লোডিং পর্দা
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'সেটিংস সংরক্ষণ করা যায়নি — লোকাল স্টোরেজ পূর্ণ হয়ে গেছে।',
    storageFavoritesFull:
      'পছন্দের শহরগুলো সংরক্ষণ করা যায়নি — লোকাল স্টোরেজ পূর্ণ হয়ে গেছে।',
    storageActiveCityFull:
      'নির্বাচিত শহর সংরক্ষণ করা যায়নি — লোকাল স্টোরেজ পূর্ণ হয়ে গেছে।',
    geoUnavailable: 'লোকেশন সেবা অনুপলব্ধ',
    geoPermissionDenied: 'অবস্থানের অনুমতি দেওয়া হয়নি',
    geoTimeout: 'সময়মতো অবস্থান নির্ণয় করা যায়নি',
    geoFailed: 'অবস্থান নির্ণয় করা যায়নি',
    forecastLoadErrorTitle: 'পূর্বাভাস লোড করা যায়নি: {city}',
    forecastLoading: 'পূর্বাভাস লোড হচ্ছে: {city}…',
  },

  // ===========================================================================
  // নেটওয়ার্ক ও সেবার ত্রুটি
  // ===========================================================================
  errors: {
    rateLimited: 'অনেক বেশি অনুরোধ পাঠানো হয়েছে। এক মিনিট পর চেষ্টা করুন।',
    server5xxSearch: 'অনুসন্ধান সেবা সাময়িকভাবে অনুপলব্ধ (ত্রুটি {code})।',
    server5xxArchive: 'আর্কাইভ ডেটা সেবা সাময়িকভাবে অনুপলব্ধ (ত্রুটি {code})।',
    server5xxForecast: 'আবহাওয়া সেবা সাময়িকভাবে অনুপলব্ধ (ত্রুটি {code})।',
    httpGeneric: 'সেবা থেকে একটি ত্রুটি এসেছে ({code})।',
    offline: 'ইন্টারনেট সংযোগ নেই।',
    networkSearch: 'অনুসন্ধান সেবার সাথে সংযোগ নেই। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।',
    networkArchive: 'আর্কাইভ ডেটা সেবার সাথে সংযোগ নেই।',
    networkMap: 'মানচিত্র সেবার সাথে সংযোগ নেই।',
    networkForecast: 'আবহাওয়া সেবার সাথে সংযোগ নেই। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।',
    timeout: 'সেবা থেকে সাড়া আসতে অনেক দেরি হচ্ছে। আবার চেষ্টা করুন।',
    parseError: 'অবৈধ ডেটা পাওয়া গেছে।',
    genericSearch: 'অনুসন্ধান সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।',
    genericArchive: 'আর্কাইভ ডেটা লোড করা যায়নি।',
    genericMap: 'মানচিত্রের ডেটা লোড করা যায়নি।',
    genericForecast: 'পূর্বাভাস লোড করা যায়নি। আবার চেষ্টা করুন।',
  },
};
