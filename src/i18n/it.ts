import type { TranslationDict } from './types';

/**
 * Dizionario italiano dell'interfaccia di Weatherly.
 */
export const it: TranslationDict = {
  locale: 'it-IT',
  decimalSep: ',',

  // ===========================================================================
  // Pulsanti comuni ed etichette brevi
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Chiudi',
    cancel: 'Annulla',
    retry: 'Riprova',
    hide: 'Nascondi',
    add: 'Aggiungi',
    moreDetails: 'Dettagli',
    myLocation: 'La mia posizione',
    noData: 'Nessun dato',
    now: 'Ora',
    today: 'Oggi',
    tomorrow: 'Domani',
    yesterday: 'Ieri',
    day: 'Giorno',
    night: 'Notte',
    pastDay: 'Giorno passato',
    pastDayBadge: 'giorno passato',
    factBadge: 'Osservato',
    factBadgeLower: 'osservato',
    avgShort: 'med.',
    avgForYears: 'Media di {years} anni',
    avgForYearsLower: 'media di {years} anni',
  },

  // ===========================================================================
  // Navigazione e barra superiore
  // ===========================================================================
  nav: {
    navigationAria: 'Navigazione',
    sectionsAria: 'Sezioni',
    mobileNavigationAria: 'Navigazione mobile',
    brandToHomeAria: 'Weatherly — vai alla home',
    toHomeAria: 'Vai alla home',
    home: 'Home',
    map: 'Mappa',
    thirtyDay: '30 giorni',
    uv: 'Indice UV',
    settings: 'Impostazioni',
    favorites: 'Preferiti',
    searchCityAria: 'Cerca città · {city}',
    locateMe: 'Trovami',
    locating: 'Ricerca…',
    locatingShort: 'Rilevo…',
    refreshForecastAria: 'Aggiorna previsioni',
    lightThemeTitle: 'Tema chiaro',
    darkThemeTitle: 'Tema scuro',
    enableLightThemeAria: 'Attiva tema chiaro',
    enableDarkThemeAria: 'Attiva tema scuro',
    toggleThemeTitle: 'Cambia tema',
    removeFavoriteAria: 'Rimuovi dai preferiti · {city}',
    addFavoriteAria: 'Aggiungi ai preferiti · {city}',
  },

  // ===========================================================================
  // Unità di misura e punti cardinali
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
    compass: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'],
  },

  // ===========================================================================
  // Date, giorni della settimana, durata della luce diurna
  // ===========================================================================
  dates: {
    // 0 = Domenica .. 6 = Sabato (ordine Date.getDay())
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'],
    weekdaysFull: [
      'Domenica',
      'Lunedì',
      'Martedì',
      'Mercoledì',
      'Giovedì',
      'Venerdì',
      'Sabato',
    ],
    // Intestazioni delle colonne del calendario (Lun–Dom)
    weekdaysCalendar: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'],
    monthsGenitive: [
      'gennaio',
      'febbraio',
      'marzo',
      'aprile',
      'maggio',
      'giugno',
      'luglio',
      'agosto',
      'settembre',
      'ottobre',
      'novembre',
      'dicembre',
    ],
    monthsShort: [
      'gen',
      'feb',
      'mar',
      'apr',
      'mag',
      'giu',
      'lug',
      'ago',
      'set',
      'ott',
      'nov',
      'dic',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Notte polare',
    polarDay: 'Giorno polare',
    sunNeverRises: 'Il sole non sorge',
    sunNeverSets: 'Il sole non tramonta',
    daysPlural: {
      one: '{n} giorno',
      few: '{n} giorni',
      many: '{n} giorni',
    },
  },

  // ===========================================================================
  // Fasce della giornata
  // ===========================================================================
  dayParts: {
    morning: 'Mattina',
    day: 'Giorno',
    evening: 'Sera',
    night: 'Notte',
  },

  // ===========================================================================
  // Condizioni meteo (codici WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Sereno', shortLabel: 'Sereno' },
    1: { label: 'Prevalentemente sereno', shortLabel: 'Poco nuv.' },
    2: { label: 'Parzialmente nuvoloso', shortLabel: 'Nuvoloso' },
    3: { label: 'Coperto', shortLabel: 'Coperto' },
    45: { label: 'Nebbia', shortLabel: 'Nebbia' },
    48: { label: 'Nebbia con brina', shortLabel: 'Nebbia' },
    51: { label: 'Pioviggine debole', shortLabel: 'Pioviggine' },
    53: { label: 'Pioviggine', shortLabel: 'Pioviggine' },
    55: { label: 'Pioviggine intensa', shortLabel: 'Pioviggine' },
    56: { label: 'Pioviggine gelata', shortLabel: 'Gelicidio' },
    57: { label: 'Pioviggine gelata intensa', shortLabel: 'Gelicidio' },
    61: { label: 'Pioggia debole', shortLabel: 'Pioggia' },
    63: { label: 'Pioggia', shortLabel: 'Pioggia' },
    65: { label: 'Pioggia intensa', shortLabel: 'Acquazzone' },
    66: { label: 'Pioggia gelata', shortLabel: 'Piog. gel.' },
    67: { label: 'Pioggia gelata intensa', shortLabel: 'Piog. gel.' },
    71: { label: 'Neve debole', shortLabel: 'Neve' },
    73: { label: 'Neve', shortLabel: 'Neve' },
    75: { label: 'Neve intensa', shortLabel: 'Bufera' },
    77: { label: 'Nevischio', shortLabel: 'Neve' },
    80: { label: 'Rovescio debole', shortLabel: 'Pioggia' },
    81: { label: 'Rovescio', shortLabel: 'Rovescio' },
    82: { label: 'Rovescio intenso', shortLabel: 'Acquazzone' },
    85: { label: 'Nevicata', shortLabel: 'Neve' },
    86: { label: 'Nevicata intensa', shortLabel: 'Bufera' },
    95: { label: 'Temporale', shortLabel: 'Temporale' },
    96: { label: 'Temporale con grandine', shortLabel: 'Grandine' },
    99: { label: 'Forte temporale con grandine', shortLabel: 'Grandine' },
    fallback: { label: 'Parzialmente nuvoloso', shortLabel: 'Nuvoloso' },
    noData: { label: 'Nessun dato', shortLabel: '—' },
  },

  // ===========================================================================
  // Qualità dell'aria (AQI e PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Ottimo',
    good: 'Buono',
    moderate: 'Moderato',
    poor: 'Scarso',
    veryPoor: 'Molto scarso',
    hazardous: 'Pericoloso',
  },

  pm25Quality: {
    excellent: 'Ottima',
    good: 'Buona',
    moderate: 'Moderata',
    poor: 'Scarsa',
    veryPoor: 'Molto scarsa',
    hazardous: 'Pericolosa',
  },

  // ===========================================================================
  // Fasi lunari
  // ===========================================================================
  moon: {
    newMoon: 'Luna nuova',
    waxingCrescent: 'Luna crescente',
    firstQuarter: 'Primo quarto',
    waxingGibbous: 'Gibbosa crescente',
    fullMoon: 'Luna piena',
    waningGibbous: 'Gibbosa calante',
    lastQuarter: 'Ultimo quarto',
    waningCrescent: 'Luna calante',
  },

  // ===========================================================================
  // Schermata principale
  // ===========================================================================
  home: {
    feelsLike: 'Percepita {temp}',
    hourlyTitle: 'Ora per ora',
    hourlyAria: 'Previsioni orarie',
    hourlyEarlier: 'Prima',
    hourlyLater: 'Dopo',
    wellnessTitle: 'Meteo e benessere',
    uvLowLink: 'UV basso ora ({uv}) →',
    tenDayTitle: 'Prossimi 10 giorni',

    // Schede «Meteo e benessere»
    windTitle: 'Vento',
    windDirEmpty: 'Direzione —',
    windGustsUpTo: ' · fino a {gust}',
    humidityTitle: 'Umidità',
    cloudCover: 'Nuvolosità {value}',
    cloudCoverEmpty: 'Nuvolosità —',
    pressureTitle: 'Pressione',
    pressureLow: 'Bassa',
    pressureHigh: 'Alta',
    pressureNormal: 'Nella norma',
    daylightTitle: 'Ore di luce',
    uvTitle: 'Indice UV',
    uvMaxShort: '· max {value}',
    airTitle: 'Aria',
    waterTitle: 'Acqua',
    waterSubtitle: 'T° in superficie',
    moonTitle: 'Fase lunare',

    // Mini-mappa nella home
    miniMapTitle: 'Mappa precipitazioni',
    miniMapLayerUnavailable: ' · livello non disponibile',
    miniMapOpen: 'Apri',
    miniMapAria: 'Mini-mappa precipitazioni · {city}. Apri la mappa completa',
    miniMapFallback: 'Mini-mappa temporaneamente non disponibile — usa la sezione «Mappa»',

    // Suggerimenti brevi sotto la temperatura (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'il temporale', verbStop: 'si attenuerà', verbStart: 'è previsto' },
        heavySnow: { subject: 'la neve intensa', verbStop: 'si attenuerà', verbStart: 'è prevista' },
        snow: { subject: 'la neve', verbStop: 'cesserà', verbStart: 'è prevista' },
        freezingRain: { subject: 'la pioggia gelata', verbStop: 'cesserà', verbStart: 'è prevista' },
        drizzle: { subject: 'la pioviggine', verbStop: 'cesserà', verbStart: 'è prevista' },
        heavyRain: { subject: 'la pioggia intensa', verbStop: 'si attenuerà', verbStart: 'è prevista' },
        rain: { subject: 'la pioggia', verbStop: 'cesserà', verbStart: 'è prevista' },
        generic: { subject: 'le precipitazioni', verbStop: 'cesseranno', verbStart: 'sono previste' },
      },
      soonMinutes: 'tra ~{mins} min',
      soonOneHour: 'tra circa un’ora',
      soonTwoHours: 'tra circa 2 ore',
      soonHoursMin: 'tra ~{h} h {rem} min',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'Entro le {time} {subject} {verbStop}',
      continuesHours: '{subject} anche nelle prossime ore',
      startSoon: '{when} {verbStart} {subject}',
      startAfter: 'Dopo le {time} {verbStart} {subject}',
      fogClearsAt: 'Entro le {time} la nebbia si diraderà',
      fogContinues: 'Nebbia anche nelle prossime ore',
      nightCooling: 'Entro mattina scenderà fino a {temp}',
      dryUntilSunset: 'Senza precipitazioni fino al tramonto',
      dryNextHours: 'Senza precipitazioni nelle prossime ore',
      currentPrecipPerHour: 'Precipitazioni: {amount}/h',
      currentPrecipMins: 'Precipitazioni in {mins} min: {amount}',
      currentPrecipHours: 'Precipitazioni in {hours} h: {amount}',
      currentPrecip: 'Precipitazioni: {amount}',
    },
  },

  // ===========================================================================
  // Scheda giornaliera (desktop, vista mobile, arco solare, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Ora',
    colWeather: 'Meteo',
    colFeelsLike: 'Percep.',
    colWind: 'Vento, {unit}',
    colHumidity: 'Umid.',
    colPressure: 'Press., {unit}',
    colPrecip: 'Precip.',
    gustsTitle: 'Raffiche fino a {value} {unit}',
    sideUv: 'Indice UV',
    sideUvMax: 'Indice UV (max)',
    sideAqi: 'Aria (AQI)',
    sideWaterTemp: 'Temperatura acqua',
    sideMoon: 'Luna',
    sideMoonPhase: 'Fase lunare',
    waterShort: 'Acqua {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Ore di luce',
    sunrise: 'Alba',
    sunset: 'Tramonto',

    // Schermata mobile di dettaglio giornaliero
    mobileDateRailAria: 'Seleziona la data delle previsioni',
    mobileTempTitle: 'Temperatura, {unit}',
    mobileFeelsNote: 'Sotto — temperatura percepita',
    mobilePrecipTitle: 'Probabilità di precipitazioni',
    mobileWindTitle: 'Vento, {unit}',
    mobileGustsNote: '↑ Raffiche di vento',
    mobilePressureTitle: 'Pressione, {unit}',
    mobileHumidityTitle: 'Umidità',
    mobileUvTitle: 'Indice UV',
  },

  // ===========================================================================
  // Sezione «30 giorni»
  // ===========================================================================
  thirtyDay: {
    title: '30 giorni',
    legendForecastUntil: 'Previsioni fino al {date} ({days})',
    legendForecastGeneric: 'Previsioni Open-Meteo',
    legendClimate: 'Media di 10 anni',
    archiveLoading: 'Caricamento medie degli ultimi 10 anni',
    archiveError: 'Dati d’archivio temporaneamente non disponibili. {error}',
    climateDivider: 'Dal {date} — media di 10 anni',
    cellSourceClimate: 'media di 10 anni',
    cellSourceForecast: 'previsione',
    cellSourcePast: 'giorno passato',
    cellAriaDay: '{todayPrefix}{date}, {source}, giorno {dayTemp}, notte {nightTemp}',
    cellAriaEmpty: '{date}, nessun dato',
    sheetTitleForecast: 'Previsione giornaliera',
    sheetTitleClimate: 'Valori medi',
    sheetTitlePast: 'Giorno passato',
    sheetClimateNote:
      'Media climatica dall’archivio ERA5 su {years} anni: si tratta di statistiche storiche, non di una previsione esatta.',
    sheetAction: 'Dettagli',
  },

  // ===========================================================================
  // Sezione «Indice UV»
  // ===========================================================================
  uv: {
    title: 'Indice UV',
    daySelectorAria: 'Selezione del giorno per l’indice UV',
    noDataTitle: 'Nessun dato sull’indice UV',
    noDataDesc: 'Le previsioni giornaliere dell’indice UV per questa città non sono disponibili al momento.',
    dayNoDataTitle: 'Indice UV · {day}',
    dayNoDataDesc: 'Nessun dato sull’indice UV per il giorno selezionato.',
    kickerCurrent: 'Oggi · Ora ({time})',
    kickerDailyMax: '{day} · Massimo giornaliero',
    dailyMaxWithPeak: 'Max giornaliero {uv} · verso le {time}',
    dailyMaxOnly: 'Max giornaliero {uv}',
    peakAround: 'Picco verso le {time}',
    hourlyTitle: 'Ora per ora',
    hourlyUnavailable: 'Dati orari dell’indice UV non disponibili',
    hourlyPeakWithTier: 'Picco verso le {peakTime} · «{level}» dalle {tierTime}',
    hourlyLowAllDay: 'Basso tutto il giorno (0)',
    hourlyNoData: 'Nessun dato orario per il giorno selezionato.',
    legendNow: 'Ora',
    legendPeak: 'Picco',
    barStatusNow: 'ora',
    barStatusPeak: 'picco del giorno',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'nessun dato',
    scaleTitle: 'Scala indice UV',
    modalLevelsAria: 'Livelli indice UV',

    levels: {
      low: {
        label: 'Basso',
        shortLabel: 'Basso',
        advice: 'Non è necessaria protezione — puoi stare all’aperto in tranquillità.',
        protections: {
          glasses: 'Occhiali in pieno sole',
        },
      },
      moderate: {
        label: 'Moderato',
        shortLabel: 'Moder.',
        advice: 'Nelle ore centrali resta all’ombra e applica una crema SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Occhiali',
          hat: 'Cappello',
        },
      },
      high: {
        label: 'Alto',
        shortLabel: 'Alto',
        advice:
          'Indispensabili SPF 50+, occhiali e cappello. Evita il sole diretto dalle 11:00 alle 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Cappello',
          glasses: 'Occhiali',
          shade: 'Ombra di giorno',
        },
      },
      'very-high': {
        label: 'Molto alto',
        shortLabel: 'M. alto',
        advice: 'Alto rischio di scottature in 15–25 minuti. Servono protezione massima e ombra.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Cappello',
          glasses: 'Occhiali',
          clothes: 'Abiti coprenti',
          shade: 'Al chiuso / ombra',
        },
      },
      extreme: {
        label: 'Estremo',
        shortLabel: 'Estremo',
        advice: 'Esporsi al sole diretto è pericoloso — di giorno è meglio restare al chiuso.',
        protections: {
          shade: 'Resta al chiuso',
          spf: 'SPF 50+',
          clothes: 'Abiti coprenti',
          hat: 'Cappello',
          glasses: 'Occhiali',
        },
      },
    },
  },

  // ===========================================================================
  // Mappa meteo
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Precipitazioni',
      temperature: 'Temperatura',
      wind: 'Vento',
      pressure: 'Pressione',
      snow_depth: 'Altezza neve',
      air_quality: 'Aria (PM2.5)',
    },
    layersAria: 'Livelli della mappa',
    controlsAria: 'Controlli della mappa',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    recenterCity: 'Torna alla posizione attuale',
    pause: 'Pausa',
    play: 'Riproduci',
    prevStep: 'Passo precedente',
    nextStep: 'Passo successivo',
    timelineAria: 'Orario sulla mappa',
    closeProbeAria: 'Chiudi riquadro',
    mobileScaleAria: 'Scala: {layer}, {unit}',
    allLayersDisabled: 'Tutti i livelli sono disattivati — attivali in «Impostazioni»',
    layerUnsupported: 'Il livello selezionato non è supportato dal modello',
    loadingLayer: 'Caricamento livello…',
    loadingLayerShown: ' (mostrato {layer}, {time})',
    loadingLayers: 'Caricamento livelli…',
    modelPrefix: 'Modello: ',
    unavailableTitle: 'Mappa non disponibile',
    unavailableFallbackNote: 'Le altre sezioni dell’app continuano a funzionare.',
    webglError: 'Mappa non disponibile (WebGL2): {message}',
    webglGenericError: 'Impossibile inizializzare la mappa WebGL2',
    basemapError: 'Impossibile caricare la mappa di base',
    layerAttachError: 'Impossibile collegare il livello della mappa',
    layerLoadError: 'Errore nel caricamento del livello meteo',
    layerUpdateError: 'Errore nell’aggiornamento del livello meteo',
    manifestError: 'Impossibile caricare il manifest della mappa meteo Open-Meteo',
    invalidManifestError: 'Manifest non valido {modelId}',
  },

  // ===========================================================================
  // Ricerca città e preferiti (modale)
  // ===========================================================================
  search: {
    modalTitle: 'Città',
    inputPlaceholder: 'Cerca città',
    inputAria: 'Cerca città',
    clearAria: 'Cancella ricerca',
    searching: 'Ricerca città…',
    searchingShort: 'Ricerca…',
    empty: 'Nessun risultato',
    emptyFavorites: 'Nessuna città preferita',
    favoritesLabel: 'Preferiti',
    resultsAria: 'Risultati della ricerca',
    removeCityFavoriteAria: 'Rimuovi {city} dai preferiti',
    addCityFavoriteAria: 'Aggiungi {city} ai preferiti',
    removeFavoriteTitle: 'Rimuovi dai preferiti',
    addFavoriteTitle: 'Aggiungi ai preferiti',
  },

  // ===========================================================================
  // Primo avvio (scelta della città)
  // ===========================================================================
  onboarding: {
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    languageAria: 'Lingua dell’interfaccia',
    title: 'Scegli la tua località',
    subtitle:
      'Indica una località per visualizzare le previsioni meteo. Potrai cambiarla in seguito.',
    placeholder: 'Es.: Roma, Milano, Londra…',
    locateButton: 'Rileva la mia posizione',
    locatingButton: 'Rilevamento posizione…',
    geoError: 'Impossibile ottenere le coordinate — scegli una località dalla ricerca',
    popularLabel: 'Città popolari',
  },

  // ===========================================================================
  // Impostazioni
  // ===========================================================================
  settings: {
    title: 'Impostazioni',
    reset: 'Ripristina',
    appearanceTitle: 'Aspetto e dati',
    languageLabel: 'Lingua',
    themeSystem: 'Sistema',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
    refreshLabel: 'Aggiornamento previsioni',
    refreshButton: 'Aggiorna',
    refreshingButton: 'Aggiornamento…',
    updatedAt: 'Ultimo aggiornamento: {time}',
    updatedLoaded: 'Dati caricati',
    updatedNever: 'Non ancora aggiornato',
    cachedCopyAt: 'Copia salvata delle {time}',
    cachedCopy: 'Mostrata copia salvata',
    refreshErrorWithCache:
      'Impossibile aggiornare le previsioni. {error} Sono mostrati i dati salvati in precedenza.',
    refreshErrorNoCache: 'Impossibile caricare le previsioni. {error}',
    offlineCachedBanner: 'Nessuna connessione al servizio meteo. Mostrati i dati salvati{atTime}.',
    offlineCachedAt: ' delle {time}',

    unitsTitle: 'Unità di misura',
    unitTemp: 'Temperatura',
    unitWind: 'Velocità del vento',
    unitPressure: 'Pressione',

    groupTabsTitle: 'Sezioni di navigazione',
    groupTabsSub: 'Puoi nascondere dal menu le schede che non usi',
    groupMapLayersTitle: 'Livelli della mappa',
    groupMapLayersSub: 'Scegli quali livelli meteo mostrare nella sezione «Mappa»',
    groupMapControlsTitle: 'Opzioni della mappa',
    groupMapControlsSub: 'Personalizza la mappa in base alle tue preferenze',
    groupHomeTitle: 'Schermata home',
    groupHomeSub: 'Componi la tua schermata principale',
    groupMetricsTitle: 'Indicatori',
    groupMetricsSub: 'Si applica ovunque: tabelle, schede e suggerimenti',
    groupExtraTitle: 'Altro',

    miniMapPlacementLabel: 'Dove mostrare la mappa',
    miniMapBelowHourly: 'Sotto «Ora per ora»',
    miniMapBelowHero: 'Sotto il riepilogo',
    miniMapAuto: 'Auto',
    miniMapAutoDesc:
      'Se sono previste precipitazioni nelle prossime 2 ore, la mappa appare subito sotto il meteo attuale. Altrimenti, sotto le previsioni orarie.',

    resetModalTitle: 'Ripristinare le impostazioni?',
    resetModalText:
      'Aspetto, unità di misura e widget torneranno ai valori predefiniti. Le città preferite resteranno salvate.',

    toggles: {
      tabMap: {
        label: 'Scheda «Mappa»',
        desc: 'Mappa meteo interattiva Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Scheda «30 giorni»',
        desc: 'Calendario per scegliere un giorno specifico',
      },
      tabUv: {
        label: 'Scheda «Indice UV»',
        desc: 'Illustrazioni, barre orarie e scala UV',
      },
      mapLayerPrecipitation: {
        label: 'Precipitazioni',
        desc: 'Intensità di pioggia e neve (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperatura',
        desc: 'Temperatura dell’aria a 2 m di altezza',
      },
      mapLayerWind: {
        label: 'Vento',
        desc: 'Velocità del vento e animazione particelle',
      },
      mapLayerPressure: {
        label: 'Pressione',
        desc: 'Pressione atmosferica e isobare',
      },
      mapLayerSnowDepth: {
        label: 'Altezza neve',
        desc: 'Spessore del manto nevoso (cm)',
      },
      mapLayerAirQuality: {
        label: 'Aria (PM2.5)',
        desc: 'Inquinamento dell’aria da particolato fine',
      },
      mapZoomButtons: {
        label: 'Pulsanti zoom sulla mappa',
        desc: 'Pulsanti + e − sulla mappa; gesti e rotella funzionano comunque',
      },
      mapLeftHand: {
        label: 'Modalità per mancini',
        desc: 'Sposta in modo speculare i pulsanti nella sezione «Mappa»',
      },
      homeHourly: {
        label: 'Ora per ora',
        desc: 'Previsioni per le prossime 24 ore',
      },
      homeMiniMap: {
        label: 'Mappa precipitazioni',
        desc: 'Livello precipitazioni in tempo reale sulla città attiva',
      },
      homeWellness: {
        label: 'Meteo e benessere',
        desc: 'Schede con i principali parametri ambientali',
      },
      homeTenDayChart: {
        label: 'Grafico a 10 giorni',
        desc: 'Previsioni a 10 giorni con andamento della temperatura',
      },
      homeDayCards: {
        label: 'Previsioni dettagliate per giorno',
        desc: 'Elenco di schede con i dettagli di ogni giornata',
      },
      showDescription: {
        label: 'Descrizione testuale del meteo',
        desc: 'Ad esempio: «Coperto», «Neve debole»',
      },
      showFeelsLike: {
        label: 'Temperatura percepita',
        desc: 'Temperatura avvertita dal corpo',
      },
      showWind: {
        label: 'Vento e direzione',
        desc: 'Mostra velocità e direzione del vento',
      },
      showWindGusts: {
        label: 'Raffiche di vento',
        desc: 'Mostrato quando le raffiche superano nettamente la media',
      },
      showHumidity: {
        label: 'Umidità',
        desc: 'Umidità relativa dell’aria',
      },
      showPressure: {
        label: 'Pressione',
        desc: 'Nell’unità scelta (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Precipitazioni (mm / %)',
        desc: 'Quantità e probabilità di precipitazioni',
      },
      showDaylight: {
        label: 'Ore di luce',
        desc: 'Orario di alba, tramonto e durata del giorno',
      },
      showUvIndex: {
        label: 'Indice UV',
        desc: 'Livello di radiazione ultravioletta',
      },
      showAirQuality: {
        label: 'Qualità dell’aria (AQI)',
        desc: 'Indice di inquinamento da particolato',
      },
      showWaterTemp: {
        label: 'Temperatura dell’acqua',
        desc: 'Nascosta per le città non sul mare',
      },
      showMoonPhase: {
        label: 'Fase lunare',
        desc: 'Aspetto della luna nel giorno selezionato',
      },
      hideUvOnHomeWhenLow: {
        label: 'Nascondi UV ≤ 2',
        desc: 'La scheda riappare da sola quando l’indice UV è più alto',
      },
      enableGeolocation: {
        label: 'Mostra «Trovami»',
        desc: 'Le coordinate vengono richieste solo al clic sul pulsante',
      },
      weatherAnimations: {
        label: 'Animazioni meteo',
        desc: 'Riflessi e movimento delle precipitazioni nello sfondo principale',
      },
    },
  },

  // ===========================================================================
  // Avvisi, banner e schermate di caricamento
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Impossibile salvare le impostazioni — memoria locale piena.',
    storageFavoritesFull:
      'Impossibile salvare le città preferite — memoria locale piena.',
    storageActiveCityFull:
      'Impossibile salvare la città selezionata — memoria locale piena.',
    geoUnavailable: 'Geolocalizzazione non disponibile',
    geoPermissionDenied: 'Accesso alla posizione negato',
    geoTimeout: 'Tempo scaduto per rilevare la posizione',
    geoFailed: 'Impossibile rilevare la posizione',
    forecastLoadErrorTitle: 'Impossibile caricare le previsioni: {city}',
    forecastLoading: 'Caricamento previsioni: {city}…',
  },

  // ===========================================================================
  // Errori di rete e di servizio
  // ===========================================================================
  errors: {
    rateLimited: 'Troppe richieste. Riprova tra un minuto.',
    server5xxSearch: 'Il servizio di ricerca è temporaneamente non disponibile (errore {code}).',
    server5xxArchive: 'Il servizio di archivio è temporaneamente non disponibile (errore {code}).',
    server5xxForecast: 'Il servizio meteo è temporaneamente non disponibile (errore {code}).',
    httpGeneric: 'Il servizio ha restituito un errore ({code}).',
    offline: 'Nessuna connessione a Internet.',
    networkSearch: 'Nessuna connessione al servizio di ricerca. Controlla la connessione a Internet.',
    networkArchive: 'Nessuna connessione al servizio di archivio.',
    networkMap: 'Nessuna connessione al servizio mappe.',
    networkForecast: 'Nessuna connessione al servizio meteo. Controlla la connessione a Internet.',
    timeout: 'Il servizio impiega troppo tempo a rispondere. Riprova.',
    parseError: 'Dati ricevuti non validi.',
    genericSearch: 'Ricerca non riuscita. Riprova.',
    genericArchive: 'Impossibile caricare i dati d’archivio.',
    genericMap: 'Impossibile caricare i dati della mappa.',
    genericForecast: 'Impossibile caricare le previsioni. Riprova.',
  },
};
