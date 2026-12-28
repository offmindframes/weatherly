/**
 * Deutsches Wörterbuch für die Weatherly-Oberfläche.
 *
 * Alle angezeigten Texte der Anwendung sind in dieser Datei gesammelt.
 * Platzhalter in geschweiften Klammern wie {city}, {temp}, {time} dürfen nicht verändert werden.
 */
import type { TranslationDict } from './types';

export const de: TranslationDict = {
  locale: 'de-DE',
  decimalSep: ',',

  // ===========================================================================
  // Allgemeine Schaltflächen und kurze Beschriftungen
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Schließen',
    cancel: 'Abbrechen',
    retry: 'Wiederholen',
    hide: 'Ausblenden',
    add: 'Hinzufügen',
    moreDetails: 'Details',
    myLocation: 'Mein Standort',
    noData: 'Keine Daten',
    now: 'Jetzt',
    today: 'Heute',
    tomorrow: 'Morgen',
    yesterday: 'Gestern',
    day: 'Tag',
    night: 'Nacht',
    pastDay: 'Vergangener Tag',
    pastDayBadge: 'vergangener Tag',
    factBadge: 'Messwert',
    factBadgeLower: 'Messwert',
    avgShort: 'Ø',
    avgForYears: 'Ø {years} Jahre',
    avgForYearsLower: 'Ø {years} Jahre',
  },

  // ===========================================================================
  // Navigation und obere Leiste
  // ===========================================================================
  nav: {
    navigationAria: 'Navigation',
    sectionsAria: 'Bereiche',
    mobileNavigationAria: 'Mobile Navigation',
    brandToHomeAria: 'Weatherly — zur Startseite',
    toHomeAria: 'Zur Startseite',
    home: 'Start',
    map: 'Karte',
    thirtyDay: '30 Tage',
    uv: 'UV-Index',
    settings: 'Einstellungen',
    favorites: 'Favoriten',
    searchCityAria: 'Ort suchen · {city}',
    locateMe: 'Standort',
    locating: 'Suche…',
    locatingShort: 'Orte…',
    refreshForecastAria: 'Vorhersage aktualisieren',
    lightThemeTitle: 'Helles Design',
    darkThemeTitle: 'Dunkles Design',
    enableLightThemeAria: 'Helles Design aktivieren',
    enableDarkThemeAria: 'Dunkles Design aktivieren',
    toggleThemeTitle: 'Design wechseln',
    removeFavoriteAria: 'Aus Favoriten entfernen · {city}',
    addFavoriteAria: 'Zu Favoriten hinzufügen · {city}',
  },

  // ===========================================================================
  // Maßeinheiten und Himmelsrichtungen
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
    compass: ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'] as const,
  },

  // ===========================================================================
  // Daten, Wochentage, Tageslichtdauer
  // ===========================================================================
  dates: {
    // 0 = Sonntag .. 6 = Samstag (Reihenfolge von Date.getDay())
    weekdaysShort: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] as const,
    weekdaysFull: [
      'Sonntag',
      'Montag',
      'Dienstag',
      'Mittwoch',
      'Donnerstag',
      'Freitag',
      'Samstag',
    ] as const,
    // Spaltenüberschriften im Kalender (Mo–So)
    weekdaysCalendar: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as const,
    monthsGenitive: [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember',
    ] as const,
    monthsShort: [
      'Jan',
      'Feb',
      'Mär',
      'Apr',
      'Mai',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Okt',
      'Nov',
      'Dez',
    ] as const,
    dayMonthShort: '{day}. {month}',
    dayMonthFull: '{day}. {month}',
    dayWithWeekday: '{wd}, {dayMonth}',
    relativeDay: '{wd}, {day}.',
    durationHoursMin: '{h} Std. {m} Min.',
    polarNight: 'Polarnacht',
    polarDay: 'Polartag',
    sunNeverRises: 'Sonne geht nicht auf',
    sunNeverSets: 'Sonne geht nicht unter',
    daysPlural: {
      one: '{n} Tag',
      few: '{n} Tage',
      many: '{n} Tage',
    },
  },

  // ===========================================================================
  // Tageszeiten
  // ===========================================================================
  dayParts: {
    morning: 'Morgens',
    day: 'Tagsüber',
    evening: 'Abends',
    night: 'Nachts',
  },

  // ===========================================================================
  // Wetterbeschreibungen (WMO-Codes)
  // ===========================================================================
  wmo: {
    0: { label: 'Klar', shortLabel: 'Klar' },
    1: { label: 'Überwiegend klar', shortLabel: 'Meist klar' },
    2: { label: 'Wechselnd bewölkt', shortLabel: 'Bewölkt' },
    3: { label: 'Bedeckt', shortLabel: 'Bedeckt' },
    45: { label: 'Nebel', shortLabel: 'Nebel' },
    48: { label: 'Reifnebel', shortLabel: 'Nebel' },
    51: { label: 'Leichter Nieselregen', shortLabel: 'Niesel' },
    53: { label: 'Nieselregen', shortLabel: 'Niesel' },
    55: { label: 'Starker Nieselregen', shortLabel: 'Niesel' },
    56: { label: 'Gefrierender Nieselregen', shortLabel: 'Glatteis' },
    57: { label: 'Starker gefr. Nieselregen', shortLabel: 'Glatteis' },
    61: { label: 'Leichter Regen', shortLabel: 'Regen' },
    63: { label: 'Regen', shortLabel: 'Regen' },
    65: { label: 'Starker Regen', shortLabel: 'Starkregen' },
    66: { label: 'Gefrierender Regen', shortLabel: 'Eisregen' },
    67: { label: 'Starker Eisregen', shortLabel: 'Eisregen' },
    71: { label: 'Leichter Schneefall', shortLabel: 'Schnee' },
    73: { label: 'Schneefall', shortLabel: 'Schnee' },
    75: { label: 'Starker Schneefall', shortLabel: 'Starkschnee' },
    77: { label: 'Schneegriesel', shortLabel: 'Schnee' },
    80: { label: 'Leichte Regenschauer', shortLabel: 'Schauer' },
    81: { label: 'Regenschauer', shortLabel: 'Schauer' },
    82: { label: 'Starke Regenschauer', shortLabel: 'Starkregen' },
    85: { label: 'Schneeschauer', shortLabel: 'Schnee' },
    86: { label: 'Starke Schneeschauer', shortLabel: 'Starkschnee' },
    95: { label: 'Gewitter', shortLabel: 'Gewitter' },
    96: { label: 'Gewitter mit Hagel', shortLabel: 'Hagel' },
    99: { label: 'Schweres Gewitter mit Hagel', shortLabel: 'Hagel' },
    fallback: { label: 'Wechselnd bewölkt', shortLabel: 'Bewölkt' },
    noData: { label: 'Keine Daten', shortLabel: '—' },
  },

  // ===========================================================================
  // Luftqualität (AQI und PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Ausgezeichnet',
    good: 'Gut',
    moderate: 'Mäßig',
    poor: 'Schlecht',
    veryPoor: 'Sehr schlecht',
    hazardous: 'Gefährlich',
  },

  pm25Quality: {
    excellent: 'Ausgezeichnet',
    good: 'Gut',
    moderate: 'Mäßig',
    poor: 'Schlecht',
    veryPoor: 'Sehr schlecht',
    hazardous: 'Gefährlich',
  },

  // ===========================================================================
  // Mondphasen
  // ===========================================================================
  moon: {
    newMoon: 'Neumond',
    waxingCrescent: 'Zunehmende Sichel',
    firstQuarter: 'Erstes Viertel',
    waxingGibbous: 'Zunehmender Mond',
    fullMoon: 'Vollmond',
    waningGibbous: 'Abnehmender Mond',
    lastQuarter: 'Letztes Viertel',
    waningCrescent: 'Abnehmende Sichel',
  },

  // ===========================================================================
  // Startseite
  // ===========================================================================
  home: {
    feelsLike: 'Gefühlt {temp}',
    hourlyTitle: 'Stündlich',
    hourlyAria: 'Stündliche Vorhersage',
    hourlyEarlier: 'Früher',
    hourlyLater: 'Später',
    wellnessTitle: 'Wetter & Wohlbefinden',
    uvLowLink: 'UV ist derzeit niedrig ({uv}) →',
    tenDayTitle: '10-Tage-Trend',

    // Karten «Wetter & Wohlbefinden»
    windTitle: 'Wind',
    windDirEmpty: 'Richtung —',
    windGustsUpTo: ' · bis {gust}',
    humidityTitle: 'Luftfeuchtigkeit',
    cloudCover: 'Bewölkung {value}',
    cloudCoverEmpty: 'Bewölkung —',
    pressureTitle: 'Luftdruck',
    pressureLow: 'Niedrig',
    pressureHigh: 'Erhöht',
    pressureNormal: 'Normal',
    daylightTitle: 'Tageslicht',
    uvTitle: 'UV-Index',
    uvMaxShort: '· max. {value}',
    airTitle: 'Luft',
    waterTitle: 'Wasser',
    waterSubtitle: 'Oberflächentemp.',
    moonTitle: 'Mondphase',

    // Mini-Karte auf der Startseite
    miniMapTitle: 'Niederschlagskarte',
    miniMapLayerUnavailable: ' · Ebene nicht verfügbar',
    miniMapOpen: 'Öffnen',
    miniMapAria: 'Niederschlags-Minikarte · {city}. Zur vollständigen Karte',
    miniMapFallback: 'Minikarte vorübergehend nicht verfügbar — nutzen Sie den Bereich „Karte“',

    // Kurze Hinweise unter der Temperatur (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'Gewitter', verbStop: 'endet', verbStart: 'erwartet' },
        heavySnow: { subject: 'starker Schneefall', verbStop: 'endet', verbStart: 'erwartet' },
        snow: { subject: 'Schneefall', verbStop: 'endet', verbStart: 'erwartet' },
        freezingRain: { subject: 'Eisregen', verbStop: 'endet', verbStart: 'erwartet' },
        drizzle: { subject: 'Nieselregen', verbStop: 'endet', verbStart: 'erwartet' },
        heavyRain: { subject: 'Starkregen', verbStop: 'endet', verbStart: 'erwartet' },
        rain: { subject: 'Regen', verbStop: 'endet', verbStart: 'erwartet' },
        generic: { subject: 'Niederschlag', verbStop: 'endet', verbStart: 'erwartet' },
      },
      soonMinutes: 'in ~{mins} Min.',
      soonOneHour: 'in etwa einer Stunde',
      soonTwoHours: 'in etwa 2 Stunden',
      soonHoursMin: 'in ~{h} Std. {rem} Min.',
      stopSoon: '{subject} {verbStop} {when}',
      stopAt: '{subject} {verbStop} bis {time}',
      continuesHours: '{subject} hält in den nächsten Stunden an',
      startSoon: '{subject} {when} {verbStart}',
      startAfter: '{subject} ab {time} {verbStart}',
      fogClearsAt: 'Bis {time} löst sich der Nebel auf',
      fogContinues: 'Nebel hält in den nächsten Stunden an',
      nightCooling: 'Bis zum Morgen Abkühlung auf {temp}',
      dryUntilSunset: 'Bis Sonnenuntergang kein Niederschlag',
      dryNextHours: 'In den nächsten Stunden kein Niederschlag',
      currentPrecipPerHour: 'Niederschlag: {amount}/h',
      currentPrecipMins: 'Niederschlag in {mins} Min.: {amount}',
      currentPrecipHours: 'Niederschlag in {hours} Std.: {amount}',
      currentPrecip: 'Niederschlag: {amount}',
    },
  },

  // ===========================================================================
  // Tageskarte (Desktop, mobile Ansicht, Sonnenbogen, Popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Zeit',
    colWeather: 'Wetter',
    colFeelsLike: 'Gefühlt',
    colWind: 'Wind, {unit}',
    colHumidity: 'Feuchte',
    colPressure: 'Druck, {unit}',
    colPrecip: 'Nieders.',
    gustsTitle: 'Böen bis {value} {unit}',
    sideUv: 'UV-Index',
    sideUvMax: 'UV-Index (max.)',
    sideAqi: 'Luft (AQI)',
    sideWaterTemp: 'Wassertemperatur',
    sideMoon: 'Mond',
    sideMoonPhase: 'Mondphase',
    waterShort: 'Wasser {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Tageslicht',
    sunrise: 'Sonnenaufgang',
    sunset: 'Sonnenuntergang',

    // Mobile Tagesdetailansicht
    mobileDateRailAria: 'Datum der Vorhersage wählen',
    mobileTempTitle: 'Temperatur, {unit}',
    mobileFeelsNote: 'Darunter — gefühlte Temperatur',
    mobilePrecipTitle: 'Niederschlagswahrscheinlichkeit',
    mobileWindTitle: 'Wind, {unit}',
    mobileGustsNote: '↑ Windböen',
    mobilePressureTitle: 'Luftdruck, {unit}',
    mobileHumidityTitle: 'Luftfeuchtigkeit',
    mobileUvTitle: 'UV-Index',
  },

  // ===========================================================================
  // Bereich «30 Tage»
  // ===========================================================================
  thirtyDay: {
    title: '30 Tage',
    legendForecastUntil: 'Vorhersage bis {date} ({days})',
    legendForecastGeneric: 'Open-Meteo-Vorhersage',
    legendClimate: '10-Jahres-Durchschnitt',
    archiveLoading: 'Lade 10-Jahres-Durchschnittswerte',
    archiveError: 'Archivdaten vorübergehend nicht verfügbar. {error}',
    climateDivider: 'Ab {date} — 10-Jahres-Durchschnitt',
    cellSourceClimate: '10-Jahres-Durchschnitt',
    cellSourceForecast: 'Vorhersage',
    cellSourcePast: 'vergangener Tag',
    cellAriaDay: '{todayPrefix}{date}, {source}, tagsüber {dayTemp}, nachts {nightTemp}',
    cellAriaEmpty: '{date}, keine Daten',
    sheetTitleForecast: 'Tagesvorhersage',
    sheetTitleClimate: 'Durchschnittswerte',
    sheetTitlePast: 'Vergangener Tag',
    sheetClimateNote:
      'Klimamittel aus dem ERA5-Archiv über {years} Jahre — Statistik vergangener Jahre, keine genaue Vorhersage.',
    sheetAction: 'Details',
  },

  // ===========================================================================
  // Bereich «UV-Index»
  // ===========================================================================
  uv: {
    title: 'UV-Index',
    daySelectorAria: 'Tag für den UV-Index wählen',
    noDataTitle: 'Keine UV-Index-Daten',
    noDataDesc: 'Die Tagesvorhersage des UV-Index ist für diesen Ort vorübergehend nicht verfügbar.',
    dayNoDataTitle: 'UV-Index · {day}',
    dayNoDataDesc: 'Für den gewählten Tag liegen keine UV-Index-Daten vor.',
    kickerCurrent: 'Heute · Jetzt ({time})',
    kickerDailyMax: '{day} · Tagesmaximum',
    dailyMaxWithPeak: 'Tagesmax. {uv} · gegen {time}',
    dailyMaxOnly: 'Tagesmax. {uv}',
    peakAround: 'Höchstwert gegen {time}',
    hourlyTitle: 'Stündlich',
    hourlyUnavailable: 'Stündliche UV-Index-Daten nicht verfügbar',
    hourlyPeakWithTier: 'Höchstwert gegen {peakTime} · „{level}“ ab {tierTime}',
    hourlyLowAllDay: 'Den ganzen Tag niedrig (0)',
    hourlyNoData: 'Keine stündlichen Daten für den gewählten Tag.',
    legendNow: 'Jetzt',
    legendPeak: 'Maximum',
    barStatusNow: 'jetzt',
    barStatusPeak: 'Tagesmaximum',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'keine Daten',
    scaleTitle: 'UV-Index-Skala',
    modalLevelsAria: 'UV-Index-Stufen',

    levels: {
      low: {
        label: 'Niedrig',
        shortLabel: 'Niedrig',
        advice: 'Kein Schutz erforderlich — Sie können sich bedenkenlos im Freien aufhalten.',
        protections: {
          glasses: 'Sonnenbrille bei greller Sonne',
        },
      },
      moderate: {
        label: 'Mäßig',
        shortLabel: 'Mäßig',
        advice: 'Mittags möglichst im Schatten bleiben und Sonnenschutz LSF 30+ verwenden.',
        protections: {
          spf: 'LSF 30+',
          glasses: 'Sonnenbrille',
          hat: 'Kopfbedeckung',
        },
      },
      high: {
        label: 'Hoch',
        shortLabel: 'Hoch',
        advice:
          'LSF 50+, Sonnenbrille und Kopfbedeckung sind wichtig. Vermeiden Sie direkte Sonne von 11:00 bis 16:00 Uhr.',
        protections: {
          spf: 'LSF 50+',
          hat: 'Kopfbedeckung',
          glasses: 'Sonnenbrille',
          shade: 'Mittagsschatten',
        },
      },
      'very-high': {
        label: 'Sehr hoch',
        shortLabel: 'S. hoch',
        advice: 'Hohes Sonnenbrandrisiko in 15–25 Minuten. Maximaler Schutz und Schatten sind nötig.',
        protections: {
          spf: 'LSF 50+',
          hat: 'Kopfbedeckung',
          glasses: 'Sonnenbrille',
          clothes: 'Bedeckende Kleidung',
          shade: 'Drinnen / Schatten',
        },
      },
      extreme: {
        label: 'Extrem',
        shortLabel: 'Extrem',
        advice: 'Aufenthalt in direkter Sonne ist gefährlich — bleiben Sie mittags am besten drinnen.',
        protections: {
          shade: 'Bleiben Sie drinnen',
          spf: 'LSF 50+',
          clothes: 'Bedeckende Kleidung',
          hat: 'Kopfbedeckung',
          glasses: 'Sonnenbrille',
        },
      },
    },
  },

  // ===========================================================================
  // Wetterkarte
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Niederschlag',
      temperature: 'Temperatur',
      wind: 'Wind',
      pressure: 'Luftdruck',
      snow_depth: 'Schneehöhe',
      air_quality: 'Luft (PM2.5)',
    },
    layersAria: 'Kartenebenen',
    controlsAria: 'Kartensteuerung',
    zoomIn: 'Vergrößern',
    zoomOut: 'Verkleinern',
    recenterCity: 'Zum aktuellen Standort',
    pause: 'Pause',
    play: 'Abspielen',
    prevStep: 'Vorheriger Schritt',
    nextStep: 'Nächster Schritt',
    timelineAria: 'Zeitachse der Karte',
    closeProbeAria: 'Hinweis schließen',
    mobileScaleAria: 'Skala: {layer}, {unit}',
    allLayersDisabled: 'Alle Kartenebenen sind deaktiviert — aktivieren Sie gewünschte Ebenen in den Einstellungen',
    layerUnsupported: 'Die ausgewählte Ebene wird von diesem Modell nicht unterstützt',
    loadingLayer: 'Ebene wird geladen…',
    loadingLayerShown: ' (angezeigt: {layer}, {time})',
    loadingLayers: 'Ebenen werden geladen…',
    modelPrefix: 'Modell: ',
    unavailableTitle: 'Karte nicht verfügbar',
    unavailableFallbackNote: 'Die übrigen Bereiche der App funktionieren weiterhin.',
    webglError: 'Karte nicht verfügbar (WebGL2): {message}',
    webglGenericError: 'WebGL2-Karte konnte nicht initialisiert werden',
    basemapError: 'Basiskarte konnte nicht geladen werden',
    layerAttachError: 'Kartenebene konnte nicht eingebunden werden',
    layerLoadError: 'Fehler beim Laden der Wetterebene',
    layerUpdateError: 'Fehler beim Aktualisieren der Wetterebene',
    manifestError: 'Das Wetterkarten-Manifest von Open-Meteo konnte nicht geladen werden',
    invalidManifestError: 'Ungültiges Manifest {modelId}',
  },

  // ===========================================================================
  // Ortssuche und Favoriten (Modal)
  // ===========================================================================
  search: {
    modalTitle: 'Orte',
    inputPlaceholder: 'Ort suchen',
    inputAria: 'Ort suchen',
    clearAria: 'Suche leeren',
    searching: 'Orte werden gesucht…',
    searchingShort: 'Suche…',
    empty: 'Nichts gefunden',
    emptyFavorites: 'Noch keine Favoriten gespeichert',
    favoritesLabel: 'Favoriten',
    resultsAria: 'Suchergebnisse',
    removeCityFavoriteAria: '{city} aus Favoriten entfernen',
    addCityFavoriteAria: '{city} zu Favoriten hinzufügen',
    removeFavoriteTitle: 'Aus Favoriten entfernen',
    addFavoriteTitle: 'Zu Favoriten hinzufügen',
  },

  // ===========================================================================
  // Erster Start (Ortsauswahl)
  // ===========================================================================
  onboarding: {
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    languageAria: 'Sprache der Oberfläche',
    title: 'Wählen Sie Ihren Ort',
    subtitle:
      'Geben Sie einen Ort für die Wettervorhersage an. Sie können ihn später jederzeit ändern.',
    placeholder: 'z. B. Berlin, London, Tokio…',
    locateButton: 'Meinen Standort bestimmen',
    locatingButton: 'Standort wird bestimmt…',
    geoError: 'Koordinaten konnten nicht ermittelt werden — wählen Sie einen Ort über die Suche',
    popularLabel: 'Beliebte Städte',
  },

  // ===========================================================================
  // Einstellungen
  // ===========================================================================
  settings: {
    title: 'Einstellungen',
    reset: 'Zurücksetzen',
    appearanceTitle: 'Darstellung & Daten',
    languageLabel: 'Sprache',
    themeSystem: 'System',
    themeLight: 'Hell',
    themeDark: 'Dunkel',
    refreshLabel: 'Vorhersage aktualisieren',
    refreshButton: 'Aktualisieren',
    refreshingButton: 'Wird aktualisiert…',
    updatedAt: 'Zuletzt aktualisiert: {time}',
    updatedLoaded: 'Daten geladen',
    updatedNever: 'Noch nicht aktualisiert',
    cachedCopyAt: 'Gespeicherte Kopie von {time}',
    cachedCopy: 'Gespeicherte Kopie wird angezeigt',
    refreshErrorWithCache:
      'Vorhersage konnte nicht aktualisiert werden. {error} Zuvor geladene Daten werden angezeigt.',
    refreshErrorNoCache: 'Vorhersage konnte nicht geladen werden. {error}',
    offlineCachedBanner: 'Keine Verbindung zum Wetterdienst. Gespeicherte Daten{atTime} werden angezeigt.',
    offlineCachedAt: ' von {time}',

    unitsTitle: 'Maßeinheiten',
    unitTemp: 'Temperatur',
    unitWind: 'Windgeschwindigkeit',
    unitPressure: 'Luftdruck',

    groupTabsTitle: 'Navigationsbereiche',
    groupTabsSub: 'Blenden Sie nicht benötigte Tabs im Menü aus',
    groupMapLayersTitle: 'Kartenebenen',
    groupMapLayersSub: 'Wählen Sie, welche Wetterebenen im Bereich „Karte“ angezeigt werden',
    groupMapControlsTitle: 'Kartenoptionen',
    groupMapControlsSub: 'Passen Sie die Karte an Ihre Vorlieben an',
    groupHomeTitle: 'Startseite',
    groupHomeSub: 'Stellen Sie Ihre Startseite individuell zusammen',
    groupMetricsTitle: 'Messwerte',
    groupMetricsSub: 'Gilt überall: in Tabellen, Karten und Hinweisen',
    groupExtraTitle: 'Weitere Optionen',

    miniMapPlacementLabel: 'Position der Minikarte',
    miniMapBelowHourly: 'Unter „Stündlich“',
    miniMapBelowHero: 'Unter der Übersicht',
    miniMapAuto: 'Automatisch',
    miniMapAutoDesc:
      'Wird in den nächsten 2 Stunden Niederschlag erwartet, erscheint die Karte direkt unter dem aktuellen Wetter. Sonst unter der stündlichen Vorhersage.',

    resetModalTitle: 'Einstellungen zurücksetzen?',
    resetModalText:
      'Darstellung, Maßeinheiten und Widgets werden auf die Standardwerte zurückgesetzt. Ihre Favoriten bleiben erhalten.',

    toggles: {
      tabMap: {
        label: 'Tab „Karte“',
        desc: 'Interaktive Wetterkarte von Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Tab „30 Tage“',
        desc: 'Kalender mit Auswahl einzelner Tage',
      },
      tabUv: {
        label: 'Tab „UV-Index“',
        desc: 'Hinweise, stündliche Balken und Skala',
      },
      mapLayerPrecipitation: {
        label: 'Niederschlag',
        desc: 'Regen- und Schneeintensität (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperatur',
        desc: 'Lufttemperatur in 2 m Höhe',
      },
      mapLayerWind: {
        label: 'Wind',
        desc: 'Windgeschwindigkeit und Partikelanimation',
      },
      mapLayerPressure: {
        label: 'Luftdruck',
        desc: 'Atmosphärischer Luftdruck und Isobaren',
      },
      mapLayerSnowDepth: {
        label: 'Schneehöhe',
        desc: 'Tiefe der Schneedecke (cm)',
      },
      mapLayerAirQuality: {
        label: 'Luft (PM2.5)',
        desc: 'Feinstaubbelastung der Luft',
      },
      mapZoomButtons: {
        label: 'Zoom-Tasten auf der Karte',
        desc: '+ und − auf der Karte; Zoomen per Geste und Mausrad funktioniert unabhängig davon',
      },
      mapLeftHand: {
        label: 'Linkshändermodus',
        desc: 'Spiegelt die Anordnung der Tasten im Bereich „Karte“',
      },
      homeHourly: {
        label: 'Stündlich',
        desc: 'Vorhersage für die nächsten 24 Stunden',
      },
      homeMiniMap: {
        label: 'Niederschlagskarte',
        desc: 'Aktuelle Niederschlagsebene über Ihrem Ort',
      },
      homeWellness: {
        label: 'Wetter & Wohlbefinden',
        desc: 'Karten mit wichtigen Wetterwerten',
      },
      homeTenDayChart: {
        label: '10-Tage-Diagramm',
        desc: '10-Tage-Vorhersage mit Temperaturverlauf',
      },
      homeDayCards: {
        label: 'Ausführliche Tagesvorhersage',
        desc: 'Kartenliste mit detaillierten Daten für jeden Tag',
      },
      showDescription: {
        label: 'Wetterbeschreibung',
        desc: 'Zum Beispiel: „Bedeckt“, „Leichter Schneefall“',
      },
      showFeelsLike: {
        label: 'Gefühlte Temperatur',
        desc: 'Subjektiv empfundene Temperatur',
      },
      showWind: {
        label: 'Wind und Richtung',
        desc: 'Zeigt Windgeschwindigkeit und Windrichtung',
      },
      showWindGusts: {
        label: 'Windböen',
        desc: 'Wird angezeigt, wenn Böen deutlich über dem Mittelwert liegen',
      },
      showHumidity: {
        label: 'Luftfeuchtigkeit',
        desc: 'Relative Luftfeuchtigkeit',
      },
      showPressure: {
        label: 'Luftdruck',
        desc: 'In gewählten Einheiten (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Niederschlag (mm / %)',
        desc: 'Menge und Wahrscheinlichkeit von Niederschlag',
      },
      showDaylight: {
        label: 'Tageslicht',
        desc: 'Sonnenaufgang, Sonnenuntergang und Tageslänge',
      },
      showUvIndex: {
        label: 'UV-Index',
        desc: 'Stärke der UV-Strahlung',
      },
      showAirQuality: {
        label: 'Luftqualität (AQI)',
        desc: 'Index der Feinstaubbelastung',
      },
      showWaterTemp: {
        label: 'Wassertemperatur',
        desc: 'Wird für Orte im Binnenland ausgeblendet',
      },
      showMoonPhase: {
        label: 'Mondphase',
        desc: 'Mondgestalt am jeweiligen Tag',
      },
      hideUvOnHomeWhenLow: {
        label: 'UV ≤ 2 ausblenden',
        desc: 'Die Karte erscheint automatisch bei höherem UV-Wert',
      },
      enableGeolocation: {
        label: '„Standort“ anzeigen',
        desc: 'Koordinaten werden erst beim Klick auf die Taste abgefragt',
      },
      weatherAnimations: {
        label: 'Wetteranimationen',
        desc: 'Dezente Licht- und Niederschlagseffekte in der Hauptkarte',
      },
    },
  },

  // ===========================================================================
  // Hinweise, Banner und Ladeansichten
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Einstellungen konnten nicht gespeichert werden — der lokale Speicher ist voll.',
    storageFavoritesFull:
      'Favoriten konnten nicht gespeichert werden — der lokale Speicher ist voll.',
    storageActiveCityFull:
      'Der ausgewählte Ort konnte nicht gespeichert werden — der lokale Speicher ist voll.',
    geoUnavailable: 'Standortbestimmung nicht verfügbar',
    geoPermissionDenied: 'Zugriff auf den Standort wurde verweigert',
    geoTimeout: 'Standort konnte nicht rechtzeitig ermittelt werden',
    geoFailed: 'Standort konnte nicht bestimmt werden',
    forecastLoadErrorTitle: 'Vorhersage konnte nicht geladen werden: {city}',
    forecastLoading: 'Vorhersage wird geladen: {city}…',
  },

  // ===========================================================================
  // Netzwerk- und Dienstfehler
  // ===========================================================================
  errors: {
    rateLimited: 'Zu viele Anfragen. Bitte versuchen Sie es in einer Minute erneut.',
    server5xxSearch: 'Suchdienst vorübergehend nicht verfügbar (Fehler {code}).',
    server5xxArchive: 'Archivdienst vorübergehend nicht verfügbar (Fehler {code}).',
    server5xxForecast: 'Wetterdienst vorübergehend nicht verfügbar (Fehler {code}).',
    httpGeneric: 'Der Dienst hat einen Fehler gemeldet ({code}).',
    offline: 'Keine Internetverbindung.',
    networkSearch: 'Keine Verbindung zum Suchdienst. Prüfen Sie Ihre Internetverbindung.',
    networkArchive: 'Keine Verbindung zum Archivdienst.',
    networkMap: 'Keine Verbindung zum Kartendienst.',
    networkForecast: 'Keine Verbindung zum Wetterdienst. Prüfen Sie Ihre Internetverbindung.',
    timeout: 'Der Dienst antwortet nicht rechtzeitig. Bitte versuchen Sie es erneut.',
    parseError: 'Ungültige Daten empfangen.',
    genericSearch: 'Suche fehlgeschlagen. Bitte versuchen Sie es erneut.',
    genericArchive: 'Archivdaten konnten nicht geladen werden.',
    genericMap: 'Kartendaten konnten nicht geladen werden.',
    genericForecast: 'Vorhersage konnte nicht geladen werden. Bitte versuchen Sie es erneut.',
  },
};
