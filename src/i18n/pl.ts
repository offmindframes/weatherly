import type { TranslationDict } from './types';

/**
 * Polski słownik interfejsu Weatherly.
 */
export const pl: TranslationDict = {
  locale: 'pl-PL',
  decimalSep: ',',

  // ===========================================================================
  // Wspólne przyciski i krótkie etykiety
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Zamknij',
    cancel: 'Anuluj',
    retry: 'Ponów',
    hide: 'Ukryj',
    add: 'Dodaj',
    moreDetails: 'Szczegóły',
    myLocation: 'Moja lokalizacja',
    noData: 'Brak danych',
    now: 'Teraz',
    today: 'Dziś',
    tomorrow: 'Jutro',
    yesterday: 'Wczoraj',
    day: 'Dzień',
    night: 'Noc',
    pastDay: 'Miniony dzień',
    pastDayBadge: 'miniony dzień',
    factBadge: 'Fakt',
    factBadgeLower: 'fakt',
    avgShort: 'śr.',
    avgForYears: 'Śr. z {years} lat',
    avgForYearsLower: 'śr. z {years} lat',
  },

  // ===========================================================================
  // Nawigacja i górny pasek
  // ===========================================================================
  nav: {
    navigationAria: 'Nawigacja',
    sectionsAria: 'Sekcje',
    mobileNavigationAria: 'Nawigacja mobilna',
    brandToHomeAria: 'Weatherly — na stronę główną',
    toHomeAria: 'Na stronę główną',
    home: 'Główna',
    map: 'Mapa',
    thirtyDay: '30 dni',
    uv: 'Indeks UV',
    settings: 'Ustawienia',
    favorites: 'Ulubione',
    searchCityAria: 'Szukaj miasta · {city}',
    locateMe: 'Znajdź mnie',
    locating: 'Szukam…',
    locatingShort: 'Ustalam…',
    refreshForecastAria: 'Odśwież prognozę',
    lightThemeTitle: 'Jasny motyw',
    darkThemeTitle: 'Ciemny motyw',
    enableLightThemeAria: 'Włącz jasny motyw',
    enableDarkThemeAria: 'Włącz ciemny motyw',
    toggleThemeTitle: 'Przełącz motyw',
    removeFavoriteAria: 'Usuń z ulubionych · {city}',
    addFavoriteAria: 'Dodaj do ulubionych · {city}',
  },

  // ===========================================================================
  // Jednostki miary i kierunki świata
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
    compass: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'],
  },

  // ===========================================================================
  // Daty, dni tygodnia, długość dnia
  // ===========================================================================
  dates: {
    // 0 = Niedziela .. 6 = Sobota (kolejność Date.getDay())
    weekdaysShort: ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'],
    weekdaysFull: [
      'Niedziela',
      'Poniedziałek',
      'Wtorek',
      'Środa',
      'Czwartek',
      'Piątek',
      'Sobota',
    ],
    // Nagłówki kolumn kalendarza (Pn–Nd)
    weekdaysCalendar: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'],
    monthsGenitive: [
      'stycznia',
      'lutego',
      'marca',
      'kwietnia',
      'maja',
      'czerwca',
      'lipca',
      'sierpnia',
      'września',
      'października',
      'listopada',
      'grudnia',
    ],
    monthsShort: [
      'sty',
      'lut',
      'mar',
      'kwi',
      'maj',
      'cze',
      'lip',
      'sie',
      'wrz',
      'paź',
      'lis',
      'gru',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Noc polarna',
    polarDay: 'Dzień polarny',
    sunNeverRises: 'Słońce nie wschodzi',
    sunNeverSets: 'Słońce nie zachodzi',
    daysPlural: {
      one: '{n} dzień',
      few: '{n} dni',
      many: '{n} dni',
    },
  },

  // ===========================================================================
  // Pory dnia
  // ===========================================================================
  dayParts: {
    morning: 'Rano',
    day: 'W dzień',
    evening: 'Wieczorem',
    night: 'W nocy',
  },

  // ===========================================================================
  // Opisy zjawisk pogodowych (kody WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Bezchmurnie', shortLabel: 'Pogodnie' },
    1: { label: 'Przeważnie pogodnie', shortLabel: 'Pogodnie' },
    2: { label: 'Częściowe zachmurzenie', shortLabel: 'Pochmurno' },
    3: { label: 'Zachmurzenie pełne', shortLabel: 'Pochmurno' },
    45: { label: 'Mgła', shortLabel: 'Mgła' },
    48: { label: 'Mgła osadzająca szadź', shortLabel: 'Mgła' },
    51: { label: 'Lekka mżawka', shortLabel: 'Mżawka' },
    53: { label: 'Mżawka', shortLabel: 'Mżawka' },
    55: { label: 'Silna mżawka', shortLabel: 'Mżawka' },
    56: { label: 'Marznąca mżawka', shortLabel: 'Gołoledź' },
    57: { label: 'Silna marznąca mżawka', shortLabel: 'Gołoledź' },
    61: { label: 'Słaby deszcz', shortLabel: 'Deszcz' },
    63: { label: 'Deszcz', shortLabel: 'Deszcz' },
    65: { label: 'Silny deszcz', shortLabel: 'Ulewa' },
    66: { label: 'Marznący deszcz', shortLabel: 'Marz. desz.' },
    67: { label: 'Silny marznący deszcz', shortLabel: 'Marz. desz.' },
    71: { label: 'Słaby śnieg', shortLabel: 'Śnieg' },
    73: { label: 'Śnieg', shortLabel: 'Śnieg' },
    75: { label: 'Silny śnieg', shortLabel: 'Śnieżyca' },
    77: { label: 'Śnieg ziarnisty', shortLabel: 'Śnieg' },
    80: { label: 'Przelotny deszcz', shortLabel: 'Deszcz' },
    81: { label: 'Ulewny deszcz', shortLabel: 'Ulewa' },
    82: { label: 'Gwałtowna ulewa', shortLabel: 'Ulewa' },
    85: { label: 'Opady śniegu', shortLabel: 'Śnieg' },
    86: { label: 'Silne opady śniegu', shortLabel: 'Śnieżyca' },
    95: { label: 'Burza', shortLabel: 'Burza' },
    96: { label: 'Burza z gradem', shortLabel: 'Grad' },
    99: { label: 'Silna burza z gradem', shortLabel: 'Grad' },
    fallback: { label: 'Częściowe zachmurzenie', shortLabel: 'Pochmurno' },
    noData: { label: 'Brak danych', shortLabel: '—' },
  },

  // ===========================================================================
  // Jakość powietrza (AQI i PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Bardzo dobry',
    good: 'Dobry',
    moderate: 'Umiarkowany',
    poor: 'Zły',
    veryPoor: 'Bardzo zły',
    hazardous: 'Niebezpieczny',
  },

  pm25Quality: {
    excellent: 'Bardzo dobra',
    good: 'Dobra',
    moderate: 'Umiarkowana',
    poor: 'Zła',
    veryPoor: 'Bardzo zła',
    hazardous: 'Niebezpieczna',
  },

  // ===========================================================================
  // Fazy księżyca
  // ===========================================================================
  moon: {
    newMoon: 'Nów',
    waxingCrescent: 'Przybywający sierp',
    firstQuarter: 'Pierwsza kwadra',
    waxingGibbous: 'Księżyc przybywający',
    fullMoon: 'Pełnia',
    waningGibbous: 'Księżyc ubywający',
    lastQuarter: 'Ostatnia kwadra',
    waningCrescent: 'Ubywający sierp',
  },

  // ===========================================================================
  // Ekran główny
  // ===========================================================================
  home: {
    feelsLike: 'Odczuwalna {temp}',
    hourlyTitle: 'Godzinowo',
    hourlyAria: 'Prognoza godzinowa',
    hourlyEarlier: 'Wcześniej',
    hourlyLater: 'Później',
    wellnessTitle: 'Pogoda i samopoczucie',
    uvLowLink: 'UV teraz niskie ({uv}) →',
    tenDayTitle: 'Na 10 dni',

    // Karty „Pogoda i samopoczucie”
    windTitle: 'Wiatr',
    windDirEmpty: 'Kierunek —',
    windGustsUpTo: ' · do {gust}',
    humidityTitle: 'Wilgotność',
    cloudCover: 'Zachmurzenie {value}',
    cloudCoverEmpty: 'Zachmurzenie —',
    pressureTitle: 'Ciśnienie',
    pressureLow: 'Obniżone',
    pressureHigh: 'Podwyższone',
    pressureNormal: 'W normie',
    daylightTitle: 'Długość dnia',
    uvTitle: 'Indeks UV',
    uvMaxShort: '· maks. {value}',
    airTitle: 'Powietrze',
    waterTitle: 'Woda',
    waterSubtitle: 'Temp. powierzchni',
    moonTitle: 'Faza księżyca',

    // Minimapa na głównej
    miniMapTitle: 'Mapa opadów',
    miniMapLayerUnavailable: ' · warstwa niedostępna',
    miniMapOpen: 'Otwórz',
    miniMapAria: 'Minimapa opadów · {city}. Przejdź do pełnej mapy',
    miniMapFallback: 'Minimapa chwilowo niedostępna — użyj sekcji „Mapa”',

    // Krótkie wskazówki pod temperaturą (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'burza', verbStop: 'osłabnie', verbStart: 'możliwa' },
        heavySnow: { subject: 'silny śnieg', verbStop: 'osłabnie', verbStart: 'możliwy' },
        snow: { subject: 'śnieg', verbStop: 'ustanie', verbStart: 'możliwy' },
        freezingRain: { subject: 'marznący deszcz', verbStop: 'ustanie', verbStart: 'możliwy' },
        drizzle: { subject: 'mżawka', verbStop: 'ustanie', verbStart: 'możliwa' },
        heavyRain: { subject: 'ulewa', verbStop: 'osłabnie', verbStart: 'możliwa' },
        rain: { subject: 'deszcz', verbStop: 'ustanie', verbStart: 'możliwy' },
        generic: { subject: 'opady', verbStop: 'ustaną', verbStart: 'możliwe' },
      },
      soonMinutes: 'za ~{mins} min',
      soonOneHour: 'za około godzinę',
      soonTwoHours: 'za około 2 godziny',
      soonHoursMin: 'za ~{h} h {rem} min',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'Do {time} {subject} {verbStop}',
      continuesHours: '{subject} jeszcze przez najbliższe godziny',
      startSoon: '{when} {verbStart} {subject}',
      startAfter: 'Po {time} {verbStart} {subject}',
      fogClearsAt: 'Do {time} mgła ustąpi',
      fogContinues: 'Mgła jeszcze przez najbliższe godziny',
      nightCooling: 'Do rana ochłodzi się do {temp}',
      dryUntilSunset: 'Bez opadów do zachodu słońca',
      dryNextHours: 'Bez opadów w najbliższych godzinach',
      currentPrecipPerHour: 'Opady: {amount}/h',
      currentPrecipMins: 'Opady w {mins} min: {amount}',
      currentPrecipHours: 'Opady w {hours} h: {amount}',
      currentPrecip: 'Opady: {amount}',
    },
  },

  // ===========================================================================
  // Karta dnia (desktop, widok mobilny, łuk słońca, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Godz.',
    colWeather: 'Pogoda',
    colFeelsLike: 'Odcz.',
    colWind: 'Wiatr, {unit}',
    colHumidity: 'Wilg.',
    colPressure: 'Ciśn., {unit}',
    colPrecip: 'Opady',
    gustsTitle: 'Porywy do {value} {unit}',
    sideUv: 'Indeks UV',
    sideUvMax: 'Indeks UV (maks.)',
    sideAqi: 'Powietrze (AQI)',
    sideWaterTemp: 'Temperatura wody',
    sideMoon: 'Księżyc',
    sideMoonPhase: 'Faza księżyca',
    waterShort: 'Woda {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Długość dnia',
    sunrise: 'Wschód',
    sunset: 'Zachód',

    // Mobilny widok szczegółów dnia
    mobileDateRailAria: 'Wybór daty prognozy',
    mobileTempTitle: 'Temperatura, {unit}',
    mobileFeelsNote: 'Poniżej — temperatura odczuwalna',
    mobilePrecipTitle: 'Prawdopodobieństwo opadów',
    mobileWindTitle: 'Wiatr, {unit}',
    mobileGustsNote: '↑ Porywy wiatru',
    mobilePressureTitle: 'Ciśnienie, {unit}',
    mobileHumidityTitle: 'Wilgotność',
    mobileUvTitle: 'Indeks UV',
  },

  // ===========================================================================
  // Sekcja „30 dni”
  // ===========================================================================
  thirtyDay: {
    title: '30 dni',
    legendForecastUntil: 'Prognoza do {date} ({days})',
    legendForecastGeneric: 'Prognoza Open-Meteo',
    legendClimate: 'Średnia z 10 lat',
    archiveLoading: 'Wczytuję średnie dane z 10 lat',
    archiveError: 'Dane archiwalne są chwilowo niedostępne. {error}',
    climateDivider: 'Od {date} — średnia z 10 lat',
    cellSourceClimate: 'średnia z 10 lat',
    cellSourceForecast: 'prognoza',
    cellSourcePast: 'miniony dzień',
    cellAriaDay: '{todayPrefix}{date}, {source}, w dzień {dayTemp}, w nocy {nightTemp}',
    cellAriaEmpty: '{date}, brak danych',
    sheetTitleForecast: 'Prognoza na dzień',
    sheetTitleClimate: 'Średnie wartości',
    sheetTitlePast: 'Miniony dzień',
    sheetClimateNote:
      'Średnia klimatyczna z archiwum ERA5 za {years} lat — to statystyka z poprzednich lat, a nie dokładna prognoza.',
    sheetAction: 'Szczegóły',
  },

  // ===========================================================================
  // Sekcja „Indeks UV”
  // ===========================================================================
  uv: {
    title: 'Indeks UV',
    daySelectorAria: 'Wybór dnia dla indeksu UV',
    noDataTitle: 'Brak danych o indeksie UV',
    noDataDesc: 'Dzienna prognoza indeksu UV dla tego miasta jest chwilowo niedostępna.',
    dayNoDataTitle: 'Indeks UV · {day}',
    dayNoDataDesc: 'Brak danych o indeksie UV dla wybranego dnia.',
    kickerCurrent: 'Dziś · Teraz ({time})',
    kickerDailyMax: '{day} · Maksimum dnia',
    dailyMaxWithPeak: 'Maks. dnia {uv} · około {time}',
    dailyMaxOnly: 'Maks. dnia {uv}',
    peakAround: 'Szczyt około {time}',
    hourlyTitle: 'Godzinowo',
    hourlyUnavailable: 'Dane godzinowe indeksu UV są niedostępne',
    hourlyPeakWithTier: 'Szczyt około {peakTime} · „{level}” od {tierTime}',
    hourlyLowAllDay: 'Niski przez cały dzień (0)',
    hourlyNoData: 'Brak danych godzinowych dla wybranego dnia.',
    legendNow: 'Teraz',
    legendPeak: 'Szczyt',
    barStatusNow: 'teraz',
    barStatusPeak: 'szczyt dnia',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'brak danych',
    scaleTitle: 'Skala indeksu UV',
    modalLevelsAria: 'Poziomy indeksu UV',

    levels: {
      low: {
        label: 'Niski',
        shortLabel: 'Niski',
        advice: 'Ochrona nie jest potrzebna — można spokojnie przebywać na zewnątrz.',
        protections: {
          glasses: 'Okulary w ostrym słońcu',
        },
      },
      moderate: {
        label: 'Umiarkowany',
        shortLabel: 'Umiark.',
        advice: 'W ciągu dnia trzymaj się cienia i stosuj krem z filtrem SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Okulary',
          hat: 'Nakrycie głowy',
        },
      },
      high: {
        label: 'Wysoki',
        shortLabel: 'Wysoki',
        advice:
          'Konieczny krem SPF 50+, okulary i czapka. Unikaj bezpośredniego słońca między 11:00 a 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Nakrycie głowy',
          glasses: 'Okulary',
          shade: 'Cień w dzień',
        },
      },
      'very-high': {
        label: 'Bardzo wysoki',
        shortLabel: 'B. wys.',
        advice: 'Wysokie ryzyko oparzeń w 15–25 minut. Potrzebna maksymalna ochrona i cień.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Nakrycie głowy',
          glasses: 'Okulary',
          clothes: 'Zakryta odzież',
          shade: 'Wnętrze / cień',
        },
      },
      extreme: {
        label: 'Ekstremalny',
        shortLabel: 'Ekstrem.',
        advice: 'Przebywanie na słońcu jest niebezpieczne — w dzień najlepiej zostać w pomieszczeniu.',
        protections: {
          shade: 'Zostań w pomieszczeniu',
          spf: 'SPF 50+',
          clothes: 'Zakryta odzież',
          hat: 'Nakrycie głowy',
          glasses: 'Okulary',
        },
      },
    },
  },

  // ===========================================================================
  // Mapa pogodowa
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Opady',
      temperature: 'Temperatura',
      wind: 'Wiatr',
      pressure: 'Ciśnienie',
      snow_depth: 'Pokrywa śnieżna',
      air_quality: 'Powietrze (PM2.5)',
    },
    layersAria: 'Warstwy mapy',
    controlsAria: 'Sterowanie mapą',
    zoomIn: 'Przybliż',
    zoomOut: 'Oddal',
    recenterCity: 'Do bieżącej lokalizacji',
    pause: 'Pauza',
    play: 'Odtwórz',
    prevStep: 'Poprzedni krok',
    nextStep: 'Następny krok',
    timelineAria: 'Czas na mapie',
    closeProbeAria: 'Zamknij podpowiedź',
    mobileScaleAria: 'Skala: {layer}, {unit}',
    allLayersDisabled: 'Wszystkie warstwy są wyłączone — włącz wybrane w „Ustawieniach”',
    layerUnsupported: 'Wybrana warstwa nie jest obsługiwana przez model',
    loadingLayer: 'Wczytywanie warstwy…',
    loadingLayerShown: ' (pokazano {layer}, {time})',
    loadingLayers: 'Wczytywanie warstw…',
    modelPrefix: 'Model: ',
    unavailableTitle: 'Mapa niedostępna',
    unavailableFallbackNote: 'Pozostałe sekcje aplikacji działają normalnie.',
    webglError: 'Mapa niedostępna (WebGL2): {message}',
    webglGenericError: 'Nie udało się uruchomić mapy WebGL2',
    basemapError: 'Nie udało się wczytać podkładu mapy',
    layerAttachError: 'Nie udało się podłączyć warstwy mapy',
    layerLoadError: 'Błąd wczytywania warstwy pogodowej',
    layerUpdateError: 'Błąd aktualizacji warstwy pogodowej',
    manifestError: 'Nie udało się wczytać manifestu mapy Open-Meteo',
    invalidManifestError: 'Nieprawidłowy manifest {modelId}',
  },

  // ===========================================================================
  // Wyszukiwanie miast i ulubione (modal)
  // ===========================================================================
  search: {
    modalTitle: 'Miasta',
    inputPlaceholder: 'Znajdź miasto',
    inputAria: 'Znajdź miasto',
    clearAria: 'Wyczyść wyszukiwanie',
    searching: 'Szukam miast…',
    searchingShort: 'Szukam…',
    empty: 'Nic nie znaleziono',
    emptyFavorites: 'Brak ulubionych miast',
    favoritesLabel: 'Ulubione',
    resultsAria: 'Wyniki wyszukiwania',
    removeCityFavoriteAria: 'Usuń {city} z ulubionych',
    addCityFavoriteAria: 'Dodaj {city} do ulubionych',
    removeFavoriteTitle: 'Usuń z ulubionych',
    addFavoriteTitle: 'Do ulubionych',
  },

  // ===========================================================================
  // Pierwsze uruchomienie (wybór miasta)
  // ===========================================================================
  onboarding: {
    themeLight: 'Jasny',
    themeDark: 'Ciemny',
    languageAria: 'Język interfejsu',
    title: 'Wybierz swoją miejscowość',
    subtitle:
      'Wskaż miejscowość dla prognozy pogody. Możesz ją zmienić później.',
    placeholder: 'Np.: Warszawa, Kraków, Londyn…',
    locateButton: 'Określ moją lokalizację',
    locatingButton: 'Ustalam lokalizację…',
    geoError: 'Nie udało się pobrać współrzędnych — wybierz miejscowość z wyszukiwarki',
    popularLabel: 'Popularne miasta',
  },

  // ===========================================================================
  // Ustawienia
  // ===========================================================================
  settings: {
    title: 'Ustawienia',
    reset: 'Resetuj',
    appearanceTitle: 'Wygląd i dane',
    languageLabel: 'Język',
    themeSystem: 'Systemowy',
    themeLight: 'Jasny',
    themeDark: 'Ciemny',
    refreshLabel: 'Odświeżanie prognozy',
    refreshButton: 'Odśwież',
    refreshingButton: 'Odświeżam…',
    updatedAt: 'Ostatnia aktualizacja: {time}',
    updatedLoaded: 'Dane wczytane',
    updatedNever: 'Jeszcze nie odświeżano',
    cachedCopyAt: 'Zapisana kopia z {time}',
    cachedCopy: 'Pokazano zapisaną kopię',
    refreshErrorWithCache:
      'Nie udało się odświeżyć prognozy. {error} Pokazano wcześniej zapisane dane.',
    refreshErrorNoCache: 'Nie udało się wczytać prognozy. {error}',
    offlineCachedBanner: 'Brak połączenia z serwisem pogodowym. Pokazano zapisane dane{atTime}.',
    offlineCachedAt: ' z {time}',

    unitsTitle: 'Jednostki miary',
    unitTemp: 'Temperatura',
    unitWind: 'Prędkość wiatru',
    unitPressure: 'Ciśnienie',

    groupTabsTitle: 'Sekcje nawigacji',
    groupTabsSub: 'Możesz ukryć niepotrzebne karty w menu',
    groupMapLayersTitle: 'Warstwy mapy',
    groupMapLayersSub: 'Wybierz warstwy pogodowe widoczne w sekcji „Mapa”',
    groupMapControlsTitle: 'Opcje mapy',
    groupMapControlsSub: 'Dostosuj mapę do swoich potrzeb',
    groupHomeTitle: 'Ekran główny',
    groupHomeSub: 'Ułóż własny ekran główny',
    groupMetricsTitle: 'Wskaźniki',
    groupMetricsSub: 'Działa od razu wszędzie: w tabelach, kartach i podpowiedziach',
    groupExtraTitle: 'Dodatkowe',

    miniMapPlacementLabel: 'Gdzie pokazywać mapę',
    miniMapBelowHourly: 'Pod sekcją „Godzinowo”',
    miniMapBelowHero: 'Pod podsumowaniem',
    miniMapAuto: 'Auto',
    miniMapAutoDesc:
      'Jeśli w ciągu najbliższych 2 godzin spodziewane są opady, mapa pojawi się od razu pod bieżącą pogodą. W pozostałym czasie — pod prognozą godzinową.',

    resetModalTitle: 'Zresetować ustawienia?',
    resetModalText:
      'Wygląd, jednostki miary i widżety wrócą do wartości domyślnych. Ulubione miasta zostaną zachowane.',

    toggles: {
      tabMap: {
        label: 'Karta „Mapa”',
        desc: 'Interaktywna mapa pogodowa Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Karta „30 dni”',
        desc: 'Kalendarz z możliwością wyboru konkretnego dnia',
      },
      tabUv: {
        label: 'Karta „Indeks UV”',
        desc: 'Ilustracje, słupki godzinowe i skala UV',
      },
      mapLayerPrecipitation: {
        label: 'Opady',
        desc: 'Natężenie deszczu i śniegu (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperatura',
        desc: 'Temperatura powietrza na wysokości 2 m',
      },
      mapLayerWind: {
        label: 'Wiatr',
        desc: 'Prędkość wiatru i animacja cząstek',
      },
      mapLayerPressure: {
        label: 'Ciśnienie',
        desc: 'Ciśnienie atmosferyczne i izobary',
      },
      mapLayerSnowDepth: {
        label: 'Pokrywa śnieżna',
        desc: 'Grubość pokrywy śnieżnej (cm)',
      },
      mapLayerAirQuality: {
        label: 'Powietrze (PM2.5)',
        desc: 'Zanieczyszczenie powietrza drobnym pyłem',
      },
      mapZoomButtons: {
        label: 'Przyciski skali na mapie',
        desc: 'Przyciski + i − na mapie; gesty i kółko myszy działają niezależnie',
      },
      mapLeftHand: {
        label: 'Tryb dla leworęcznych',
        desc: 'Odbija lustrzanie przyciski w sekcji „Mapa”',
      },
      homeHourly: {
        label: 'Godzinowo',
        desc: 'Prognoza na najbliższe 24 godziny',
      },
      homeMiniMap: {
        label: 'Mapa opadów',
        desc: 'Warstwa opadów na żywo nad wybranym miastem',
      },
      homeWellness: {
        label: 'Pogoda i samopoczucie',
        desc: 'Karty z najważniejszymi parametrami',
      },
      homeTenDayChart: {
        label: 'Wykres na 10 dni',
        desc: 'Prognoza pogody na 10 dni z przebiegiem temperatury',
      },
      homeDayCards: {
        label: 'Szczegółowa prognoza dzienna',
        desc: 'Lista kart ze szczegółami dla każdego dnia',
      },
      showDescription: {
        label: 'Opis słowny pogody',
        desc: 'Na przykład: „Pochmurno”, „Słaby śnieg”',
      },
      showFeelsLike: {
        label: 'Temperatura odczuwalna',
        desc: 'Subiektywne odczucie temperatury',
      },
      showWind: {
        label: 'Wiatr i kierunek',
        desc: 'Pokazuje prędkość i kierunek wiatru',
      },
      showWindGusts: {
        label: 'Porywy wiatru',
        desc: 'Pokazywane, gdy porywy wyraźnie przekraczają średnią',
      },
      showHumidity: {
        label: 'Wilgotność',
        desc: 'Wilgotność względna powietrza',
      },
      showPressure: {
        label: 'Ciśnienie',
        desc: 'W wybranych jednostkach (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Opady (mm / %)',
        desc: 'Ilość i prawdopodobieństwo opadów',
      },
      showDaylight: {
        label: 'Długość dnia',
        desc: 'Godzina wschodu, zachodu i czas trwania dnia',
      },
      showUvIndex: {
        label: 'Indeks UV',
        desc: 'Poziom promieniowania ultrafioletowego',
      },
      showAirQuality: {
        label: 'Jakość powietrza (AQI)',
        desc: 'Indeks zanieczyszczenia pyłami',
      },
      showWaterTemp: {
        label: 'Temperatura wody',
        desc: 'Ukryta dla miast położonych z dala od morza',
      },
      showMoonPhase: {
        label: 'Faza księżyca',
        desc: 'Wygląd księżyca w danym dniu',
      },
      hideUvOnHomeWhenLow: {
        label: 'Ukrywaj UV ≤ 2',
        desc: 'Karta pojawia się automatycznie przy wyższym UV',
      },
      enableGeolocation: {
        label: 'Pokazuj „Znajdź mnie”',
        desc: 'Współrzędne są pobierane dopiero po kliknięciu przycisku',
      },
      weatherAnimations: {
        label: 'Animacje pogody',
        desc: 'Refleksy i ruch opadów w tle głównej karty',
      },
    },
  },

  // ===========================================================================
  // Powiadomienia, banery i ekrany ładowania
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Nie udało się zapisać ustawień — pamięć lokalna jest pełna.',
    storageFavoritesFull:
      'Nie udało się zapisać ulubionych miast — pamięć lokalna jest pełna.',
    storageActiveCityFull:
      'Nie udało się zapisać wybranego miasta — pamięć lokalna jest pełna.',
    geoUnavailable: 'Geolokalizacja niedostępna',
    geoPermissionDenied: 'Odmówiono dostępu do lokalizacji',
    geoTimeout: 'Przekroczono czas ustalania lokalizacji',
    geoFailed: 'Nie udało się ustalić lokalizacji',
    forecastLoadErrorTitle: 'Nie udało się wczytać prognozy: {city}',
    forecastLoading: 'Wczytuję prognozę: {city}…',
  },

  // ===========================================================================
  // Błędy sieciowe i serwisowe
  // ===========================================================================
  errors: {
    rateLimited: 'Zbyt wiele zapytań. Spróbuj ponownie za minutę.',
    server5xxSearch: 'Serwis wyszukiwania jest chwilowo niedostępny (błąd {code}).',
    server5xxArchive: 'Serwis danych archiwalnych jest chwilowo niedostępny (błąd {code}).',
    server5xxForecast: 'Serwis pogodowy jest chwilowo niedostępny (błąd {code}).',
    httpGeneric: 'Serwis zwrócił błąd ({code}).',
    offline: 'Brak połączenia z internetem.',
    networkSearch: 'Brak połączenia z serwisem wyszukiwania. Sprawdź połączenie z internetem.',
    networkArchive: 'Brak połączenia z serwisem danych archiwalnych.',
    networkMap: 'Brak połączenia z serwisem map.',
    networkForecast: 'Brak połączenia z serwisem pogodowym. Sprawdź połączenie z internetem.',
    timeout: 'Serwis zbyt długo nie odpowiada. Spróbuj ponownie.',
    parseError: 'Otrzymano nieprawidłowe dane.',
    genericSearch: 'Nie udało się wyszukać. Spróbuj ponownie.',
    genericArchive: 'Nie udało się wczytać danych archiwalnych.',
    genericMap: 'Nie udało się wczytać danych mapy.',
    genericForecast: 'Nie udało się wczytać prognozy. Spróbuj ponownie.',
  },
};
