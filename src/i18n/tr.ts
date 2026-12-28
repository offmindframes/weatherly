import type { TranslationDict } from './types';

/**
 * Weatherly arayüzü Türkçe sözlüğü.
 */
export const tr: TranslationDict = {
  locale: 'tr-TR',
  decimalSep: ',',

  // ===========================================================================
  // Ortak düğmeler ve kısa etiketler
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Kapat',
    cancel: 'İptal',
    retry: 'Tekrar dene',
    hide: 'Gizle',
    add: 'Ekle',
    moreDetails: 'Ayrıntılar',
    myLocation: 'Konumum',
    noData: 'Veri yok',
    now: 'Şimdi',
    today: 'Bugün',
    tomorrow: 'Yarın',
    yesterday: 'Dün',
    day: 'Gündüz',
    night: 'Gece',
    pastDay: 'Geçmiş gün',
    pastDayBadge: 'geçmiş gün',
    factBadge: 'Ölçüm',
    factBadgeLower: 'ölçüm',
    avgShort: 'ort.',
    avgForYears: '{years} yıllık ort.',
    avgForYearsLower: '{years} yıllık ort.',
  },

  // ===========================================================================
  // Gezinme ve üst çubuk
  // ===========================================================================
  nav: {
    navigationAria: 'Gezinme',
    sectionsAria: 'Bölümler',
    mobileNavigationAria: 'Mobil gezinme',
    brandToHomeAria: 'Weatherly — ana sayfaya git',
    toHomeAria: 'Ana sayfaya git',
    home: 'Ana Sayfa',
    map: 'Harita',
    thirtyDay: '30 gün',
    uv: 'UV indeksi',
    settings: 'Ayarlar',
    favorites: 'Favoriler',
    searchCityAria: 'Şehir ara · {city}',
    locateMe: 'Konumum',
    locating: 'Aranıyor…',
    locatingShort: 'Bulunuyor…',
    refreshForecastAria: 'Tahmini yenile',
    lightThemeTitle: 'Açık tema',
    darkThemeTitle: 'Koyu tema',
    enableLightThemeAria: 'Açık temayı etkinleştir',
    enableDarkThemeAria: 'Koyu temayı etkinleştir',
    toggleThemeTitle: 'Temayı değiştir',
    removeFavoriteAria: 'Favorilerden çıkar · {city}',
    addFavoriteAria: 'Favorilere ekle · {city}',
  },

  // ===========================================================================
  // Ölçü birimleri ve yönler
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'm/s',
    windKmh: 'km/sa',
    pressureMmhg: 'mmHg',
    pressureHpa: 'hPa',
    precipMm: 'mm',
    precipMmPerHour: 'mm/sa',
    snowCm: 'cm',
    airPmUnit: 'µg/m³',
    compass: ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'],
  },

  // ===========================================================================
  // Tarihler, haftanın günleri, gün ışığı süresi
  // ===========================================================================
  dates: {
    // 0 = Pazar .. 6 = Cumartesi (Date.getDay() sırası)
    weekdaysShort: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
    weekdaysFull: [
      'Pazar',
      'Pazartesi',
      'Salı',
      'Çarşamba',
      'Perşembe',
      'Cuma',
      'Cumartesi',
    ],
    // Takvim sütun başlıkları (Pzt–Paz)
    weekdaysCalendar: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    monthsGenitive: [
      'Ocak',
      'Şubat',
      'Mart',
      'Nisan',
      'Mayıs',
      'Haziran',
      'Temmuz',
      'Ağustos',
      'Eylül',
      'Ekim',
      'Kasım',
      'Aralık',
    ],
    monthsShort: [
      'Oca',
      'Şub',
      'Mar',
      'Nis',
      'May',
      'Haz',
      'Tem',
      'Ağu',
      'Eyl',
      'Eki',
      'Kas',
      'Ara',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} sa {m} dk',
    polarNight: 'Kutup gecesi',
    polarDay: 'Kutup günü',
    sunNeverRises: 'Güneş doğmuyor',
    sunNeverSets: 'Güneş batmıyor',
    daysPlural: {
      one: '{n} gün',
      few: '{n} gün',
      many: '{n} gün',
    },
  },

  // ===========================================================================
  // Günün bölümleri
  // ===========================================================================
  dayParts: {
    morning: 'Sabah',
    day: 'Gündüz',
    evening: 'Akşam',
    night: 'Gece',
  },

  // ===========================================================================
  // Hava durumu açıklamaları (WMO kodları)
  // ===========================================================================
  wmo: {
    0: { label: 'Açık', shortLabel: 'Açık' },
    1: { label: 'Çoğunlukla açık', shortLabel: 'Az bulutlu' },
    2: { label: 'Parçalı bulutlu', shortLabel: 'Bulutlu' },
    3: { label: 'Kapalı', shortLabel: 'Kapalı' },
    45: { label: 'Sisli', shortLabel: 'Sis' },
    48: { label: 'Kırağılı sis', shortLabel: 'Sis' },
    51: { label: 'Hafif çisenti', shortLabel: 'Çisenti' },
    53: { label: 'Çisenti', shortLabel: 'Çisenti' },
    55: { label: 'Yoğun çisenti', shortLabel: 'Çisenti' },
    56: { label: 'Donan çisenti', shortLabel: 'Buzlanma' },
    57: { label: 'Yoğun donan çisenti', shortLabel: 'Buzlanma' },
    61: { label: 'Hafif yağmur', shortLabel: 'Yağmur' },
    63: { label: 'Yağmur', shortLabel: 'Yağmur' },
    65: { label: 'Şiddetli yağmur', shortLabel: 'Sağanak' },
    66: { label: 'Donan yağmur', shortLabel: 'Don. yağ.' },
    67: { label: 'Şiddetli donan yağmur', shortLabel: 'Don. yağ.' },
    71: { label: 'Hafif kar', shortLabel: 'Kar' },
    73: { label: 'Kar', shortLabel: 'Kar' },
    75: { label: 'Yoğun kar', shortLabel: 'Tipi' },
    77: { label: 'Kar taneleri', shortLabel: 'Kar' },
    80: { label: 'Hafif sağanak', shortLabel: 'Yağmur' },
    81: { label: 'Sağanak', shortLabel: 'Sağanak' },
    82: { label: 'Şiddetli sağanak', shortLabel: 'Sağanak' },
    85: { label: 'Kar sağanağı', shortLabel: 'Kar' },
    86: { label: 'Yoğun kar sağanağı', shortLabel: 'Tipi' },
    95: { label: 'Gök gürültülü fırtına', shortLabel: 'Fırtına' },
    96: { label: 'Dolulu fırtına', shortLabel: 'Dolu' },
    99: { label: 'Şiddetli dolulu fırtına', shortLabel: 'Dolu' },
    fallback: { label: 'Parçalı bulutlu', shortLabel: 'Bulutlu' },
    noData: { label: 'Veri yok', shortLabel: '—' },
  },

  // ===========================================================================
  // Hava kalitesi (AQI ve PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Çok iyi',
    good: 'İyi',
    moderate: 'Orta',
    poor: 'Kötü',
    veryPoor: 'Çok kötü',
    hazardous: 'Tehlikeli',
  },

  pm25Quality: {
    excellent: 'Çok iyi',
    good: 'İyi',
    moderate: 'Orta',
    poor: 'Kötü',
    veryPoor: 'Çok kötü',
    hazardous: 'Tehlikeli',
  },

  // ===========================================================================
  // Ay evreleri
  // ===========================================================================
  moon: {
    newMoon: 'Yeni ay',
    waxingCrescent: 'Hilal',
    firstQuarter: 'İlk dördün',
    waxingGibbous: 'Şişkin ay',
    fullMoon: 'Dolunay',
    waningGibbous: 'Küçülen ay',
    lastQuarter: 'Son dördün',
    waningCrescent: 'Eski ay',
  },

  // ===========================================================================
  // Ana ekran
  // ===========================================================================
  home: {
    feelsLike: 'Hissedilen {temp}',
    hourlyTitle: 'Saatlik',
    hourlyAria: 'Saatlik tahmin',
    hourlyEarlier: 'Önce',
    hourlyLater: 'Sonra',
    wellnessTitle: 'Hava ve konfor',
    uvLowLink: 'UV şu an düşük ({uv}) →',
    tenDayTitle: '10 günlük',

    // "Hava ve konfor" kartları
    windTitle: 'Rüzgar',
    windDirEmpty: 'Yön —',
    windGustsUpTo: ' · hamle {gust}',
    humidityTitle: 'Nem',
    cloudCover: 'Bulutluluk {value}',
    cloudCoverEmpty: 'Bulutluluk —',
    pressureTitle: 'Basınç',
    pressureLow: 'Düşük',
    pressureHigh: 'Yüksek',
    pressureNormal: 'Normal',
    daylightTitle: 'Gün ışığı',
    uvTitle: 'UV indeksi',
    uvMaxShort: '· maks. {value}',
    airTitle: 'Hava',
    waterTitle: 'Su',
    waterSubtitle: 'Yüzey sıcaklığı',
    moonTitle: 'Ay evresi',

    // Ana sayfa mini haritası
    miniMapTitle: 'Yağış haritası',
    miniMapLayerUnavailable: ' · katman kullanılamıyor',
    miniMapOpen: 'Aç',
    miniMapAria: 'Yağış mini haritası · {city}. Tam haritayı aç',
    miniMapFallback: 'Mini harita geçici olarak kullanılamıyor — "Harita" bölümünü kullanın',

    // Sıcaklık altındaki kısa ipuçları (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'gök gürültülü fırtına', verbStop: 'hafifleyecek', verbStart: 'bekleniyor' },
        heavySnow: { subject: 'yoğun kar', verbStop: 'hafifleyecek', verbStart: 'bekleniyor' },
        snow: { subject: 'kar', verbStop: 'dinecek', verbStart: 'bekleniyor' },
        freezingRain: { subject: 'donan yağmur', verbStop: 'dinecek', verbStart: 'bekleniyor' },
        drizzle: { subject: 'çisenti', verbStop: 'dinecek', verbStart: 'bekleniyor' },
        heavyRain: { subject: 'sağanak', verbStop: 'hafifleyecek', verbStart: 'bekleniyor' },
        rain: { subject: 'yağmur', verbStop: 'dinecek', verbStart: 'bekleniyor' },
        generic: { subject: 'yağış', verbStop: 'dinecek', verbStart: 'bekleniyor' },
      },
      soonMinutes: '~{mins} dk içinde',
      soonOneHour: 'yaklaşık 1 saat içinde',
      soonTwoHours: 'yaklaşık 2 saat içinde',
      soonHoursMin: '~{h} sa {rem} dk içinde',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'Saat {time} civarında {subject} {verbStop}',
      continuesHours: '{subject} önümüzdeki saatlerde sürecek',
      startSoon: '{when} {subject} {verbStart}',
      startAfter: 'Saat {time} sonrası {subject} {verbStart}',
      fogClearsAt: 'Saat {time} civarında sis dağılacak',
      fogContinues: 'Sis önümüzdeki saatlerde sürecek',
      nightCooling: 'Sabaha kadar {temp} seviyesine düşecek',
      dryUntilSunset: 'Gün batımına kadar yağış yok',
      dryNextHours: 'Önümüzdeki saatlerde yağış yok',
      currentPrecipPerHour: 'Yağış: {amount}/sa',
      currentPrecipMins: 'Son {mins} dk yağış: {amount}',
      currentPrecipHours: 'Son {hours} sa yağış: {amount}',
      currentPrecip: 'Yağış: {amount}',
    },
  },

  // ===========================================================================
  // Gün kartı (masaüstü, mobil görünüm, güneş yayı, açılır pencere)
  // ===========================================================================
  dayCard: {
    colTime: 'Saat',
    colWeather: 'Hava',
    colFeelsLike: 'Hissed.',
    colWind: 'Rüzgar, {unit}',
    colHumidity: 'Nem',
    colPressure: 'Basınç, {unit}',
    colPrecip: 'Yağış',
    gustsTitle: '{value} {unit} değerine kadar hamle',
    sideUv: 'UV indeksi',
    sideUvMax: 'UV indeksi (maks.)',
    sideAqi: 'Hava (AQI)',
    sideWaterTemp: 'Su sıcaklığı',
    sideMoon: 'Ay',
    sideMoonPhase: 'Ay evresi',
    waterShort: 'Su {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Gün ışığı',
    sunrise: 'Gün doğumu',
    sunset: 'Gün batımı',

    // Mobil ayrıntılı gün ekranı
    mobileDateRailAria: 'Tahmin tarihini seçin',
    mobileTempTitle: 'Sıcaklık, {unit}',
    mobileFeelsNote: 'Altta — hissedilen sıcaklık',
    mobilePrecipTitle: 'Yağış olasılığı',
    mobileWindTitle: 'Rüzgar, {unit}',
    mobileGustsNote: '↑ Rüzgar hamleleri',
    mobilePressureTitle: 'Basınç, {unit}',
    mobileHumidityTitle: 'Nem',
    mobileUvTitle: 'UV indeksi',
  },

  // ===========================================================================
  // "30 gün" bölümü
  // ===========================================================================
  thirtyDay: {
    title: '30 gün',
    legendForecastUntil: '{date} tarihine kadar tahmin ({days})',
    legendForecastGeneric: 'Open-Meteo tahmini',
    legendClimate: '10 yıllık ortalama',
    archiveLoading: '10 yıllık ortalama veriler yükleniyor',
    archiveError: 'Arşiv verileri geçici olarak kullanılamıyor. {error}',
    climateDivider: '{date} itibarıyla — 10 yıllık ortalama',
    cellSourceClimate: '10 yıllık ortalama',
    cellSourceForecast: 'tahmin',
    cellSourcePast: 'geçmiş gün',
    cellAriaDay: '{todayPrefix}{date}, {source}, gündüz {dayTemp}, gece {nightTemp}',
    cellAriaEmpty: '{date}, veri yok',
    sheetTitleForecast: 'Günlük tahmin',
    sheetTitleClimate: 'Ortalama değerler',
    sheetTitlePast: 'Geçmiş gün',
    sheetClimateNote:
      '{years} yıllık ERA5 arşivine dayanan iklim ortalaması — geçmiş yılların istatistiğidir, kesin tahmin değildir.',
    sheetAction: 'Ayrıntılar',
  },

  // ===========================================================================
  // "UV indeksi" bölümü
  // ===========================================================================
  uv: {
    title: 'UV indeksi',
    daySelectorAria: 'UV indeksi için gün seçimi',
    noDataTitle: 'UV indeksi verisi yok',
    noDataDesc: 'Bu şehir için günlük UV indeksi tahmini geçici olarak kullanılamıyor.',
    dayNoDataTitle: 'UV indeksi · {day}',
    dayNoDataDesc: 'Seçilen gün için UV indeksi verisi bulunmuyor.',
    kickerCurrent: 'Bugün · Şimdi ({time})',
    kickerDailyMax: '{day} · Günlük en yüksek',
    dailyMaxWithPeak: 'Günlük maks. {uv} · {time} civarı',
    dailyMaxOnly: 'Günlük maks. {uv}',
    peakAround: '{time} civarında zirve',
    hourlyTitle: 'Saatlik',
    hourlyUnavailable: 'Saatlik UV indeksi verileri kullanılamıyor',
    hourlyPeakWithTier: '{peakTime} civarında zirve · {tierTime} itibarıyla "{level}"',
    hourlyLowAllDay: 'Gün boyu düşük (0)',
    hourlyNoData: 'Seçilen gün için saatlik veri yok.',
    legendNow: 'Şimdi',
    legendPeak: 'Zirve',
    barStatusNow: 'şimdi',
    barStatusPeak: 'günlük zirve',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'veri yok',
    scaleTitle: 'UV indeksi ölçeği',
    modalLevelsAria: 'UV indeksi seviyeleri',

    levels: {
      low: {
        label: 'Düşük',
        shortLabel: 'Düşük',
        advice: 'Korunma gerekmez — dışarıda rahatça vakit geçirebilirsiniz.',
        protections: {
          glasses: 'Parlak güneşte gözlük',
        },
      },
      moderate: {
        label: 'Orta',
        shortLabel: 'Orta',
        advice: 'Gündüz gölgede kalmaya özen gösterin ve SPF 30+ krem kullanın.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Gözlük',
          hat: 'Şapka',
        },
      },
      high: {
        label: 'Yüksek',
        shortLabel: 'Yüksek',
        advice:
          'SPF 50+, güneş gözlüğü ve şapka gerekli. 11:00–16:00 arasında doğrudan güneşten kaçının.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Şapka',
          glasses: 'Gözlük',
          shade: 'Gündüz gölge',
        },
      },
      'very-high': {
        label: 'Çok yüksek',
        shortLabel: 'Çok yük.',
        advice: '15–25 dakikada yanık riski yüksek. Maksimum koruma ve gölge gerekli.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Şapka',
          glasses: 'Gözlük',
          clothes: 'Koruyucu giysi',
          shade: 'Kapalı alan / gölge',
        },
      },
      extreme: {
        label: 'Aşırı',
        shortLabel: 'Aşırı',
        advice: 'Doğrudan güneş altında kalmak tehlikeli — gündüz kapalı alanda kalın.',
        protections: {
          shade: 'Kapalı alanda kalın',
          spf: 'SPF 50+',
          clothes: 'Koruyucu giysi',
          hat: 'Şapka',
          glasses: 'Gözlük',
        },
      },
    },
  },

  // ===========================================================================
  // Hava durumu haritası
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Yağış',
      temperature: 'Sıcaklık',
      wind: 'Rüzgar',
      pressure: 'Basınç',
      snow_depth: 'Kar kalınlığı',
      air_quality: 'Hava (PM2.5)',
    },
    layersAria: 'Harita katmanları',
    controlsAria: 'Harita kontrolleri',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    recenterCity: 'Mevcut konuma dön',
    pause: 'Duraklat',
    play: 'Oynat',
    prevStep: 'Önceki adım',
    nextStep: 'Sonraki adım',
    timelineAria: 'Harita zaman çizelgesi',
    closeProbeAria: 'İpucunu kapat',
    mobileScaleAria: 'Ölçek: {layer}, {unit}',
    allLayersDisabled: 'Tüm harita katmanları kapalı — istediklerinizi "Ayarlar" bölümünden açın',
    layerUnsupported: 'Seçilen katman bu model tarafından desteklenmiyor',
    loadingLayer: 'Katman yükleniyor…',
    loadingLayerShown: ' (gösterilen: {layer}, {time})',
    loadingLayers: 'Katmanlar yükleniyor…',
    modelPrefix: 'Model: ',
    unavailableTitle: 'Harita kullanılamıyor',
    unavailableFallbackNote: 'Uygulamanın diğer bölümleri çalışmaya devam ediyor.',
    webglError: 'Harita kullanılamıyor (WebGL2): {message}',
    webglGenericError: 'WebGL2 haritası başlatılamadı',
    basemapError: 'Altlık harita yüklenemedi',
    layerAttachError: 'Harita katmanı bağlanamadı',
    layerLoadError: 'Hava durumu katmanı yüklenirken hata oluştu',
    layerUpdateError: 'Hava durumu katmanı güncellenirken hata oluştu',
    manifestError: 'Open-Meteo hava haritası manifesti yüklenemedi',
    invalidManifestError: 'Geçersiz manifest: {modelId}',
  },

  // ===========================================================================
  // Şehir arama ve favoriler (pencere)
  // ===========================================================================
  search: {
    modalTitle: 'Şehirler',
    inputPlaceholder: 'Şehir ara',
    inputAria: 'Şehir ara',
    clearAria: 'Aramayı temizle',
    searching: 'Şehirler aranıyor…',
    searchingShort: 'Aranıyor…',
    empty: 'Sonuç bulunamadı',
    emptyFavorites: 'Henüz favori şehir yok',
    favoritesLabel: 'Favoriler',
    resultsAria: 'Arama sonuçları',
    removeCityFavoriteAria: '{city} şehrini favorilerden çıkar',
    addCityFavoriteAria: '{city} şehrini favorilere ekle',
    removeFavoriteTitle: 'Favorilerden çıkar',
    addFavoriteTitle: 'Favorilere ekle',
  },

  // ===========================================================================
  // İlk açılış (şehir seçimi)
  // ===========================================================================
  onboarding: {
    themeLight: 'Açık',
    themeDark: 'Koyu',
    languageAria: 'Arayüz dili',
    title: 'Konumunuzu seçin',
    subtitle:
      'Hava durumu tahmini için bir yerleşim yeri seçin. Daha sonra değiştirebilirsiniz.',
    placeholder: 'Örn.: İstanbul, Ankara, Londra…',
    locateButton: 'Konumumu belirle',
    locatingButton: 'Konum belirleniyor…',
    geoError: 'Koordinatlar alınamadı — aramadan bir konum seçin',
    popularLabel: 'Popüler şehirler',
  },

  // ===========================================================================
  // Ayarlar
  // ===========================================================================
  settings: {
    title: 'Ayarlar',
    reset: 'Sıfırla',
    appearanceTitle: 'Görünüm ve veriler',
    languageLabel: 'Dil',
    themeSystem: 'Sistem',
    themeLight: 'Açık',
    themeDark: 'Koyu',
    refreshLabel: 'Tahmin güncelleme',
    refreshButton: 'Yenile',
    refreshingButton: 'Yenileniyor…',
    updatedAt: 'Son güncelleme: {time}',
    updatedLoaded: 'Veriler yüklendi',
    updatedNever: 'Henüz güncellenmedi',
    cachedCopyAt: 'Kayıtlı kopya ({time})',
    cachedCopy: 'Kayıtlı kopya gösteriliyor',
    refreshErrorWithCache:
      'Tahmin güncellenemedi. {error} Daha önce indirilen veriler gösteriliyor.',
    refreshErrorNoCache: 'Tahmin yüklenemedi. {error}',
    offlineCachedBanner: 'Hava durumu servisine ulaşılamıyor. Kayıtlı veriler gösteriliyor{atTime}.',
    offlineCachedAt: ' ({time})',

    unitsTitle: 'Ölçü birimleri',
    unitTemp: 'Sıcaklık',
    unitWind: 'Rüzgar hızı',
    unitPressure: 'Basınç',

    groupTabsTitle: 'Gezinme bölümleri',
    groupTabsSub: 'Kullanmadığınız sekmeleri menüden gizleyebilirsiniz',
    groupMapLayersTitle: 'Harita katmanları',
    groupMapLayersSub: '"Harita" bölümünde gösterilecek hava katmanlarını seçin',
    groupMapControlsTitle: 'Harita seçenekleri',
    groupMapControlsSub: 'Haritayı kendinize göre özelleştirin',
    groupHomeTitle: 'Ana ekranda',
    groupHomeSub: 'Kendi ana ekranınızı oluşturun',
    groupMetricsTitle: 'Göstergeler',
    groupMetricsSub: 'Her yerde geçerlidir: tablolar, kartlar ve ipuçları',
    groupExtraTitle: 'Diğer',

    miniMapPlacementLabel: 'Harita konumu',
    miniMapBelowHourly: '"Saatlik" bloğunun altında',
    miniMapBelowHero: 'Özetin altında',
    miniMapAuto: 'Otomatik',
    miniMapAutoDesc:
      'Önümüzdeki 2 saat içinde yağış bekleniyorsa harita doğrudan güncel havanın altında görünür. Diğer zamanlarda saatlik tahminin altında yer alır.',

    resetModalTitle: 'Ayarlar sıfırlansın mı?',
    resetModalText:
      'Görünüm, ölçü birimleri ve bileşenler varsayılan değerlere dönecek. Favori şehirleriniz korunacaktır.',

    toggles: {
      tabMap: {
        label: '"Harita" sekmesi',
        desc: 'Etkileşimli Open-Meteo hava durumu haritası',
      },
      tabThirtyDay: {
        label: '"30 gün" sekmesi',
        desc: 'Belirli bir günü seçebileceğiniz takvim',
      },
      tabUv: {
        label: '"UV indeksi" sekmesi',
        desc: 'Çizimler, saatlik çubuklar ve ölçek',
      },
      mapLayerPrecipitation: {
        label: 'Yağış',
        desc: 'Yağmur ve kar yoğunluğu (mm/sa)',
      },
      mapLayerTemperature: {
        label: 'Sıcaklık',
        desc: '2 m yükseklikte hava sıcaklığı',
      },
      mapLayerWind: {
        label: 'Rüzgar',
        desc: 'Rüzgar hızı ve parçacık animasyonu',
      },
      mapLayerPressure: {
        label: 'Basınç',
        desc: 'Atmosfer basıncı ve izobarlar',
      },
      mapLayerSnowDepth: {
        label: 'Kar kalınlığı',
        desc: 'Kar örtüsü kalınlığı (cm)',
      },
      mapLayerAirQuality: {
        label: 'Hava (PM2.5)',
        desc: 'İnce parçacık kaynaklı hava kirliliği',
      },
      mapZoomButtons: {
        label: 'Haritada yakınlaştırma düğmeleri',
        desc: 'Haritada + ve − düğmeleri; dokunmatik hareketler ve tekerlek her zaman çalışır',
      },
      mapLeftHand: {
        label: 'Solak modu',
        desc: '"Harita" bölümündeki düğmeleri aynalar',
      },
      homeHourly: {
        label: 'Saatlik',
        desc: 'Önümüzdeki 24 saatlik tahmin',
      },
      homeMiniMap: {
        label: 'Yağış haritası',
        desc: 'Seçili şehir üzerinde canlı yağış katmanı',
      },
      homeWellness: {
        label: 'Hava ve konfor',
        desc: 'Çeşitli göstergeleri içeren kartlar',
      },
      homeTenDayChart: {
        label: '10 günlük grafik',
        desc: 'Sıcaklık değişimiyle 10 günlük hava tahmini',
      },
      homeDayCards: {
        label: 'Ayrıntılı günlük tahmin',
        desc: 'Her günün ayrıntılarını gösteren kart akışı',
      },
      showDescription: {
        label: 'Yazılı hava açıklaması',
        desc: 'Örneğin: "Kapalı", "Hafif kar"',
      },
      showFeelsLike: {
        label: 'Hissedilen sıcaklık',
        desc: 'Havanın hissedilen sıcaklığı',
      },
      showWind: {
        label: 'Rüzgar ve yönü',
        desc: 'Rüzgar hızını ve yönünü gösterir',
      },
      showWindGusts: {
        label: 'Rüzgar hamleleri',
        desc: 'Hamleler ortalamadan belirgin yüksek olduğunda gösterilir',
      },
      showHumidity: {
        label: 'Nem',
        desc: 'Bağıl hava nemi',
      },
      showPressure: {
        label: 'Basınç',
        desc: 'Seçilen birimde (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Yağış (mm / %)',
        desc: 'Yağış miktarı ve olasılığı',
      },
      showDaylight: {
        label: 'Gün ışığı',
        desc: 'Gün doğumu, gün batımı ve gündüz süresi',
      },
      showUvIndex: {
        label: 'UV indeksi',
        desc: 'Ultraviyole radyasyon seviyesi',
      },
      showAirQuality: {
        label: 'Hava kalitesi (AQI)',
        desc: 'Parçacık kirliliği indeksi',
      },
      showWaterTemp: {
        label: 'Su sıcaklığı',
        desc: 'Deniz kıyısında olmayan şehirlerde gizlenir',
      },
      showMoonPhase: {
        label: 'Ay evresi',
        desc: 'Belirli bir günde ayın görünümü',
      },
      hideUvOnHomeWhenLow: {
        label: 'UV ≤ 2 iken gizle',
        desc: 'UV yükseldiğinde kart kendiliğinden görünür',
      },
      enableGeolocation: {
        label: '"Konumum" düğmesini göster',
        desc: 'Koordinatlar yalnızca düğmeye basıldığında istenir',
      },
      weatherAnimations: {
        label: 'Hava animasyonları',
        desc: 'Ana kart arka planında ışık yansımaları ve yağış hareketi',
      },
    },
  },

  // ===========================================================================
  // Bildirimler, şeritler ve yükleme ekranları
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Ayarlar kaydedilemedi — yerel depolama alanı dolu.',
    storageFavoritesFull:
      'Favori şehirler kaydedilemedi — yerel depolama alanı dolu.',
    storageActiveCityFull:
      'Seçili şehir kaydedilemedi — yerel depolama alanı dolu.',
    geoUnavailable: 'Konum servisi kullanılamıyor',
    geoPermissionDenied: 'Konum erişimine izin verilmedi',
    geoTimeout: 'Konum zamanında belirlenemedi',
    geoFailed: 'Konum belirlenemedi',
    forecastLoadErrorTitle: 'Tahmin yüklenemedi: {city}',
    forecastLoading: 'Tahmin yükleniyor: {city}…',
  },

  // ===========================================================================
  // Ağ ve servis hataları
  // ===========================================================================
  errors: {
    rateLimited: 'Çok fazla istek gönderildi. Bir dakika sonra tekrar deneyin.',
    server5xxSearch: 'Arama servisi geçici olarak kullanılamıyor (hata {code}).',
    server5xxArchive: 'Arşiv verisi servisi geçici olarak kullanılamıyor (hata {code}).',
    server5xxForecast: 'Hava durumu servisi geçici olarak kullanılamıyor (hata {code}).',
    httpGeneric: 'Servis bir hata döndürdü ({code}).',
    offline: 'İnternet bağlantısı yok.',
    networkSearch: 'Arama servisine ulaşılamıyor. İnternet bağlantınızı kontrol edin.',
    networkArchive: 'Arşiv verisi servisine ulaşılamıyor.',
    networkMap: 'Harita servisine ulaşılamıyor.',
    networkForecast: 'Hava durumu servisine ulaşılamıyor. İnternet bağlantınızı kontrol edin.',
    timeout: 'Servis çok uzun süredir yanıt vermiyor. Tekrar deneyin.',
    parseError: 'Geçersiz veri alındı.',
    genericSearch: 'Arama yapılamadı. Tekrar deneyin.',
    genericArchive: 'Arşiv verileri yüklenemedi.',
    genericMap: 'Harita verileri yüklenemedi.',
    genericForecast: 'Tahmin yüklenemedi. Tekrar deneyin.',
  },
};
