import type { TranslationDict } from './types';

/**
 * Kamus antarmuka bahasa Indonesia untuk Weatherly.
 */

export const id: TranslationDict = {
  locale: 'id-ID',
  decimalSep: ',',

  // ===========================================================================
  // Tombol umum dan label singkat
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Tutup',
    cancel: 'Batal',
    retry: 'Coba lagi',
    hide: 'Sembunyikan',
    add: 'Tambah',
    moreDetails: 'Selengkapnya',
    myLocation: 'Lokasi saya',
    noData: 'Tidak ada data',
    now: 'Sekarang',
    today: 'Hari ini',
    tomorrow: 'Besok',
    yesterday: 'Kemarin',
    day: 'Siang',
    night: 'Malam',
    pastDay: 'Hari lalu',
    pastDayBadge: 'hari lalu',
    factBadge: 'Aktual',
    factBadgeLower: 'aktual',
    avgShort: 'rata²',
    avgForYears: 'Rata-rata {years} thn',
    avgForYearsLower: 'rata-rata {years} thn',
  },

  // ===========================================================================
  // Navigasi dan bilah atas
  // ===========================================================================
  nav: {
    navigationAria: 'Navigasi',
    sectionsAria: 'Bagian',
    mobileNavigationAria: 'Navigasi seluler',
    brandToHomeAria: 'Weatherly — ke beranda',
    toHomeAria: 'Ke beranda',
    home: 'Beranda',
    map: 'Peta',
    thirtyDay: '30 hari',
    uv: 'Indeks UV',
    settings: 'Pengaturan',
    favorites: 'Favorit',
    searchCityAria: 'Cari kota · {city}',
    locateMe: 'Lokasi saya',
    locating: 'Mencari…',
    locatingShort: 'Mendeteksi…',
    refreshForecastAria: 'Perbarui prakiraan',
    lightThemeTitle: 'Tema terang',
    darkThemeTitle: 'Tema gelap',
    enableLightThemeAria: 'Aktifkan tema terang',
    enableDarkThemeAria: 'Aktifkan tema gelap',
    toggleThemeTitle: 'Ganti tema',
    removeFavoriteAria: 'Hapus dari favorit · {city}',
    addFavoriteAria: 'Tambah ke favorit · {city}',
  },

  // ===========================================================================
  // Satuan ukuran dan arah mata angin
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'm/s',
    windKmh: 'km/j',
    pressureMmhg: 'mmHg',
    pressureHpa: 'hPa',
    precipMm: 'mm',
    precipMmPerHour: 'mm/j',
    snowCm: 'cm',
    airPmUnit: 'µg/m³',
    compass: ['U', 'TL', 'T', 'TG', 'S', 'BD', 'B', 'BL'],
  },

  // ===========================================================================
  // Tanggal, hari, dan durasi siang hari
  // ===========================================================================
  dates: {
    weekdaysShort: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    weekdaysFull: [
      'Minggu',
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat',
      'Sabtu',
    ],
    weekdaysCalendar: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
    monthsGenitive: [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ],
    monthsShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'Mei',
      'Jun',
      'Jul',
      'Agu',
      'Sep',
      'Okt',
      'Nov',
      'Des',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} jam {m} mnt',
    polarNight: 'Malam kutub',
    polarDay: 'Siang kutub',
    sunNeverRises: 'Matahari tidak terbit',
    sunNeverSets: 'Matahari tidak terbenam',
    daysPlural: {
      one: '{n} hari',
      few: '{n} hari',
      many: '{n} hari',
    },
  },

  // ===========================================================================
  // Bagian hari
  // ===========================================================================
  dayParts: {
    morning: 'Pagi',
    day: 'Siang',
    evening: 'Sore',
    night: 'Malam',
  },

  // ===========================================================================
  // Deskripsi kondisi cuaca (kode WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Cerah', shortLabel: 'Cerah' },
    1: { label: 'Sebagian besar cerah', shortLabel: 'Cerah berawan' },
    2: { label: 'Berawan sebagian', shortLabel: 'Berawan' },
    3: { label: 'Mendung', shortLabel: 'Mendung' },
    45: { label: 'Berkabut', shortLabel: 'Kabut' },
    48: { label: 'Kabut beku', shortLabel: 'Kabut' },
    51: { label: 'Gerimis ringan', shortLabel: 'Gerimis' },
    53: { label: 'Gerimis', shortLabel: 'Gerimis' },
    55: { label: 'Gerimis lebat', shortLabel: 'Gerimis' },
    56: { label: 'Gerimis beku', shortLabel: 'Hujan es' },
    57: { label: 'Gerimis beku lebat', shortLabel: 'Hujan es' },
    61: { label: 'Hujan ringan', shortLabel: 'Hujan' },
    63: { label: 'Hujan', shortLabel: 'Hujan' },
    65: { label: 'Hujan lebat', shortLabel: 'Hujan lebat' },
    66: { label: 'Hujan beku', shortLabel: 'Hujan beku' },
    67: { label: 'Hujan beku lebat', shortLabel: 'Hujan beku' },
    71: { label: 'Salju ringan', shortLabel: 'Salju' },
    73: { label: 'Salju', shortLabel: 'Salju' },
    75: { label: 'Salju lebat', shortLabel: 'Salju lebat' },
    77: { label: 'Butiran salju', shortLabel: 'Salju' },
    80: { label: 'Hujan deras ringan', shortLabel: 'Hujan' },
    81: { label: 'Hujan deras', shortLabel: 'Hujan deras' },
    82: { label: 'Hujan sangat deras', shortLabel: 'Hujan lebat' },
    85: { label: 'Hujan salju', shortLabel: 'Salju' },
    86: { label: 'Hujan salju lebat', shortLabel: 'Salju lebat' },
    95: { label: 'Badai petir', shortLabel: 'Petir' },
    96: { label: 'Badai petir dan hujan es', shortLabel: 'Hujan es' },
    99: { label: 'Badai petir hebat dan hujan es', shortLabel: 'Hujan es' },
    fallback: { label: 'Berawan sebagian', shortLabel: 'Berawan' },
    noData: { label: 'Tidak ada data', shortLabel: '—' },
  },

  // ===========================================================================
  // Kualitas udara (AQI dan PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Sangat baik',
    good: 'Baik',
    moderate: 'Sedang',
    poor: 'Buruk',
    veryPoor: 'Sangat buruk',
    hazardous: 'Berbahaya',
  },

  pm25Quality: {
    excellent: 'Sangat baik',
    good: 'Baik',
    moderate: 'Sedang',
    poor: 'Buruk',
    veryPoor: 'Sangat buruk',
    hazardous: 'Berbahaya',
  },

  // ===========================================================================
  // Fase bulan
  // ===========================================================================
  moon: {
    newMoon: 'Bulan baru',
    waxingCrescent: 'Sabit awal',
    firstQuarter: 'Kuartal pertama',
    waxingGibbous: 'Cembung awal',
    fullMoon: 'Bulan purnama',
    waningGibbous: 'Cembung akhir',
    lastQuarter: 'Kuartal akhir',
    waningCrescent: 'Sabit akhir',
  },

  // ===========================================================================
  // Layar beranda
  // ===========================================================================
  home: {
    feelsLike: 'Terasa seperti {temp}',
    hourlyTitle: 'Per jam',
    hourlyAria: 'Prakiraan per jam',
    hourlyEarlier: 'Sebelumnya',
    hourlyLater: 'Berikutnya',
    wellnessTitle: 'Cuaca & kenyamanan',
    uvLowLink: 'UV saat ini rendah ({uv}) →',
    tenDayTitle: 'Untuk 10 hari',

    // Kartu «Cuaca & kenyamanan»
    windTitle: 'Angin',
    windDirEmpty: 'Arah —',
    windGustsUpTo: ' · embusan {gust}',
    humidityTitle: 'Kelembapan',
    cloudCover: 'Tutupan awan {value}',
    cloudCoverEmpty: 'Tutupan awan —',
    pressureTitle: 'Tekanan',
    pressureLow: 'Rendah',
    pressureHigh: 'Tinggi',
    pressureNormal: 'Normal',
    daylightTitle: 'Siang hari',
    uvTitle: 'Indeks UV',
    uvMaxShort: '· maks. {value}',
    airTitle: 'Udara',
    waterTitle: 'Air laut',
    waterSubtitle: 'Suhu permukaan',
    moonTitle: 'Fase bulan',

    // Peta mini di beranda
    miniMapTitle: 'Peta curah hujan',
    miniMapLayerUnavailable: ' · lapisan tidak tersedia',
    miniMapOpen: 'Buka',
    miniMapAria: 'Peta mini curah hujan · {city}. Buka peta lengkap',
    miniMapFallback: 'Peta mini sementara tidak tersedia — gunakan bagian «Peta»',

    // Petunjuk singkat di bawah suhu (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'badai petir', verbStop: 'mereda', verbStart: 'diperkirakan terjadi' },
        heavySnow: { subject: 'salju lebat', verbStop: 'melemah', verbStart: 'diperkirakan turun' },
        snow: { subject: 'salju', verbStop: 'berhenti', verbStart: 'diperkirakan turun' },
        freezingRain: { subject: 'hujan beku', verbStop: 'berhenti', verbStart: 'diperkirakan turun' },
        drizzle: { subject: 'gerimis', verbStop: 'berhenti', verbStart: 'diperkirakan turun' },
        heavyRain: { subject: 'hujan lebat', verbStop: 'mereda', verbStart: 'diperkirakan turun' },
        rain: { subject: 'hujan', verbStop: 'berhenti', verbStart: 'diperkirakan turun' },
        generic: { subject: 'hujan', verbStop: 'berhenti', verbStart: 'diperkirakan turun' },
      },
      soonMinutes: 'sekitar {mins} menit lagi',
      soonOneHour: 'sekitar 1 jam lagi',
      soonTwoHours: 'sekitar 2 jam lagi',
      soonHoursMin: 'sekitar {h} jam {rem} menit lagi',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'Menjelang {time} {subject} {verbStop}',
      continuesHours: '{subject} berlanjut beberapa jam ke depan',
      startSoon: '{when} {verbStart} {subject}',
      startAfter: 'Setelah {time} {verbStart} {subject}',
      fogClearsAt: 'Menjelang {time} kabut menipis',
      fogContinues: 'Kabut berlanjut beberapa jam ke depan',
      nightCooling: 'Menjelang pagi suhu turun hingga {temp}',
      dryUntilSunset: 'Tidak ada hujan hingga matahari terbenam',
      dryNextHours: 'Beberapa jam ke depan tidak ada hujan',
      currentPrecipPerHour: 'Curah hujan: {amount}/jam',
      currentPrecipMins: 'Curah hujan {mins} mnt: {amount}',
      currentPrecipHours: 'Curah hujan {hours} jam: {amount}',
      currentPrecip: 'Curah hujan: {amount}',
    },
  },

  // ===========================================================================
  // Kartu harian (desktop, tampilan seluler, busur matahari, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Waktu',
    colWeather: 'Cuaca',
    colFeelsLike: 'Terasa',
    colWind: 'Angin, {unit}',
    colHumidity: 'Lembap',
    colPressure: 'Tek., {unit}',
    colPrecip: 'Hujan',
    gustsTitle: 'Embusan hingga {value} {unit}',
    sideUv: 'Indeks UV',
    sideUvMax: 'Indeks UV (maks.)',
    sideAqi: 'Udara (AQI)',
    sideWaterTemp: 'Suhu air',
    sideMoon: 'Bulan',
    sideMoonPhase: 'Fase bulan',
    waterShort: 'Air {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Siang hari',
    sunrise: 'Terbit',
    sunset: 'Terbenam',

    // Layar detail harian seluler
    mobileDateRailAria: 'Pilih tanggal prakiraan',
    mobileTempTitle: 'Suhu, {unit}',
    mobileFeelsNote: 'Di bawah adalah suhu terasa',
    mobilePrecipTitle: 'Peluang hujan',
    mobileWindTitle: 'Angin, {unit}',
    mobileGustsNote: '↑ Embusan angin',
    mobilePressureTitle: 'Tekanan, {unit}',
    mobileHumidityTitle: 'Kelembapan',
    mobileUvTitle: 'Indeks UV',
  },

  // ===========================================================================
  // Bagian «30 hari»
  // ===========================================================================
  thirtyDay: {
    title: '30 hari',
    legendForecastUntil: 'Prakiraan hingga {date} ({days})',
    legendForecastGeneric: 'Prakiraan Open-Meteo',
    legendClimate: 'Rata-rata 10 tahun',
    archiveLoading: 'Memuat data rata-rata 10 tahun',
    archiveError: 'Data arsip sementara tidak tersedia. {error}',
    climateDivider: 'Mulai {date} — rata-rata 10 tahun',
    cellSourceClimate: 'rata-rata 10 tahun',
    cellSourceForecast: 'prakiraan',
    cellSourcePast: 'hari lalu',
    cellAriaDay: '{todayPrefix}{date}, {source}, siang {dayTemp}, malam {nightTemp}',
    cellAriaEmpty: '{date}, tidak ada data',
    sheetTitleForecast: 'Prakiraan harian',
    sheetTitleClimate: 'Nilai rata-rata',
    sheetTitlePast: 'Hari lalu',
    sheetClimateNote:
      'Rata-rata iklim dari arsip ERA5 selama {years} tahun — ini adalah statistik tahun-tahun sebelumnya, bukan prakiraan pasti.',
    sheetAction: 'Selengkapnya',
  },

  // ===========================================================================
  // Bagian «Indeks UV»
  // ===========================================================================
  uv: {
    title: 'Indeks UV',
    daySelectorAria: 'Pilih hari untuk indeks UV',
    noDataTitle: 'Tidak ada data indeks UV',
    noDataDesc: 'Prakiraan indeks UV harian untuk kota ini sementara tidak tersedia.',
    dayNoDataTitle: 'Indeks UV · {day}',
    dayNoDataDesc: 'Data indeks UV tidak tersedia untuk hari yang dipilih.',
    kickerCurrent: 'Hari ini · Sekarang ({time})',
    kickerDailyMax: '{day} · Maksimum harian',
    dailyMaxWithPeak: 'Maks. harian {uv} · sekitar {time}',
    dailyMaxOnly: 'Maks. harian {uv}',
    peakAround: 'Puncak sekitar {time}',
    hourlyTitle: 'Per jam',
    hourlyUnavailable: 'Data indeks UV per jam tidak tersedia',
    hourlyPeakWithTier: 'Puncak sekitar {peakTime} · «{level}» mulai {tierTime}',
    hourlyLowAllDay: 'Rendah sepanjang hari (0)',
    hourlyNoData: 'Tidak ada data per jam untuk hari yang dipilih.',
    legendNow: 'Sekarang',
    legendPeak: 'Puncak',
    barStatusNow: 'sekarang',
    barStatusPeak: 'puncak harian',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'tidak ada data',
    scaleTitle: 'Skala indeks UV',
    modalLevelsAria: 'Tingkatan indeks UV',

    levels: {
      low: {
        label: 'Rendah',
        shortLabel: 'Rendah',
        advice: 'Perlindungan tidak diperlukan — aman beraktivitas di luar ruangan.',
        protections: {
          glasses: 'Kacamata saat terik',
        },
      },
      moderate: {
        label: 'Sedang',
        shortLabel: 'Sedang',
        advice: 'Siang hari sebaiknya berteduh dan gunakan tabir surya SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Kacamata hitam',
          hat: 'Topi',
        },
      },
      high: {
        label: 'Tinggi',
        shortLabel: 'Tinggi',
        advice:
          'Wajib SPF 50+, kacamata hitam, dan topi. Hindari matahari langsung pukul 11:00–16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Topi',
          glasses: 'Kacamata hitam',
          shade: 'Teduh di siang hari',
        },
      },
      'very-high': {
        label: 'Sangat tinggi',
        shortLabel: 'Sgt tinggi',
        advice: 'Risiko kulit terbakar dalam 15–25 menit. Perlu perlindungan maksimal dan tempat teduh.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Topi',
          glasses: 'Kacamata hitam',
          clothes: 'Pakaian tertutup',
          shade: 'Dalam ruangan / teduh',
        },
      },
      extreme: {
        label: 'Ekstrem',
        shortLabel: 'Ekstrem',
        advice: 'Berada di bawah matahari langsung berbahaya — sebaiknya tetap di dalam ruangan saat siang.',
        protections: {
          shade: 'Tetap di dalam ruangan',
          spf: 'SPF 50+',
          clothes: 'Pakaian tertutup',
          hat: 'Topi',
          glasses: 'Kacamata hitam',
        },
      },
    },
  },

  // ===========================================================================
  // Peta cuaca
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Curah hujan',
      temperature: 'Suhu',
      wind: 'Angin',
      pressure: 'Tekanan',
      snow_depth: 'Ketebalan salju',
      air_quality: 'Udara (PM2.5)',
    },
    layersAria: 'Lapisan peta',
    controlsAria: 'Kontrol peta',
    zoomIn: 'Perbesar',
    zoomOut: 'Perkecil',
    recenterCity: 'Ke lokasi saat ini',
    pause: 'Jeda',
    play: 'Putar',
    prevStep: 'Langkah sebelumnya',
    nextStep: 'Langkah berikutnya',
    timelineAria: 'Waktu pada peta',
    closeProbeAria: 'Tutup petunjuk',
    mobileScaleAria: 'Skala: {layer}, {unit}',
    allLayersDisabled: 'Semua lapisan peta nonaktif — aktifkan yang diperlukan di «Pengaturan»',
    layerUnsupported: 'Lapisan yang dipilih tidak didukung oleh model',
    loadingLayer: 'Memuat lapisan…',
    loadingLayerShown: ' (menampilkan {layer}, {time})',
    loadingLayers: 'Memuat lapisan…',
    modelPrefix: 'Model: ',
    unavailableTitle: 'Peta tidak tersedia',
    unavailableFallbackNote: 'Bagian lain aplikasi tetap berfungsi seperti biasa.',
    webglError: 'Peta tidak tersedia (WebGL2): {message}',
    webglGenericError: 'Gagal menginisialisasi peta WebGL2',
    basemapError: 'Gagal memuat peta dasar',
    layerAttachError: 'Gagal memasang lapisan peta',
    layerLoadError: 'Gagal memuat lapisan cuaca',
    layerUpdateError: 'Gagal memperbarui lapisan cuaca',
    manifestError: 'Gagal memuat manifes peta cuaca Open-Meteo',
    invalidManifestError: 'Manifes tidak valid ({modelId})',
  },

  // ===========================================================================
  // Pencarian kota dan favorit (modal)
  // ===========================================================================
  search: {
    modalTitle: 'Kota',
    inputPlaceholder: 'Cari kota',
    inputAria: 'Cari kota',
    clearAria: 'Hapus pencarian',
    searching: 'Mencari kota…',
    searchingShort: 'Mencari…',
    empty: 'Tidak ada hasil',
    emptyFavorites: 'Belum ada kota favorit',
    favoritesLabel: 'Favorit',
    resultsAria: 'Hasil pencarian',
    removeCityFavoriteAria: 'Hapus {city} dari favorit',
    addCityFavoriteAria: 'Tambah {city} ke favorit',
    removeFavoriteTitle: 'Hapus dari favorit',
    addFavoriteTitle: 'Tambah ke favorit',
  },

  // ===========================================================================
  // Pertama kali dibuka (pilih kota)
  // ===========================================================================
  onboarding: {
    themeLight: 'Terang',
    themeDark: 'Gelap',
    languageAria: 'Bahasa antarmuka',
    title: 'Pilih lokasi Anda',
    subtitle: 'Tentukan lokasi untuk prakiraan cuaca. Anda dapat mengubahnya nanti.',
    placeholder: 'Misalnya: Jakarta, Tokyo, London…',
    locateButton: 'Deteksi lokasi saya',
    locatingButton: 'Mendeteksi lokasi…',
    geoError: 'Gagal mendapatkan koordinat — silakan pilih lokasi melalui pencarian',
    popularLabel: 'Kota populer',
  },

  // ===========================================================================
  // Pengaturan
  // ===========================================================================
  settings: {
    title: 'Pengaturan',
    reset: 'Atur ulang',
    appearanceTitle: 'Tampilan & data',
    languageLabel: 'Bahasa',
    themeSystem: 'Sistem',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    refreshLabel: 'Pembaruan prakiraan',
    refreshButton: 'Perbarui',
    refreshingButton: 'Memperbarui…',
    updatedAt: 'Terakhir diperbarui: {time}',
    updatedLoaded: 'Data telah dimuat',
    updatedNever: 'Belum pernah diperbarui',
    cachedCopyAt: 'Salinan tersimpan pukul {time}',
    cachedCopy: 'Menampilkan salinan tersimpan',
    refreshErrorWithCache:
      'Gagal memperbarui prakiraan. {error} Menampilkan data yang dimuat sebelumnya.',
    refreshErrorNoCache: 'Gagal memuat prakiraan. {error}',
    offlineCachedBanner:
      'Tidak dapat terhubung ke layanan cuaca. Menampilkan data tersimpan{atTime}.',
    offlineCachedAt: ' dari {time}',

    unitsTitle: 'Satuan ukuran',
    unitTemp: 'Suhu',
    unitWind: 'Kecepatan angin',
    unitPressure: 'Tekanan',

    groupTabsTitle: 'Bagian navigasi',
    groupTabsSub: 'Sembunyikan tab yang tidak diperlukan dari menu',
    groupMapLayersTitle: 'Lapisan peta',
    groupMapLayersSub: 'Pilih lapisan cuaca yang ditampilkan di bagian «Peta»',
    groupMapControlsTitle: 'Opsi peta',
    groupMapControlsSub: 'Sesuaikan peta dengan preferensi Anda',
    groupHomeTitle: 'Di beranda',
    groupHomeSub: 'Susun tampilan beranda sesuai kebutuhan',
    groupMetricsTitle: 'Indikator',
    groupMetricsSub: 'Berlaku langsung di semua tempat: tabel, kartu, dan petunjuk',
    groupExtraTitle: 'Lainnya',

    miniMapPlacementLabel: 'Letak peta mini',
    miniMapBelowHourly: 'Di bawah «Per jam»',
    miniMapBelowHero: 'Di bawah ringkasan',
    miniMapAuto: 'Otomatis',
    miniMapAutoDesc:
      'Jika hujan atau salju diperkirakan turun dalam 2 jam ke depan, peta muncul tepat di bawah cuaca saat ini. Di waktu lain, di bawah prakiraan per jam.',

    resetModalTitle: 'Atur ulang pengaturan?',
    resetModalText:
      'Tampilan, satuan ukuran, dan widget akan kembali ke nilai awal. Kota favorit tetap tersimpan.',

    toggles: {
      tabMap: {
        label: 'Tab «Peta»',
        desc: 'Peta cuaca interaktif Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Tab «30 hari»',
        desc: 'Kalender dengan pilihan tanggal tertentu',
      },
      tabUv: {
        label: 'Tab «Indeks UV»',
        desc: 'Ilustrasi panduan, grafik per jam, dan skala',
      },
      mapLayerPrecipitation: {
        label: 'Curah hujan',
        desc: 'Intensitas hujan dan salju (mm/j)',
      },
      mapLayerTemperature: {
        label: 'Suhu',
        desc: 'Suhu udara pada ketinggian 2 m',
      },
      mapLayerWind: {
        label: 'Angin',
        desc: 'Kecepatan angin dan animasi partikel',
      },
      mapLayerPressure: {
        label: 'Tekanan',
        desc: 'Tekanan atmosfer dan isobar',
      },
      mapLayerSnowDepth: {
        label: 'Ketebalan salju',
        desc: 'Kedalaman lapisan salju (cm)',
      },
      mapLayerAirQuality: {
        label: 'Udara (PM2.5)',
        desc: 'Polusi partikel halus di udara',
      },
      mapZoomButtons: {
        label: 'Tombol zoom di peta',
        desc: 'Tombol + dan − di peta; zoom dengan gestur dan gulir tetap aktif',
      },
      mapLeftHand: {
        label: 'Mode kidal',
        desc: 'Memindahkan tombol di bagian «Peta» secara simetris',
      },
      homeHourly: {
        label: 'Per jam',
        desc: 'Prakiraan untuk 24 jam ke depan',
      },
      homeMiniMap: {
        label: 'Peta curah hujan',
        desc: 'Lapisan curah hujan langsung di atas kota saat ini',
      },
      homeWellness: {
        label: 'Cuaca & kenyamanan',
        desc: 'Kartu berbagai indikator cuaca utama',
      },
      homeTenDayChart: {
        label: 'Grafik 10 hari',
        desc: 'Prakiraan 10 hari dengan dinamika suhu',
      },
      homeDayCards: {
        label: 'Prakiraan detail harian',
        desc: 'Daftar kartu dengan data lengkap setiap hari',
      },
      showDescription: {
        label: 'Deskripsi cuaca tertulis',
        desc: 'Misalnya: «Mendung», «Hujan ringan»',
      },
      showFeelsLike: {
        label: 'Terasa seperti',
        desc: 'Suhu yang dirasakan tubuh',
      },
      showWind: {
        label: 'Angin dan arahnya',
        desc: 'Menampilkan kecepatan dan arah angin',
      },
      showWindGusts: {
        label: 'Embusan angin',
        desc: 'Ditampilkan saat embusan jauh lebih kuat dari rata-rata',
      },
      showHumidity: {
        label: 'Kelembapan',
        desc: 'Kelembapan udara relatif',
      },
      showPressure: {
        label: 'Tekanan',
        desc: 'Dalam satuan pilihan (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Curah hujan (mm / %)',
        desc: 'Jumlah dan peluang curah hujan',
      },
      showDaylight: {
        label: 'Siang hari',
        desc: 'Waktu matahari terbit, terbenam, dan durasinya',
      },
      showUvIndex: {
        label: 'Indeks UV',
        desc: 'Tingkat radiasi ultraviolet',
      },
      showAirQuality: {
        label: 'Kualitas udara (AQI)',
        desc: 'Indeks polusi partikel halus di udara',
      },
      showWaterTemp: {
        label: 'Suhu air',
        desc: 'Tidak ditampilkan untuk kota yang jauh dari laut',
      },
      showMoonPhase: {
        label: 'Fase bulan',
        desc: 'Tampilan bulan pada hari tertentu',
      },
      hideUvOnHomeWhenLow: {
        label: 'Sembunyikan saat UV ≤ 2',
        desc: 'Kartu muncul otomatis saat indeks UV lebih tinggi',
      },
      enableGeolocation: {
        label: 'Tampilkan «Lokasi saya»',
        desc: 'Koordinat hanya diminta saat tombol ditekan',
      },
      weatherAnimations: {
        label: 'Animasi cuaca',
        desc: 'Kilau air dan gerak hujan di latar kartu utama',
      },
    },
  },

  // ===========================================================================
  // Pemberitahuan, spanduk, dan layar muat
  // ===========================================================================
  notices: {
    storageSettingsFull: 'Gagal menyimpan pengaturan — penyimpanan lokal penuh.',
    storageFavoritesFull: 'Gagal menyimpan kota favorit — penyimpanan lokal penuh.',
    storageActiveCityFull: 'Gagal menyimpan kota terpilih — penyimpanan lokal penuh.',
    geoUnavailable: 'Geolokasi tidak tersedia',
    geoPermissionDenied: 'Akses lokasi tidak diizinkan',
    geoTimeout: 'Gagal menentukan koordinat tepat waktu',
    geoFailed: 'Gagal menentukan lokasi',
    forecastLoadErrorTitle: 'Gagal memuat prakiraan: {city}',
    forecastLoading: 'Memuat prakiraan: {city}…',
  },

  // ===========================================================================
  // Kesalahan jaringan dan layanan
  // ===========================================================================
  errors: {
    rateLimited: 'Terlalu banyak permintaan. Coba lagi sebentar lagi.',
    server5xxSearch: 'Layanan pencarian sementara tidak tersedia (galat {code}).',
    server5xxArchive: 'Layanan data arsip sementara tidak tersedia (galat {code}).',
    server5xxForecast: 'Layanan cuaca sementara tidak tersedia (galat {code}).',
    httpGeneric: 'Layanan mengembalikan galat ({code}).',
    offline: 'Tidak ada koneksi internet.',
    networkSearch: 'Tidak dapat terhubung ke layanan pencarian. Periksa koneksi internet Anda.',
    networkArchive: 'Tidak dapat terhubung ke layanan data arsip.',
    networkMap: 'Tidak dapat terhubung ke layanan peta.',
    networkForecast: 'Tidak dapat terhubung ke layanan cuaca. Periksa koneksi internet Anda.',
    timeout: 'Layanan terlalu lama merespons. Silakan coba lagi.',
    parseError: 'Data yang diterima tidak valid.',
    genericSearch: 'Gagal melakukan pencarian. Silakan coba lagi.',
    genericArchive: 'Gagal memuat data arsip.',
    genericMap: 'Gagal memuat data peta.',
    genericForecast: 'Gagal memuat prakiraan. Silakan coba lagi.',
  },
};
