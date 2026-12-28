/**
 * Dictionnaire français de l’interface Weatherly.
 *
 * Tous les textes visibles de l’application sont regroupés dans ce fichier.
 * Les variables entre accolades comme {city}, {temp}, {time} doivent rester inchangées.
 */
import type { TranslationDict } from './types';

export const fr: TranslationDict = {
  locale: 'fr-FR',
  decimalSep: ',',

  // ===========================================================================
  // Boutons communs et libellés courts
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Fermer',
    cancel: 'Annuler',
    retry: 'Réessayer',
    hide: 'Masquer',
    add: 'Ajouter',
    moreDetails: 'Détails',
    myLocation: 'Ma position',
    noData: 'Aucune donnée',
    now: 'Maintenant',
    today: 'Aujourd’hui',
    tomorrow: 'Demain',
    yesterday: 'Hier',
    day: 'Jour',
    night: 'Nuit',
    pastDay: 'Jour passé',
    pastDayBadge: 'jour passé',
    factBadge: 'Observé',
    factBadgeLower: 'observé',
    avgShort: 'moy.',
    avgForYears: 'Moy. {years} ans',
    avgForYearsLower: 'moy. {years} ans',
  },

  // ===========================================================================
  // Navigation et barre supérieure
  // ===========================================================================
  nav: {
    navigationAria: 'Navigation',
    sectionsAria: 'Sections',
    mobileNavigationAria: 'Navigation mobile',
    brandToHomeAria: 'Weatherly — accueil',
    toHomeAria: 'Retour à l’accueil',
    home: 'Accueil',
    map: 'Carte',
    thirtyDay: '30 jours',
    uv: 'Indice UV',
    settings: 'Paramètres',
    favorites: 'Favoris',
    searchCityAria: 'Rechercher une ville · {city}',
    locateMe: 'Me localiser',
    locating: 'Localisation…',
    locatingShort: 'Recherche…',
    refreshForecastAria: 'Actualiser les prévisions',
    lightThemeTitle: 'Thème clair',
    darkThemeTitle: 'Thème sombre',
    enableLightThemeAria: 'Activer le thème clair',
    enableDarkThemeAria: 'Activer le thème sombre',
    toggleThemeTitle: 'Changer de thème',
    removeFavoriteAria: 'Retirer des favoris · {city}',
    addFavoriteAria: 'Ajouter aux favoris · {city}',
  },

  // ===========================================================================
  // Unités et points cardinaux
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
    compass: ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'] as const,
  },

  // ===========================================================================
  // Dates, jours de la semaine, durée du jour
  // ===========================================================================
  dates: {
    // 0 = Dimanche .. 6 = Samedi (ordre de Date.getDay())
    weekdaysShort: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] as const,
    weekdaysFull: [
      'Dimanche',
      'Lundi',
      'Mardi',
      'Mercredi',
      'Jeudi',
      'Vendredi',
      'Samedi',
    ] as const,
    // En-têtes des colonnes du calendrier (Lun–Dim)
    weekdaysCalendar: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const,
    monthsGenitive: [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ] as const,
    monthsShort: [
      'janv.',
      'févr.',
      'mars',
      'avr.',
      'mai',
      'juin',
      'juil.',
      'août',
      'sept.',
      'oct.',
      'nov.',
      'déc.',
    ] as const,
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{wd} {dayMonth}',
    relativeDay: '{wd} {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Nuit polaire',
    polarDay: 'Jour polaire',
    sunNeverRises: 'Le soleil ne se lève pas',
    sunNeverSets: 'Le soleil ne se couche pas',
    daysPlural: {
      one: '{n} jour',
      few: '{n} jours',
      many: '{n} jours',
    },
  },

  // ===========================================================================
  // Moments de la journée
  // ===========================================================================
  dayParts: {
    morning: 'Matin',
    day: 'Journée',
    evening: 'Soir',
    night: 'Nuit',
  },

  // ===========================================================================
  // Descriptions météo (codes WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Dégagé', shortLabel: 'Dégagé' },
    1: { label: 'Plutôt dégagé', shortLabel: 'Peu nuageux' },
    2: { label: 'Partiellement nuageux', shortLabel: 'Nuageux' },
    3: { label: 'Couvert', shortLabel: 'Couvert' },
    45: { label: 'Brouillard', shortLabel: 'Brouillard' },
    48: { label: 'Brouillard givrant', shortLabel: 'Brouillard' },
    51: { label: 'Bruine légère', shortLabel: 'Bruine' },
    53: { label: 'Bruine', shortLabel: 'Bruine' },
    55: { label: 'Forte bruine', shortLabel: 'Bruine' },
    56: { label: 'Bruine verglaçante', shortLabel: 'Verglas' },
    57: { label: 'Forte bruine verglaçante', shortLabel: 'Verglas' },
    61: { label: 'Pluie faible', shortLabel: 'Pluie' },
    63: { label: 'Pluie', shortLabel: 'Pluie' },
    65: { label: 'Forte pluie', shortLabel: 'Forte pluie' },
    66: { label: 'Pluie verglaçante', shortLabel: 'Verglas' },
    67: { label: 'Forte pluie verglaçante', shortLabel: 'Verglas' },
    71: { label: 'Neige faible', shortLabel: 'Neige' },
    73: { label: 'Neige', shortLabel: 'Neige' },
    75: { label: 'Forte neige', shortLabel: 'Forte neige' },
    77: { label: 'Grains de neige', shortLabel: 'Neige' },
    80: { label: 'Averses faibles', shortLabel: 'Averses' },
    81: { label: 'Averses', shortLabel: 'Averses' },
    82: { label: 'Fortes averses', shortLabel: 'Forte pluie' },
    85: { label: 'Averses de neige', shortLabel: 'Neige' },
    86: { label: 'Fortes averses de neige', shortLabel: 'Forte neige' },
    95: { label: 'Orage', shortLabel: 'Orage' },
    96: { label: 'Orage avec grêle', shortLabel: 'Grêle' },
    99: { label: 'Orage violent avec grêle', shortLabel: 'Grêle' },
    fallback: { label: 'Partiellement nuageux', shortLabel: 'Nuageux' },
    noData: { label: 'Aucune donnée', shortLabel: '—' },
  },

  // ===========================================================================
  // Qualité de l’air (AQI et PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Excellente',
    good: 'Bonne',
    moderate: 'Modérée',
    poor: 'Mauvaise',
    veryPoor: 'Très mauvaise',
    hazardous: 'Dangereuse',
  },

  pm25Quality: {
    excellent: 'Excellente',
    good: 'Bonne',
    moderate: 'Modérée',
    poor: 'Mauvaise',
    veryPoor: 'Très mauvaise',
    hazardous: 'Dangereuse',
  },

  // ===========================================================================
  // Phases de la lune
  // ===========================================================================
  moon: {
    newMoon: 'Nouvelle lune',
    waxingCrescent: 'Premier croissant',
    firstQuarter: 'Premier quartier',
    waxingGibbous: 'Lune gibbeuse croissante',
    fullMoon: 'Pleine lune',
    waningGibbous: 'Lune gibbeuse décroissante',
    lastQuarter: 'Dernier quartier',
    waningCrescent: 'Dernier croissant',
  },

  // ===========================================================================
  // Écran d’accueil
  // ===========================================================================
  home: {
    feelsLike: 'Ressenti {temp}',
    hourlyTitle: 'Heure par heure',
    hourlyAria: 'Prévisions heure par heure',
    hourlyEarlier: 'Plus tôt',
    hourlyLater: 'Plus tard',
    wellnessTitle: 'Météo et bien-être',
    uvLowLink: 'UV faible en ce moment ({uv}) →',
    tenDayTitle: 'Sur 10 jours',

    // Cartes « Météo et bien-être »
    windTitle: 'Vent',
    windDirEmpty: 'Direction —',
    windGustsUpTo: ' · jusqu’à {gust}',
    humidityTitle: 'Humidité',
    cloudCover: 'Nébulosité {value}',
    cloudCoverEmpty: 'Nébulosité —',
    pressureTitle: 'Pression',
    pressureLow: 'Basse',
    pressureHigh: 'Élevée',
    pressureNormal: 'Normale',
    daylightTitle: 'Durée du jour',
    uvTitle: 'Indice UV',
    uvMaxShort: '· max. {value}',
    airTitle: 'Air',
    waterTitle: 'Eau',
    waterSubtitle: 'T° de surface',
    moonTitle: 'Phase lunaire',

    // Mini-carte sur l’accueil
    miniMapTitle: 'Carte des précipitations',
    miniMapLayerUnavailable: ' · couche indisponible',
    miniMapOpen: 'Ouvrir',
    miniMapAria: 'Mini-carte des précipitations · {city}. Ouvrir la carte complète',
    miniMapFallback: 'Mini-carte temporairement indisponible — utilisez la section « Carte »',

    // Courtes indications sous la température (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'l’orage', verbStop: 'va se calmer', verbStart: 'est attendu' },
        heavySnow: { subject: 'la forte neige', verbStop: 'va faiblir', verbStart: 'est attendue' },
        snow: { subject: 'la neige', verbStop: 'va cesser', verbStart: 'est attendue' },
        freezingRain: { subject: 'la pluie verglaçante', verbStop: 'va cesser', verbStart: 'est attendue' },
        drizzle: { subject: 'la bruine', verbStop: 'va cesser', verbStart: 'est attendue' },
        heavyRain: { subject: 'la forte pluie', verbStop: 'va faiblir', verbStart: 'est attendue' },
        rain: { subject: 'la pluie', verbStop: 'va cesser', verbStart: 'est attendue' },
        generic: { subject: 'les précipitations', verbStop: 'vont cesser', verbStart: 'sont attendues' },
      },
      soonMinutes: 'dans ~{mins} min',
      soonOneHour: 'dans environ une heure',
      soonTwoHours: 'dans environ 2 heures',
      soonHoursMin: 'dans ~{h} h {rem} min',
      stopSoon: '{subject} {verbStop} {when}',
      stopAt: '{subject} {verbStop} d’ici {time}',
      continuesHours: '{subject} encore pour quelques heures',
      startSoon: '{subject} {verbStart} {when}',
      startAfter: '{subject} {verbStart} après {time}',
      fogClearsAt: 'Le brouillard se dissipera d’ici {time}',
      fogContinues: 'Le brouillard persistera ces prochaines heures',
      nightCooling: 'Refroidissement jusqu’à {temp} d’ici le matin',
      dryUntilSunset: 'Pas de précipitations jusqu’au coucher du soleil',
      dryNextHours: 'Pas de précipitations dans les prochaines heures',
      currentPrecipPerHour: 'Précipitations : {amount}/h',
      currentPrecipMins: 'Précipitations sur {mins} min : {amount}',
      currentPrecipHours: 'Précipitations sur {hours} h : {amount}',
      currentPrecip: 'Précipitations : {amount}',
    },
  },

  // ===========================================================================
  // Carte du jour (bureau, détail mobile, arc solaire, infobulle)
  // ===========================================================================
  dayCard: {
    colTime: 'Heure',
    colWeather: 'Météo',
    colFeelsLike: 'Ressenti',
    colWind: 'Vent, {unit}',
    colHumidity: 'Humid.',
    colPressure: 'Press., {unit}',
    colPrecip: 'Précip.',
    gustsTitle: 'Rafales jusqu’à {value} {unit}',
    sideUv: 'Indice UV',
    sideUvMax: 'Indice UV (max.)',
    sideAqi: 'Air (AQI)',
    sideWaterTemp: 'Température de l’eau',
    sideMoon: 'Lune',
    sideMoonPhase: 'Phase lunaire',
    waterShort: 'Eau {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Durée du jour',
    sunrise: 'Lever',
    sunset: 'Coucher',

    // Vue détaillée mobile du jour
    mobileDateRailAria: 'Choisir la date des prévisions',
    mobileTempTitle: 'Température, {unit}',
    mobileFeelsNote: 'Ci-dessous — ressenti',
    mobilePrecipTitle: 'Risque de précipitations',
    mobileWindTitle: 'Vent, {unit}',
    mobileGustsNote: '↑ Rafales de vent',
    mobilePressureTitle: 'Pression, {unit}',
    mobileHumidityTitle: 'Humidité',
    mobileUvTitle: 'Indice UV',
  },

  // ===========================================================================
  // Section « 30 jours »
  // ===========================================================================
  thirtyDay: {
    title: '30 jours',
    legendForecastUntil: 'Prévisions jusqu’au {date} ({days})',
    legendForecastGeneric: 'Prévisions Open-Meteo',
    legendClimate: 'Moyenne sur 10 ans',
    archiveLoading: 'Chargement des moyennes sur 10 ans',
    archiveError: 'Les données d’archives sont temporairement indisponibles. {error}',
    climateDivider: 'À partir du {date} — moyenne sur 10 ans',
    cellSourceClimate: 'moyenne sur 10 ans',
    cellSourceForecast: 'prévision',
    cellSourcePast: 'jour passé',
    cellAriaDay: '{todayPrefix}{date}, {source}, jour {dayTemp}, nuit {nightTemp}',
    cellAriaEmpty: '{date}, aucune donnée',
    sheetTitleForecast: 'Prévisions du jour',
    sheetTitleClimate: 'Moyennes climatiques',
    sheetTitlePast: 'Jour passé',
    sheetClimateNote:
      'Moyenne climatique issue de l’archive ERA5 sur {years} ans — statistiques des années passées, pas une prévision exacte.',
    sheetAction: 'Détails',
  },

  // ===========================================================================
  // Section « Indice UV »
  // ===========================================================================
  uv: {
    title: 'Indice UV',
    daySelectorAria: 'Choisir un jour pour l’indice UV',
    noDataTitle: 'Aucune donnée d’indice UV',
    noDataDesc: 'Les prévisions quotidiennes de l’indice UV sont temporairement indisponibles pour cette ville.',
    dayNoDataTitle: 'Indice UV · {day}',
    dayNoDataDesc: 'Aucune donnée d’indice UV disponible pour le jour sélectionné.',
    kickerCurrent: 'Aujourd’hui · Maintenant ({time})',
    kickerDailyMax: '{day} · Maximum du jour',
    dailyMaxWithPeak: 'Max. du jour {uv} · vers {time}',
    dailyMaxOnly: 'Max. du jour {uv}',
    peakAround: 'Pic vers {time}',
    hourlyTitle: 'Heure par heure',
    hourlyUnavailable: 'Données horaires d’indice UV indisponibles',
    hourlyPeakWithTier: 'Pic vers {peakTime} · « {level} » dès {tierTime}',
    hourlyLowAllDay: 'Faible toute la journée (0)',
    hourlyNoData: 'Aucune donnée horaire pour le jour sélectionné.',
    legendNow: 'Maintenant',
    legendPeak: 'Pic',
    barStatusNow: 'maintenant',
    barStatusPeak: 'pic du jour',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'aucune donnée',
    scaleTitle: 'Échelle de l’indice UV',
    modalLevelsAria: 'Niveaux de l’indice UV',

    levels: {
      low: {
        label: 'Faible',
        shortLabel: 'Faible',
        advice: 'Aucune protection requise — vous pouvez profiter de l’extérieur sereinement.',
        protections: {
          glasses: 'Lunettes par fort soleil',
        },
      },
      moderate: {
        label: 'Modéré',
        shortLabel: 'Modéré',
        advice: 'Privilégiez l’ombre à la mi-journée et appliquez une crème SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Lunettes',
          hat: 'Chapeau',
        },
      },
      high: {
        label: 'Élevé',
        shortLabel: 'Élevé',
        advice:
          'SPF 50+, lunettes et chapeau indispensables. Évitez le soleil direct entre 11:00 et 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Chapeau',
          glasses: 'Lunettes',
          shade: 'Ombre le midi',
        },
      },
      'very-high': {
        label: 'Très élevé',
        shortLabel: 'T. élevé',
        advice: 'Risque élevé de coup de soleil en 15 à 25 minutes. Protection maximale et ombre nécessaires.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Chapeau',
          glasses: 'Lunettes',
          clothes: 'Vêtements couvrants',
          shade: 'À l’intérieur / ombre',
        },
      },
      extreme: {
        label: 'Extrême',
        shortLabel: 'Extrême',
        advice: 'L’exposition directe au soleil est dangereuse — restez de préférence à l’intérieur en journée.',
        protections: {
          shade: 'Restez à l’intérieur',
          spf: 'SPF 50+',
          clothes: 'Vêtements couvrants',
          hat: 'Chapeau',
          glasses: 'Lunettes',
        },
      },
    },
  },

  // ===========================================================================
  // Carte météo
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Précipitations',
      temperature: 'Température',
      wind: 'Vent',
      pressure: 'Pression',
      snow_depth: 'Hauteur de neige',
      air_quality: 'Air (PM2.5)',
    },
    layersAria: 'Couches de la carte',
    controlsAria: 'Commandes de la carte',
    zoomIn: 'Zoomer',
    zoomOut: 'Dézoomer',
    recenterCity: 'Centrer sur la position actuelle',
    pause: 'Pause',
    play: 'Lecture',
    prevStep: 'Étape précédente',
    nextStep: 'Étape suivante',
    timelineAria: 'Chronologie de la carte',
    closeProbeAria: 'Fermer l’infobulle',
    mobileScaleAria: 'Échelle : {layer}, {unit}',
    allLayersDisabled: 'Toutes les couches sont désactivées — activez celles de votre choix dans les Paramètres',
    layerUnsupported: 'La couche sélectionnée n’est pas prise en charge par ce modèle',
    loadingLayer: 'Chargement de la couche…',
    loadingLayerShown: ' (affiché : {layer}, {time})',
    loadingLayers: 'Chargement des couches…',
    modelPrefix: 'Modèle : ',
    unavailableTitle: 'Carte indisponible',
    unavailableFallbackNote: 'Les autres sections de l’application continuent de fonctionner.',
    webglError: 'Carte indisponible (WebGL2) : {message}',
    webglGenericError: 'Impossible d’initialiser la carte WebGL2',
    basemapError: 'Impossible de charger le fond de carte',
    layerAttachError: 'Impossible d’ajouter la couche à la carte',
    layerLoadError: 'Erreur lors du chargement de la couche météo',
    layerUpdateError: 'Erreur lors de la mise à jour de la couche météo',
    manifestError: 'Impossible de charger le manifeste de la carte météo Open-Meteo',
    invalidManifestError: 'Manifeste invalide {modelId}',
  },

  // ===========================================================================
  // Recherche de villes et favoris (fenêtre modale)
  // ===========================================================================
  search: {
    modalTitle: 'Villes',
    inputPlaceholder: 'Rechercher une ville',
    inputAria: 'Rechercher une ville',
    clearAria: 'Effacer la recherche',
    searching: 'Recherche en cours…',
    searchingShort: 'Recherche…',
    empty: 'Aucun résultat',
    emptyFavorites: 'Aucune ville favorite pour l’instant',
    favoritesLabel: 'Favoris',
    resultsAria: 'Résultats de recherche',
    removeCityFavoriteAria: 'Retirer {city} des favoris',
    addCityFavoriteAria: 'Ajouter {city} aux favoris',
    removeFavoriteTitle: 'Retirer des favoris',
    addFavoriteTitle: 'Ajouter aux favoris',
  },

  // ===========================================================================
  // Premier lancement (sélection de la ville)
  // ===========================================================================
  onboarding: {
    themeLight: 'Clair',
    themeDark: 'Sombre',
    languageAria: 'Langue de l’interface',
    title: 'Choisissez votre localité',
    subtitle:
      'Indiquez votre localité pour consulter les prévisions météo. Vous pourrez la modifier plus tard.',
    placeholder: 'Ex. : Paris, Londres, Tokyo…',
    locateButton: 'Déterminer ma position',
    locatingButton: 'Localisation en cours…',
    geoError: 'Impossible d’obtenir vos coordonnées — choisissez une localité via la recherche',
    popularLabel: 'Villes populaires',
  },

  // ===========================================================================
  // Paramètres
  // ===========================================================================
  settings: {
    title: 'Paramètres',
    reset: 'Réinitialiser',
    appearanceTitle: 'Apparence et données',
    languageLabel: 'Langue',
    themeSystem: 'Système',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    refreshLabel: 'Actualisation des prévisions',
    refreshButton: 'Actualiser',
    refreshingButton: 'Actualisation…',
    updatedAt: 'Dernière mise à jour : {time}',
    updatedLoaded: 'Données chargées',
    updatedNever: 'Pas encore actualisé',
    cachedCopyAt: 'Copie enregistrée de {time}',
    cachedCopy: 'Copie enregistrée affichée',
    refreshErrorWithCache:
      'Impossible d’actualiser les prévisions. {error} Les données chargées précédemment sont affichées.',
    refreshErrorNoCache: 'Impossible de charger les prévisions. {error}',
    offlineCachedBanner: 'Impossible de joindre le service météo. Affichage des données enregistrées{atTime}.',
    offlineCachedAt: ' de {time}',

    unitsTitle: 'Unités de mesure',
    unitTemp: 'Température',
    unitWind: 'Vitesse du vent',
    unitPressure: 'Pression',

    groupTabsTitle: 'Sections de navigation',
    groupTabsSub: 'Masquez les onglets dont vous n’avez pas besoin',
    groupMapLayersTitle: 'Couches de la carte',
    groupMapLayersSub: 'Choisissez les couches météo affichées dans la section « Carte »',
    groupMapControlsTitle: 'Options de la carte',
    groupMapControlsSub: 'Adaptez la carte à vos préférences',
    groupHomeTitle: 'Écran d’accueil',
    groupHomeSub: 'Composez votre propre écran d’accueil',
    groupMetricsTitle: 'Indicateurs',
    groupMetricsSub: 'S’applique partout : tableaux, cartes et infobulles',
    groupExtraTitle: 'Autres options',

    miniMapPlacementLabel: 'Emplacement de la mini-carte',
    miniMapBelowHourly: 'Sous « Heure par heure »',
    miniMapBelowHero: 'Sous le résumé',
    miniMapAuto: 'Auto',
    miniMapAutoDesc:
      'Si des précipitations sont attendues dans les 2 prochaines heures, la carte apparaît juste sous la météo actuelle. Sinon, sous les prévisions horaires.',

    resetModalTitle: 'Réinitialiser les paramètres ?',
    resetModalText:
      'L’apparence, les unités et les widgets retrouveront leurs valeurs par défaut. Vos villes favorites seront conservées.',

    toggles: {
      tabMap: {
        label: 'Onglet « Carte »',
        desc: 'Carte météo interactive Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Onglet « 30 jours »',
        desc: 'Calendrier avec sélection d’un jour précis',
      },
      tabUv: {
        label: 'Onglet « Indice UV »',
        desc: 'Conseils, barres horaires et échelle UV',
      },
      mapLayerPrecipitation: {
        label: 'Précipitations',
        desc: 'Intensité de la pluie et de la neige (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Température',
        desc: 'Température de l’air à 2 m d’altitude',
      },
      mapLayerWind: {
        label: 'Vent',
        desc: 'Vitesse du vent et animation de particules',
      },
      mapLayerPressure: {
        label: 'Pression',
        desc: 'Pression atmosphérique et isobares',
      },
      mapLayerSnowDepth: {
        label: 'Hauteur de neige',
        desc: 'Épaisseur du manteau neigeux (cm)',
      },
      mapLayerAirQuality: {
        label: 'Air (PM2.5)',
        desc: 'Pollution de l’air aux particules fines',
      },
      mapZoomButtons: {
        label: 'Boutons de zoom sur la carte',
        desc: 'Boutons + et − sur la carte ; le zoom par geste ou molette reste actif',
      },
      mapLeftHand: {
        label: 'Mode gaucher',
        desc: 'Inverse l’emplacement des boutons dans la section « Carte »',
      },
      homeHourly: {
        label: 'Heure par heure',
        desc: 'Prévisions pour les 24 prochaines heures',
      },
      homeMiniMap: {
        label: 'Carte des précipitations',
        desc: 'Couche de précipitations en direct sur la ville actuelle',
      },
      homeWellness: {
        label: 'Météo et bien-être',
        desc: 'Cartes regroupant les principaux indicateurs',
      },
      homeTenDayChart: {
        label: 'Graphique sur 10 jours',
        desc: 'Prévisions sur 10 jours avec évolution des températures',
      },
      homeDayCards: {
        label: 'Prévisions détaillées par jour',
        desc: 'Liste de cartes avec les données détaillées de chaque jour',
      },
      showDescription: {
        label: 'Description météo',
        desc: 'Par exemple : « Couvert », « Neige faible »',
      },
      showFeelsLike: {
        label: 'Température ressentie',
        desc: 'Température perçue par le corps',
      },
      showWind: {
        label: 'Vent et direction',
        desc: 'Affiche la vitesse et la direction du vent',
      },
      showWindGusts: {
        label: 'Rafales de vent',
        desc: 'Affichées lorsqu’elles dépassent nettement le vent moyen',
      },
      showHumidity: {
        label: 'Humidité',
        desc: 'Humidité relative de l’air',
      },
      showPressure: {
        label: 'Pression',
        desc: 'Dans l’unité choisie (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Précipitations (mm / %)',
        desc: 'Quantité et probabilité de précipitations',
      },
      showDaylight: {
        label: 'Durée du jour',
        desc: 'Heures de lever, coucher et durée d’ensoleillement',
      },
      showUvIndex: {
        label: 'Indice UV',
        desc: 'Niveau de rayonnement ultraviolet',
      },
      showAirQuality: {
        label: 'Qualité de l’air (AQI)',
        desc: 'Indice de pollution aux particules fines',
      },
      showWaterTemp: {
        label: 'Température de l’eau',
        desc: 'Masquée pour les villes éloignées de la mer',
      },
      showMoonPhase: {
        label: 'Phase lunaire',
        desc: 'Aspect de la lune pour un jour donné',
      },
      hideUvOnHomeWhenLow: {
        label: 'Masquer UV ≤ 2',
        desc: 'La carte s’affiche automatiquement lorsque l’UV est plus élevé',
      },
      enableGeolocation: {
        label: 'Afficher « Me localiser »',
        desc: 'Les coordonnées sont demandées uniquement lors du clic',
      },
      weatherAnimations: {
        label: 'Animations météo',
        desc: 'Reflets et mouvement des précipitations en arrière-plan de la carte principale',
      },
    },
  },

  // ===========================================================================
  // Notifications, bannières et écrans de chargement
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Impossible d’enregistrer les paramètres — le stockage local est plein.',
    storageFavoritesFull:
      'Impossible d’enregistrer les villes favorites — le stockage local est plein.',
    storageActiveCityFull:
      'Impossible d’enregistrer la ville sélectionnée — le stockage local est plein.',
    geoUnavailable: 'Géolocalisation indisponible',
    geoPermissionDenied: 'Accès à la position refusé',
    geoTimeout: 'Impossible de déterminer la position à temps',
    geoFailed: 'Impossible de déterminer votre position',
    forecastLoadErrorTitle: 'Impossible de charger les prévisions : {city}',
    forecastLoading: 'Chargement des prévisions : {city}…',
  },

  // ===========================================================================
  // Erreurs réseau et de service
  // ===========================================================================
  errors: {
    rateLimited: 'Trop de requêtes. Veuillez réessayer dans une minute.',
    server5xxSearch: 'Service de recherche temporairement indisponible (erreur {code}).',
    server5xxArchive: 'Service d’archives temporairement indisponible (erreur {code}).',
    server5xxForecast: 'Service météo temporairement indisponible (erreur {code}).',
    httpGeneric: 'Le service a renvoyé une erreur ({code}).',
    offline: 'Aucune connexion Internet.',
    networkSearch: 'Impossible de joindre le service de recherche. Vérifiez votre connexion Internet.',
    networkArchive: 'Impossible de joindre le service d’archives.',
    networkMap: 'Impossible de joindre le service de cartes.',
    networkForecast: 'Impossible de joindre le service météo. Vérifiez votre connexion Internet.',
    timeout: 'Le service met trop de temps à répondre. Veuillez réessayer.',
    parseError: 'Données reçues incorrectes.',
    genericSearch: 'La recherche a échoué. Veuillez réessayer.',
    genericArchive: 'Impossible de charger les données d’archives.',
    genericMap: 'Impossible de charger les données de la carte.',
    genericForecast: 'Impossible de charger les prévisions. Veuillez réessayer.',
  },
};
