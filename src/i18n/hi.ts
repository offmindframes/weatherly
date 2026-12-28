/**
 * Weatherly इंटरफ़ेस के लिए हिंदी शब्दकोश।
 *
 * ऐप के सभी यूज़र-फ़ेसिंग टेक्स्ट इस फ़ाइल में संग्रहीत हैं।
 * {city}, {temp}, {time} जैसे प्लेसहोल्डर के नाम न बदलें।
 */

import type { TranslationDict } from './types';

export const hi: TranslationDict = {
  locale: 'hi-IN',
  decimalSep: '.',

  // ===========================================================================
  // सामान्य बटन और संक्षिप्त लेबल
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'बंद करें',
    cancel: 'रद्द करें',
    retry: 'फिर से कोशिश करें',
    hide: 'छिपाएँ',
    add: 'जोड़ें',
    moreDetails: 'विस्तार से',
    myLocation: 'मेरा स्थान',
    noData: 'कोई डेटा नहीं',
    now: 'अभी',
    today: 'आज',
    tomorrow: 'कल',
    yesterday: 'बीता कल',
    day: 'दिन',
    night: 'रात',
    pastDay: 'बीता दिन',
    pastDayBadge: 'बीता दिन',
    factBadge: 'वास्तविक',
    factBadgeLower: 'वास्तविक',
    avgShort: 'औसत',
    avgForYears: '{years} वर्ष का औसत',
    avgForYearsLower: '{years} वर्ष का औसत',
  },

  // ===========================================================================
  // नेविगेशन और ऊपरी बार
  // ===========================================================================
  nav: {
    navigationAria: 'नेविगेशन',
    sectionsAria: 'अनुभाग',
    mobileNavigationAria: 'मोबाइल नेविगेशन',
    brandToHomeAria: 'Weatherly — होम पर जाएँ',
    toHomeAria: 'होम पर जाएँ',
    home: 'होम',
    map: 'मानचित्र',
    thirtyDay: '30 दिन',
    uv: 'यूवी इंडेक्स',
    settings: 'सेटिंग्स',
    favorites: 'पसंदीदा',
    searchCityAria: 'शहर खोजें · {city}',
    locateMe: 'मेरा स्थान',
    locating: 'खोज रहे हैं…',
    locatingShort: 'पता लगा रहे हैं…',
    refreshForecastAria: 'पूर्वानुमान रीफ़्रेश करें',
    lightThemeTitle: 'लाइट थीम',
    darkThemeTitle: 'डार्क थीम',
    enableLightThemeAria: 'लाइट थीम चालू करें',
    enableDarkThemeAria: 'डार्क थीम चालू करें',
    toggleThemeTitle: 'थीम बदलें',
    removeFavoriteAria: 'पसंदीदा से हटाएँ · {city}',
    addFavoriteAria: 'पसंदीदा में जोड़ें · {city}',
  },

  // ===========================================================================
  // माप की इकाइयाँ और दिशाएँ
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'मी/से',
    windKmh: 'किमी/घं',
    pressureMmhg: 'मिमी पारा',
    pressureHpa: 'hPa',
    precipMm: 'मिमी',
    precipMmPerHour: 'मिमी/घं',
    snowCm: 'सेमी',
    airPmUnit: 'µg/m³',
    compass: ['उ', 'उपू', 'पू', 'दपू', 'द', 'दप', 'प', 'उप'] as const,
  },

  // ===========================================================================
  // तिथियाँ, सप्ताह के दिन, दिन के उजाले की अवधि
  // ===========================================================================
  dates: {
    // 0 = रविवार .. 6 = शनिवार (Date.getDay() क्रम)
    weekdaysShort: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'] as const,
    weekdaysFull: [
      'रविवार',
      'सोमवार',
      'मंगलवार',
      'बुधवार',
      'गुरुवार',
      'शुक्रवार',
      'शनिवार',
    ] as const,
    // कैलेंडर स्तंभ शीर्षक (सोम–रवि)
    weekdaysCalendar: ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'] as const,
    monthsGenitive: [
      'जनवरी',
      'फ़रवरी',
      'मार्च',
      'अप्रैल',
      'मई',
      'जून',
      'जुलाई',
      'अगस्त',
      'सितंबर',
      'अक्टूबर',
      'नवंबर',
      'दिसंबर',
    ] as const,
    monthsShort: [
      'जन',
      'फ़र',
      'मार्च',
      'अप्रै',
      'मई',
      'जून',
      'जुला',
      'अग',
      'सित',
      'अक्टू',
      'नवं',
      'दिस',
    ] as const,
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} घं {m} मि',
    polarNight: 'ध्रुवीय रात',
    polarDay: 'ध्रुवीय दिन',
    sunNeverRises: 'सूर्योदय नहीं होता',
    sunNeverSets: 'सूर्यास्त नहीं होता',
    daysPlural: {
      one: '{n} दिन',
      few: '{n} दिन',
      many: '{n} दिन',
    },
  },

  // ===========================================================================
  // दिन के प्रहर
  // ===========================================================================
  dayParts: {
    morning: 'सुबह',
    day: 'दिन में',
    evening: 'शाम',
    night: 'रात में',
  },

  // ===========================================================================
  // मौसम की स्थितियाँ (WMO कोड)
  // ===========================================================================
  wmo: {
    0: { label: 'साफ़ मौसम', shortLabel: 'साफ़' },
    1: { label: 'अधिकतर साफ़', shortLabel: 'हल्के बादल' },
    2: { label: 'आंशिक रूप से बादल', shortLabel: 'बादल' },
    3: { label: 'घने बादल', shortLabel: 'घने बादल' },
    45: { label: 'कोहरा', shortLabel: 'कोहरा' },
    48: { label: 'पाला और कोहरा', shortLabel: 'कोहरा' },
    51: { label: 'हल्की बूंदाबांदी', shortLabel: 'बूंदाबांदी' },
    53: { label: 'बूंदाबांदी', shortLabel: 'बूंदाबांदी' },
    55: { label: 'तेज़ बूंदाबांदी', shortLabel: 'बूंदाबांदी' },
    56: { label: 'बर्फ़ीली बूंदाबांदी', shortLabel: 'पाला' },
    57: { label: 'तेज़ बर्फ़ीली बूंदाबांदी', shortLabel: 'पाला' },
    61: { label: 'हल्की बारिश', shortLabel: 'बारिश' },
    63: { label: 'बारिश', shortLabel: 'बारिश' },
    65: { label: 'तेज़ बारिश', shortLabel: 'तेज़ बारिश' },
    66: { label: 'बर्फ़ीली बारिश', shortLabel: 'बर्फ़ीली बारिश' },
    67: { label: 'तेज़ बर्फ़ीली बारिश', shortLabel: 'बर्फ़ीली बारिश' },
    71: { label: 'हल्की बर्फ़बारी', shortLabel: 'बर्फ़बारी' },
    73: { label: 'बर्फ़बारी', shortLabel: 'बर्फ़बारी' },
    75: { label: 'तेज़ बर्फ़बारी', shortLabel: 'हिमपात' },
    77: { label: 'बर्फ़ के कण', shortLabel: 'बर्फ़बारी' },
    80: { label: 'हल्की बौछार', shortLabel: 'बारिश' },
    81: { label: 'बौछार', shortLabel: 'बौछार' },
    82: { label: 'तेज़ बौछार', shortLabel: 'बौछार' },
    85: { label: 'हिमपात', shortLabel: 'बर्फ़बारी' },
    86: { label: 'तेज़ हिमपात', shortLabel: 'हिमपात' },
    95: { label: 'गरज के साथ बारिश', shortLabel: 'आँधी-गरज' },
    96: { label: 'ओलों के साथ आँधी', shortLabel: 'ओले' },
    99: { label: 'तेज़ आँधी और ओले', shortLabel: 'ओले' },
    fallback: { label: 'आंशिक रूप से बादल', shortLabel: 'बादल' },
    noData: { label: 'कोई डेटा नहीं', shortLabel: '—' },
  },

  // ===========================================================================
  // वायु गुणवत्ता (AQI और PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'उत्कृष्ट',
    good: 'अच्छा',
    moderate: 'मध्यम',
    poor: 'खराब',
    veryPoor: 'बहुत खराब',
    hazardous: 'खतरनाक',
  },

  pm25Quality: {
    excellent: 'उत्कृष्ट',
    good: 'अच्छी',
    moderate: 'मध्यम',
    poor: 'खराब',
    veryPoor: 'बहुत खराब',
    hazardous: 'खतरनाक',
  },

  // ===========================================================================
  // चंद्र कलाएँ
  // ===========================================================================
  moon: {
    newMoon: 'अमावस्या',
    waxingCrescent: 'शुक्ल बालचंद्र',
    firstQuarter: 'शुक्ल अष्टमी',
    waxingGibbous: 'बढ़ता चाँद',
    fullMoon: 'पूर्णिमा',
    waningGibbous: 'घटता चाँद',
    lastQuarter: 'कृष्ण अष्टमी',
    waningCrescent: 'कृष्ण बालचंद्र',
  },

  // ===========================================================================
  // मुख्य स्क्रीन
  // ===========================================================================
  home: {
    feelsLike: '{temp} जैसा महसूस',
    hourlyTitle: 'घंटे के अनुसार',
    hourlyAria: 'प्रति घंटा पूर्वानुमान',
    hourlyEarlier: 'पहले',
    hourlyLater: 'बाद में',
    wellnessTitle: 'मौसम और स्वास्थ्य',
    uvLowLink: 'अभी यूवी कम है ({uv}) →',
    tenDayTitle: '10 दिनों का पूर्वानुमान',

    // «मौसम और स्वास्थ्य» कार्ड
    windTitle: 'हवा',
    windDirEmpty: 'दिशा —',
    windGustsUpTo: ' · झोंके {gust} तक',
    humidityTitle: 'आर्द्रता',
    cloudCover: 'बादल {value}',
    cloudCoverEmpty: 'बादल —',
    pressureTitle: 'वायुदाब',
    pressureLow: 'कम',
    pressureHigh: 'अधिक',
    pressureNormal: 'सामान्य',
    daylightTitle: 'दिन की अवधि',
    uvTitle: 'यूवी इंडेक्स',
    uvMaxShort: '· अधि. {value}',
    airTitle: 'वायु',
    waterTitle: 'पानी',
    waterSubtitle: 'सतह का तापमान',
    moonTitle: 'चंद्र कला',

    // होम पर मिनी-मैप
    miniMapTitle: 'वर्षा मानचित्र',
    miniMapLayerUnavailable: ' · लेयर उपलब्ध नहीं',
    miniMapOpen: 'खोलें',
    miniMapAria: 'वर्षा मिनी-मैप · {city}। पूरा मानचित्र खोलें',
    miniMapFallback: 'मिनी-मैप अभी उपलब्ध नहीं है — «मानचित्र» अनुभाग खोलें',

    // तापमान के नीचे संक्षिप्त संकेत (Hero)
    hints: {
      precipNouns: {
        thunder: {
          subject: 'गरज के साथ बारिश',
          verbStop: 'थम जाएगी',
          verbStart: 'की संभावना है',
        },
        heavySnow: {
          subject: 'तेज़ बर्फ़बारी',
          verbStop: 'धीमी पड़ जाएगी',
          verbStart: 'की संभावना है',
        },
        snow: {
          subject: 'बर्फ़बारी',
          verbStop: 'थम जाएगी',
          verbStart: 'की संभावना है',
        },
        freezingRain: {
          subject: 'बर्फ़ीली बारिश',
          verbStop: 'थम जाएगी',
          verbStart: 'की संभावना है',
        },
        drizzle: {
          subject: 'बूंदाबांदी',
          verbStop: 'रुक जाएगी',
          verbStart: 'की संभावना है',
        },
        heavyRain: {
          subject: 'तेज़ बारिश',
          verbStop: 'कम हो जाएगी',
          verbStart: 'की संभावना है',
        },
        rain: {
          subject: 'बारिश',
          verbStop: 'रुक जाएगी',
          verbStart: 'की संभावना है',
        },
        generic: {
          subject: 'वर्षा',
          verbStop: 'थम जाएगी',
          verbStart: 'की संभावना है',
        },
      },
      soonMinutes: 'लगभग {mins} मिनट में',
      soonOneHour: 'लगभग 1 घंटे में',
      soonTwoHours: 'लगभग 2 घंटे में',
      soonHoursMin: 'लगभग {h} घं {rem} मि में',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: '{time} बजे तक {subject} {verbStop}',
      continuesHours: '{subject} अगले कुछ घंटों तक जारी रहेगी',
      startSoon: '{when} {subject} {verbStart}',
      startAfter: '{time} बजे के बाद {subject} {verbStart}',
      fogClearsAt: '{time} बजे तक कोहरा छँट जाएगा',
      fogContinues: 'कोहरा अगले कुछ घंटों तक बना रहेगा',
      nightCooling: 'सुबह तक तापमान {temp} तक गिर जाएगा',
      dryUntilSunset: 'सूर्यास्त तक मौसम शुष्क रहेगा',
      dryNextHours: 'अगले कुछ घंटे मौसम शुष्क रहेगा',
      currentPrecipPerHour: 'वर्षा: {amount}/घं',
      currentPrecipMins: '{mins} मिनट में वर्षा: {amount}',
      currentPrecipHours: '{hours} घंटे में वर्षा: {amount}',
      currentPrecip: 'वर्षा: {amount}',
    },
  },

  // ===========================================================================
  // दिन का कार्ड (डेस्कटॉप, मोबाइल विवरण, सूर्य चाप, पॉपओवर)
  // ===========================================================================
  dayCard: {
    colTime: 'समय',
    colWeather: 'मौसम',
    colFeelsLike: 'महसूस',
    colWind: 'हवा, {unit}',
    colHumidity: 'आर्द्रता',
    colPressure: 'दाब, {unit}',
    colPrecip: 'वर्षा',
    gustsTitle: '{value} {unit} तक के झोंके',
    sideUv: 'यूवी इंडेक्स',
    sideUvMax: 'यूवी इंडेक्स (अधि.)',
    sideAqi: 'वायु (AQI)',
    sideWaterTemp: 'पानी का तापमान',
    sideMoon: 'चंद्रमा',
    sideMoonPhase: 'चंद्र कला',
    waterShort: 'पानी {temp}',
    uvShort: 'यूवी {value} · {level}',
    daylightLabel: 'दिन की अवधि',
    sunrise: 'सूर्योदय',
    sunset: 'सूर्यास्त',

    // मोबाइल विस्तृत दिन स्क्रीन
    mobileDateRailAria: 'पूर्वानुमान की तिथि चुनें',
    mobileTempTitle: 'तापमान, {unit}',
    mobileFeelsNote: 'नीचे — जैसा महसूस होता है',
    mobilePrecipTitle: 'वर्षा की संभावना',
    mobileWindTitle: 'हवा, {unit}',
    mobileGustsNote: '↑ हवा के झोंके',
    mobilePressureTitle: 'वायुदाब, {unit}',
    mobileHumidityTitle: 'आर्द्रता',
    mobileUvTitle: 'यूवी इंडेक्स',
  },

  // ===========================================================================
  // «30 दिन» अनुभाग
  // ===========================================================================
  thirtyDay: {
    title: '30 दिन',
    legendForecastUntil: '{date} तक पूर्वानुमान ({days})',
    legendForecastGeneric: 'Open-Meteo पूर्वानुमान',
    legendClimate: '10 वर्ष का औसत',
    archiveLoading: 'पिछले 10 वर्षों का औसत डेटा लोड हो रहा है',
    archiveError: 'आर्काइव डेटा अभी उपलब्ध नहीं है। {error}',
    climateDivider: '{date} से — 10 वर्ष का औसत',
    cellSourceClimate: '10 वर्ष का औसत',
    cellSourceForecast: 'पूर्वानुमान',
    cellSourcePast: 'बीता दिन',
    cellAriaDay: '{todayPrefix}{date}, {source}, दिन में {dayTemp}, रात में {nightTemp}',
    cellAriaEmpty: '{date}, कोई डेटा नहीं',
    sheetTitleForecast: 'दैनिक पूर्वानुमान',
    sheetTitleClimate: 'औसत आंकड़े',
    sheetTitlePast: 'बीता दिन',
    sheetClimateNote:
      '{years} वर्षों के ERA5 आर्काइव पर आधारित जलवायु औसत — यह पिछले वर्षों का सांख्यिकीय डेटा है, सटीक पूर्वानुमान नहीं।',
    sheetAction: 'विस्तार से',
  },

  // ===========================================================================
  // «यूवी इंडेक्स» अनुभाग
  // ===========================================================================
  uv: {
    title: 'यूवी इंडेक्स',
    daySelectorAria: 'यूवी इंडेक्स के लिए दिन चुनें',
    noDataTitle: 'यूवी इंडेक्स का डेटा उपलब्ध नहीं',
    noDataDesc: 'इस शहर के लिए दैनिक यूवी इंडेक्स पूर्वानुमान अभी उपलब्ध नहीं है।',
    dayNoDataTitle: 'यूवी इंडेक्स · {day}',
    dayNoDataDesc: 'चुने गए दिन के लिए यूवी इंडेक्स का डेटा उपलब्ध नहीं है।',
    kickerCurrent: 'आज · अभी ({time})',
    kickerDailyMax: '{day} · दिन का अधिकतम',
    dailyMaxWithPeak: 'अधिकतम {uv} · लगभग {time}',
    dailyMaxOnly: 'दिन का अधिकतम {uv}',
    peakAround: 'लगभग {time} बजे चरम',
    hourlyTitle: 'घंटे के अनुसार',
    hourlyUnavailable: 'प्रति घंटा यूवी इंडेक्स डेटा उपलब्ध नहीं है',
    hourlyPeakWithTier: 'लगभग {peakTime} बजे चरम · {tierTime} से «{level}»',
    hourlyLowAllDay: 'पूरे दिन कम (0)',
    hourlyNoData: 'चुने गए दिन के लिए प्रति घंटा डेटा उपलब्ध नहीं है।',
    legendNow: 'अभी',
    legendPeak: 'चरम',
    barStatusNow: 'अभी',
    barStatusPeak: 'दिन का चरम',
    barStatusUv: 'यूवी {uv}',
    barStatusNoData: 'डेटा नहीं',
    scaleTitle: 'यूवी इंडेक्स पैमाना',
    modalLevelsAria: 'यूवी इंडेक्स के स्तर',

    levels: {
      low: {
        label: 'कम',
        shortLabel: 'कम',
        advice: 'अतिरिक्त सुरक्षा की आवश्यकता नहीं है — आप आराम से बाहर घूम सकते हैं।',
        protections: {
          glasses: 'तेज़ धूप में चश्मा',
        },
      },
      moderate: {
        label: 'मध्यम',
        shortLabel: 'मध्यम',
        advice: 'दोपहर में छाया में रहें और SPF 30+ सनस्क्रीन का उपयोग करें।',
        protections: {
          spf: 'SPF 30+',
          glasses: 'धूप का चश्मा',
          hat: 'टोपी',
        },
      },
      high: {
        label: 'अधिक',
        shortLabel: 'अधिक',
        advice:
          'SPF 50+, धूप का चश्मा और टोपी ज़रूरी है। 11:00 से 16:00 के बीच सीधी धूप से बचें।',
        protections: {
          spf: 'SPF 50+',
          hat: 'टोपी',
          glasses: 'धूप का चश्मा',
          shade: 'दोपहर में छाया',
        },
      },
      'very-high': {
        label: 'बहुत अधिक',
        shortLabel: 'बहुत अधिक',
        advice: '15–25 मिनट में धूप से त्वचा झुलसने का खतरा है। पूरी सुरक्षा और छाया ज़रूरी है।',
        protections: {
          spf: 'SPF 50+',
          hat: 'टोपी',
          glasses: 'धूप का चश्मा',
          clothes: 'पूरे ढके कपड़े',
          shade: 'अंदर / छाया में रहें',
        },
      },
      extreme: {
        label: 'अत्यधिक',
        shortLabel: 'अत्यधिक',
        advice: 'सीधी धूप में रहना खतरनाक है — दोपहर में घर के अंदर रहना बेहतर होगा।',
        protections: {
          shade: 'घर के अंदर रहें',
          spf: 'SPF 50+',
          clothes: 'पूरे ढके कपड़े',
          hat: 'टोपी',
          glasses: 'धूप का चश्मा',
        },
      },
    },
  },

  // ===========================================================================
  // मौसम मानचित्र
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'वर्षा',
      temperature: 'तापमान',
      wind: 'हवा',
      pressure: 'वायुदाब',
      snow_depth: 'बर्फ़ की गहराई',
      air_quality: 'वायु (PM2.5)',
    },
    layersAria: 'मानचित्र लेयर',
    controlsAria: 'मानचित्र नियंत्रण',
    zoomIn: 'ज़ूम इन',
    zoomOut: 'ज़ूम आउट',
    recenterCity: 'वर्तमान स्थान पर जाएँ',
    pause: 'रोकें',
    play: 'चलाएँ',
    prevStep: 'पिछला चरण',
    nextStep: 'अगला चरण',
    timelineAria: 'मानचित्र समयरेखा',
    closeProbeAria: 'संकेत बंद करें',
    mobileScaleAria: 'पैमाना: {layer}, {unit}',
    allLayersDisabled: 'मानचित्र की सभी लेयर बंद हैं — «सेटिंग्स» में ज़रूरी लेयर चालू करें',
    layerUnsupported: 'चुनी गई लेयर इस मॉडल में समर्थित नहीं है',
    loadingLayer: 'लेयर लोड हो रही है…',
    loadingLayerShown: ' (दिखाया गया: {layer}, {time})',
    loadingLayers: 'लेयर लोड हो रही हैं…',
    modelPrefix: 'मॉडल: ',
    unavailableTitle: 'मानचित्र उपलब्ध नहीं है',
    unavailableFallbackNote: 'ऐप के अन्य सभी अनुभाग सामान्य रूप से काम कर रहे हैं।',
    webglError: 'मानचित्र उपलब्ध नहीं है (WebGL2): {message}',
    webglGenericError: 'WebGL2 मानचित्र शुरू नहीं किया जा सका',
    basemapError: 'बेसमैप लोड नहीं किया जा सका',
    layerAttachError: 'मानचित्र लेयर जोड़ी नहीं जा सकी',
    layerLoadError: 'मौसम लेयर लोड करने में त्रुटि',
    layerUpdateError: 'मौसम लेयर अपडेट करने में त्रुटि',
    manifestError: 'Open-Meteo मौसम मानचित्र मैनिफ़ेस्ट लोड नहीं हो सका',
    invalidManifestError: 'अमान्य मैनिफ़ेस्ट: {modelId}',
  },

  // ===========================================================================
  // शहर खोज और पसंदीदा (मोडल)
  // ===========================================================================
  search: {
    modalTitle: 'शहर',
    inputPlaceholder: 'शहर खोजें',
    inputAria: 'शहर खोजें',
    clearAria: 'खोज साफ़ करें',
    searching: 'शहर खोजे जा रहे हैं…',
    searchingShort: 'खोज रहे हैं…',
    empty: 'कुछ नहीं मिला',
    emptyFavorites: 'अभी कोई पसंदीदा शहर नहीं है',
    favoritesLabel: 'पसंदीदा',
    resultsAria: 'खोज परिणाम',
    removeCityFavoriteAria: '{city} को पसंदीदा से हटाएँ',
    addCityFavoriteAria: '{city} को पसंदीदा में जोड़ें',
    removeFavoriteTitle: 'पसंदीदा से हटाएँ',
    addFavoriteTitle: 'पसंदीदा में जोड़ें',
  },

  // ===========================================================================
  // पहला लॉन्च (शहर चयन)
  // ===========================================================================
  onboarding: {
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    languageAria: 'इंटरफ़ेस भाषा',
    title: 'अपना शहर या स्थान चुनें',
    subtitle:
      'मौसम पूर्वानुमान के लिए अपना स्थान चुनें। आप इसे बाद में कभी भी बदल सकते हैं।',
    placeholder: 'जैसे: दिल्ली, मुंबई, टोक्यो…',
    locateButton: 'मेरा स्थान पता करें',
    locatingButton: 'स्थान पता किया जा रहा है…',
    geoError: 'स्थान प्राप्त नहीं हो सका — कृपया खोज से अपना शहर चुनें',
    popularLabel: 'लोकप्रिय शहर',
  },

  // ===========================================================================
  // सेटिंग्स
  // ===========================================================================
  settings: {
    title: 'सेटिंग्स',
    reset: 'रीसेट करें',
    appearanceTitle: 'दिखावट और डेटा',
    languageLabel: 'भाषा',
    themeSystem: 'सिस्टम',
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    refreshLabel: 'पूर्वानुमान अपडेट',
    refreshButton: 'अपडेट करें',
    refreshingButton: 'अपडेट हो रहा है…',
    updatedAt: 'अंतिम अपडेट: {time}',
    updatedLoaded: 'डेटा लोड हो गया',
    updatedNever: 'अभी तक अपडेट नहीं हुआ',
    cachedCopyAt: '{time} की सहेजी गई प्रति',
    cachedCopy: 'सहेजी गई प्रति दिखाई जा रही है',
    refreshErrorWithCache:
      'पूर्वानुमान अपडेट नहीं हो सका। {error} पहले से लोड किया गया डेटा दिखाया जा रहा है।',
    refreshErrorNoCache: 'पूर्वानुमान लोड नहीं हो सका। {error}',
    offlineCachedBanner:
      'मौसम सेवा से संपर्क नहीं हो पा रहा है। सहेजा गया डेटा दिखाया जा रहा है{atTime}।',
    offlineCachedAt: ' ({time} का)',

    unitsTitle: 'माप की इकाइयाँ',
    unitTemp: 'तापमान',
    unitWind: 'हवा की गति',
    unitPressure: 'वायुदाब',

    groupTabsTitle: 'नेविगेशन अनुभाग',
    groupTabsSub: 'आप मेनू से अनावश्यक टैब छिपा सकते हैं',
    groupMapLayersTitle: 'मानचित्र लेयर',
    groupMapLayersSub: 'चुनें कि «मानचित्र» अनुभाग में कौन-सी मौसम लेयर दिखाई जाएँ',
    groupMapControlsTitle: 'मानचित्र विकल्प',
    groupMapControlsSub: 'मानचित्र को अपनी सुविधा के अनुसार सेट करें',
    groupHomeTitle: 'होम स्क्रीन पर',
    groupHomeSub: 'अपनी होम स्क्रीन को अपने अनुसार सजाएँ',
    groupMetricsTitle: 'मापदंड',
    groupMetricsSub: 'हर जगह लागू होता है: तालिकाओं, कार्ड और संकेतों में',
    groupExtraTitle: 'अतिरिक्त',

    miniMapPlacementLabel: 'मानचित्र कहाँ दिखाएँ',
    miniMapBelowHourly: '«घंटे के अनुसार» के नीचे',
    miniMapBelowHero: 'सारांश के नीचे',
    miniMapAuto: 'ऑटो',
    miniMapAutoDesc:
      'यदि अगले 2 घंटों में वर्षा की संभावना है, तो मानचित्र तुरंत वर्तमान मौसम के नीचे दिखाई देगा। बाकी समय यह प्रति घंटा पूर्वानुमान के नीचे रहेगा।',

    resetModalTitle: 'सेटिंग्स रीसेट करें?',
    resetModalText:
      'थीम, माप की इकाइयाँ और विजेट अपने शुरुआती मानों पर लौट जाएँगे। आपके पसंदीदा शहर सुरक्षित रहेंगे।',

    toggles: {
      tabMap: {
        label: '«मानचित्र» टैब',
        desc: 'Open-Meteo इंटरैक्टिव मौसम मानचित्र',
      },
      tabThirtyDay: {
        label: '«30 दिन» टैब',
        desc: 'किसी भी दिन को चुनने के लिए कैलेंडर',
      },
      tabUv: {
        label: '«यूवी इंडेक्स» टैब',
        desc: 'गाइड, प्रति घंटा ग्राफ़ और यूवी पैमाना',
      },
      mapLayerPrecipitation: {
        label: 'वर्षा',
        desc: 'बारिश और बर्फ़बारी की तीव्रता (मिमी/घं)',
      },
      mapLayerTemperature: {
        label: 'तापमान',
        desc: '2 मीटर की ऊँचाई पर हवा का तापमान',
      },
      mapLayerWind: {
        label: 'हवा',
        desc: 'हवा की गति और कण एनिमेशन',
      },
      mapLayerPressure: {
        label: 'वायुदाब',
        desc: 'वायुमंडलीय दाब और समदाब रेखाएँ',
      },
      mapLayerSnowDepth: {
        label: 'बर्फ़ की गहराई',
        desc: 'बर्फ़ की परत की मोटाई (सेमी)',
      },
      mapLayerAirQuality: {
        label: 'वायु (PM2.5)',
        desc: 'सूक्ष्म कणों से वायु प्रदूषण',
      },
      mapZoomButtons: {
        label: 'मानचित्र पर ज़ूम बटन',
        desc: 'मानचित्र पर + और − बटन; जेस्चर और स्क्रॉल ज़ूम हमेशा काम करता है',
      },
      mapLeftHand: {
        label: 'बाएँ हाथ का मोड',
        desc: '«मानचित्र» अनुभाग के बटनों को विपरीत दिशा में रखता है',
      },
      homeHourly: {
        label: 'घंटे के अनुसार',
        desc: 'अगले 24 घंटों का पूर्वानुमान',
      },
      homeMiniMap: {
        label: 'वर्षा मानचित्र',
        desc: 'वर्तमान शहर के ऊपर लाइव वर्षा लेयर',
      },
      homeWellness: {
        label: 'मौसम और स्वास्थ्य',
        desc: 'विभिन्न मौसम संकेतकों वाले कार्ड',
      },
      homeTenDayChart: {
        label: '10 दिनों का ग्राफ़',
        desc: 'तापमान के बदलाव के साथ 10 दिनों का पूर्वानुमान',
      },
      homeDayCards: {
        label: 'विस्तृत दैनिक पूर्वानुमान',
        desc: 'प्रत्येक दिन के विस्तृत विवरण वाले कार्ड',
      },
      showDescription: {
        label: 'मौसम का शाब्दिक विवरण',
        desc: 'जैसे: «घने बादल», «हल्की बर्फ़बारी»',
      },
      showFeelsLike: {
        label: 'कैसा महसूस होता है',
        desc: 'अनुभव होने वाला तापमान',
      },
      showWind: {
        label: 'हवा और दिशा',
        desc: 'हवा की गति और दिशा दिखाता है',
      },
      showWindGusts: {
        label: 'हवा के झोंके',
        desc: 'तब दिखता है जब झोंके औसत गति से काफ़ी तेज़ हों',
      },
      showHumidity: {
        label: 'आर्द्रता',
        desc: 'हवा में सापेक्ष आर्द्रता',
      },
      showPressure: {
        label: 'वायुदाब',
        desc: 'चुनी गई इकाई में (मिमी पारा / hPa)',
      },
      showPrecipitation: {
        label: 'वर्षा (मिमी / %)',
        desc: 'वर्षा की मात्रा और संभावना',
      },
      showDaylight: {
        label: 'दिन की अवधि',
        desc: 'सूर्योदय, सूर्यास्त और दिन की लंबाई',
      },
      showUvIndex: {
        label: 'यूवी इंडेक्स',
        desc: 'पराबैंगनी विकिरण का स्तर',
      },
      showAirQuality: {
        label: 'वायु गुणवत्ता (AQI)',
        desc: 'सूक्ष्म कणों के आधार पर वायु प्रदूषण सूचकांक',
      },
      showWaterTemp: {
        label: 'पानी का तापमान',
        desc: 'समुद्र से दूर के शहरों में नहीं दिखता',
      },
      showMoonPhase: {
        label: 'चंद्र कला',
        desc: 'किसी विशेष दिन चाँद का रूप',
      },
      hideUvOnHomeWhenLow: {
        label: 'यूवी ≤ 2 होने पर छिपाएँ',
        desc: 'यूवी बढ़ने पर कार्ड अपने आप दिखाई देता है',
      },
      enableGeolocation: {
        label: '«मेरा स्थान» दिखाएँ',
        desc: 'बटन दबाने पर ही स्थान की अनुमति माँगी जाती है',
      },
      weatherAnimations: {
        label: 'मौसम एनिमेशन',
        desc: 'मुख्य कार्ड की पृष्ठभूमि में पानी की चमक और वर्षा की गति',
      },
    },
  },

  // ===========================================================================
  // सूचनाएँ, बैनर और लोडिंग स्क्रीन
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'सेटिंग्स सहेजी नहीं जा सकीं — लोकल स्टोरेज भर गया है।',
    storageFavoritesFull:
      'पसंदीदा शहर सहेजे नहीं जा सके — लोकल स्टोरेज भर गया है।',
    storageActiveCityFull:
      'चुना गया शहर सहेजा नहीं जा सका — लोकल स्टोरेज भर गया है।',
    geoUnavailable: 'लोकेशन सेवा उपलब्ध नहीं है',
    geoPermissionDenied: 'स्थान की अनुमति नहीं दी गई',
    geoTimeout: 'समय पर स्थान पता नहीं लग सका',
    geoFailed: 'स्थान का पता नहीं लगाया जा सका',
    forecastLoadErrorTitle: 'पूर्वानुमान लोड नहीं हो सका: {city}',
    forecastLoading: 'पूर्वानुमान लोड हो रहा है: {city}…',
  },

  // ===========================================================================
  // नेटवर्क और सेवा त्रुटियाँ
  // ===========================================================================
  errors: {
    rateLimited: 'बहुत अधिक अनुरोध भेजे गए हैं। कृपया एक मिनट बाद प्रयास करें।',
    server5xxSearch: 'खोज सेवा अभी उपलब्ध नहीं है (त्रुटि {code})।',
    server5xxArchive: 'आर्काइव डेटा सेवा अभी उपलब्ध नहीं है (त्रुटि {code})।',
    server5xxForecast: 'मौसम सेवा अभी उपलब्ध नहीं है (त्रुटि {code})।',
    httpGeneric: 'सेवा से त्रुटि प्राप्त हुई ({code})।',
    offline: 'इंटरनेट कनेक्शन नहीं है।',
    networkSearch: 'खोज सेवा से संपर्क नहीं हो पा रहा है। कृपया इंटरनेट कनेक्शन जाँचें।',
    networkArchive: 'आर्काइव डेटा सेवा से संपर्क नहीं हो पा रहा है।',
    networkMap: 'मानचित्र सेवा से संपर्क नहीं हो पा रहा है।',
    networkForecast: 'मौसम सेवा से संपर्क नहीं हो पा रहा है। कृपया इंटरनेट कनेक्शन जाँचें।',
    timeout: 'सेवा से उत्तर मिलने में बहुत समय लग रहा है। कृपया दोबारा कोशिश करें।',
    parseError: 'अमान्य डेटा प्राप्त हुआ है।',
    genericSearch: 'खोज पूरी नहीं हो सकी। कृपया दोबारा कोशिश करें।',
    genericArchive: 'आर्काइव डेटा लोड नहीं हो सका।',
    genericMap: 'मानचित्र डेटा लोड नहीं हो सका।',
    genericForecast: 'पूर्वानुमान लोड नहीं हो सका। कृपया दोबारा कोशिश करें।',
  },
};
