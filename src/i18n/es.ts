/**
 * Diccionario en español de la interfaz de Weatherly.
 *
 * Todos los textos visibles de la aplicación se reúnen en este archivo.
 * Los marcadores entre llaves como {city}, {temp}, {time} no deben modificarse.
 */
import type { TranslationDict } from './types';

export const es: TranslationDict = {
  locale: 'es-ES',
  decimalSep: ',',

  // ===========================================================================
  // Botones comunes y etiquetas cortas
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Cerrar',
    cancel: 'Cancelar',
    retry: 'Reintentar',
    hide: 'Ocultar',
    add: 'Añadir',
    moreDetails: 'Detalles',
    myLocation: 'Mi ubicación',
    noData: 'Sin datos',
    now: 'Ahora',
    today: 'Hoy',
    tomorrow: 'Mañana',
    yesterday: 'Ayer',
    day: 'Día',
    night: 'Noche',
    pastDay: 'Día pasado',
    pastDayBadge: 'día pasado',
    factBadge: 'Observado',
    factBadgeLower: 'observado',
    avgShort: 'med.',
    avgForYears: 'Media {years} años',
    avgForYearsLower: 'media {years} años',
  },

  // ===========================================================================
  // Navegación y barra superior
  // ===========================================================================
  nav: {
    navigationAria: 'Navegación',
    sectionsAria: 'Secciones',
    mobileNavigationAria: 'Navegación móvil',
    brandToHomeAria: 'Weatherly — inicio',
    toHomeAria: 'Ir al inicio',
    home: 'Inicio',
    map: 'Mapa',
    thirtyDay: '30 días',
    uv: 'Índice UV',
    settings: 'Ajustes',
    favorites: 'Favoritos',
    searchCityAria: 'Buscar ciudad · {city}',
    locateMe: 'Ubicarme',
    locating: 'Buscando…',
    locatingShort: 'Ubicando…',
    refreshForecastAria: 'Actualizar pronóstico',
    lightThemeTitle: 'Tema claro',
    darkThemeTitle: 'Tema oscuro',
    enableLightThemeAria: 'Activar tema claro',
    enableDarkThemeAria: 'Activar tema oscuro',
    toggleThemeTitle: 'Cambiar tema',
    removeFavoriteAria: 'Quitar de favoritos · {city}',
    addFavoriteAria: 'Añadir a favoritos · {city}',
  },

  // ===========================================================================
  // Unidades y puntos cardinales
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
  // Fechas, días de la semana y duración de la luz solar
  // ===========================================================================
  dates: {
    // 0 = Domingo .. 6 = Sábado (orden de Date.getDay())
    weekdaysShort: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const,
    weekdaysFull: [
      'Domingo',
      'Lunes',
      'Martes',
      'Miércoles',
      'Jueves',
      'Viernes',
      'Sábado',
    ] as const,
    // Encabezados de columnas del calendario (Lun–Dom)
    weekdaysCalendar: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as const,
    monthsGenitive: [
      'enero',
      'febrero',
      'marzo',
      'abril',
      'mayo',
      'junio',
      'julio',
      'agosto',
      'septiembre',
      'octubre',
      'noviembre',
      'diciembre',
    ] as const,
    monthsShort: [
      'ene',
      'feb',
      'mar',
      'abr',
      'may',
      'jun',
      'jul',
      'ago',
      'sep',
      'oct',
      'nov',
      'dic',
    ] as const,
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} de {month}',
    dayWithWeekday: '{wd}, {dayMonth}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Noche polar',
    polarDay: 'Día polar',
    sunNeverRises: 'El sol no sale',
    sunNeverSets: 'El sol no se pone',
    daysPlural: {
      one: '{n} día',
      few: '{n} días',
      many: '{n} días',
    },
  },

  // ===========================================================================
  // Momentos del día
  // ===========================================================================
  dayParts: {
    morning: 'Mañana',
    day: 'Tarde',
    evening: 'Atardecer',
    night: 'Noche',
  },

  // ===========================================================================
  // Descripciones del tiempo (códigos WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Despejado', shortLabel: 'Despejado' },
    1: { label: 'Mayormente despejado', shortLabel: 'Poco nub.' },
    2: { label: 'Parcialmente nublado', shortLabel: 'Nublado' },
    3: { label: 'Cubierto', shortLabel: 'Cubierto' },
    45: { label: 'Niebla', shortLabel: 'Niebla' },
    48: { label: 'Niebla helada', shortLabel: 'Niebla' },
    51: { label: 'Llovizna ligera', shortLabel: 'Llovizna' },
    53: { label: 'Llovizna', shortLabel: 'Llovizna' },
    55: { label: 'Llovizna intensa', shortLabel: 'Llovizna' },
    56: { label: 'Llovizna helada', shortLabel: 'Hielo' },
    57: { label: 'Llovizna helada intensa', shortLabel: 'Hielo' },
    61: { label: 'Lluvia ligera', shortLabel: 'Lluvia' },
    63: { label: 'Lluvia', shortLabel: 'Lluvia' },
    65: { label: 'Lluvia intensa', shortLabel: 'Fuerte' },
    66: { label: 'Lluvia helada', shortLabel: 'Lluvia hel.' },
    67: { label: 'Lluvia helada intensa', shortLabel: 'Lluvia hel.' },
    71: { label: 'Nieve ligera', shortLabel: 'Nieve' },
    73: { label: 'Nieve', shortLabel: 'Nieve' },
    75: { label: 'Nieve intensa', shortLabel: 'Nevada' },
    77: { label: 'Granos de nieve', shortLabel: 'Nieve' },
    80: { label: 'Chubascos ligeros', shortLabel: 'Chubascos' },
    81: { label: 'Chubascos', shortLabel: 'Chubascos' },
    82: { label: 'Chubascos intensos', shortLabel: 'Fuerte' },
    85: { label: 'Chubascos de nieve', shortLabel: 'Nieve' },
    86: { label: 'Chubascos de nieve intensos', shortLabel: 'Nevada' },
    95: { label: 'Tormenta', shortLabel: 'Tormenta' },
    96: { label: 'Tormenta con granizo', shortLabel: 'Granizo' },
    99: { label: 'Tormenta fuerte con granizo', shortLabel: 'Granizo' },
    fallback: { label: 'Parcialmente nublado', shortLabel: 'Nublado' },
    noData: { label: 'Sin datos', shortLabel: '—' },
  },

  // ===========================================================================
  // Calidad del aire (AQI y PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Excelente',
    good: 'Buena',
    moderate: 'Moderada',
    poor: 'Mala',
    veryPoor: 'Muy mala',
    hazardous: 'Peligrosa',
  },

  pm25Quality: {
    excellent: 'Excelente',
    good: 'Buena',
    moderate: 'Moderada',
    poor: 'Mala',
    veryPoor: 'Muy mala',
    hazardous: 'Peligrosa',
  },

  // ===========================================================================
  // Fases lunares
  // ===========================================================================
  moon: {
    newMoon: 'Luna nueva',
    waxingCrescent: 'Creciente cóncava',
    firstQuarter: 'Cuarto creciente',
    waxingGibbous: 'Creciente gibosa',
    fullMoon: 'Luna llena',
    waningGibbous: 'Menguante gibosa',
    lastQuarter: 'Cuarto menguante',
    waningCrescent: 'Menguante cóncava',
  },

  // ===========================================================================
  // Pantalla principal
  // ===========================================================================
  home: {
    feelsLike: 'Sensación {temp}',
    hourlyTitle: 'Por horas',
    hourlyAria: 'Pronóstico por horas',
    hourlyEarlier: 'Antes',
    hourlyLater: 'Después',
    wellnessTitle: 'Tiempo y bienestar',
    uvLowLink: 'UV bajo ahora ({uv}) →',
    tenDayTitle: '10 días',

    // Tarjetas «Tiempo y bienestar»
    windTitle: 'Viento',
    windDirEmpty: 'Dirección —',
    windGustsUpTo: ' · hasta {gust}',
    humidityTitle: 'Humedad',
    cloudCover: 'Nubosidad {value}',
    cloudCoverEmpty: 'Nubosidad —',
    pressureTitle: 'Presión',
    pressureLow: 'Baja',
    pressureHigh: 'Alta',
    pressureNormal: 'Normal',
    daylightTitle: 'Luz solar',
    uvTitle: 'Índice UV',
    uvMaxShort: '· máx. {value}',
    airTitle: 'Aire',
    waterTitle: 'Agua',
    waterSubtitle: 'T° superficial',
    moonTitle: 'Fase lunar',

    // Minimapa en inicio
    miniMapTitle: 'Mapa de precipitaciones',
    miniMapLayerUnavailable: ' · capa no disponible',
    miniMapOpen: 'Abrir',
    miniMapAria: 'Minimapa de precipitaciones · {city}. Ir al mapa completo',
    miniMapFallback: 'El minimapa no está disponible temporalmente — use la sección «Mapa»',

    // Indicaciones breves bajo la temperatura (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'la tormenta', verbStop: 'amainará', verbStart: 'empezará' },
        heavySnow: { subject: 'la nieve intensa', verbStop: 'amainará', verbStart: 'empezará' },
        snow: { subject: 'la nieve', verbStop: 'cesará', verbStart: 'empezará' },
        freezingRain: { subject: 'la lluvia helada', verbStop: 'cesará', verbStart: 'empezará' },
        drizzle: { subject: 'la llovizna', verbStop: 'cesará', verbStart: 'empezará' },
        heavyRain: { subject: 'la lluvia intensa', verbStop: 'amainará', verbStart: 'empezará' },
        rain: { subject: 'la lluvia', verbStop: 'cesará', verbStart: 'empezará' },
        generic: { subject: 'la precipitación', verbStop: 'cesará', verbStart: 'empezará' },
      },
      soonMinutes: 'en ~{mins} min',
      soonOneHour: 'en aproximadamente una hora',
      soonTwoHours: 'en aproximadamente 2 horas',
      soonHoursMin: 'en ~{h} h {rem} min',
      stopSoon: '{subject} {verbStop} {when}',
      stopAt: '{subject} {verbStop} hacia las {time}',
      continuesHours: '{subject} continuará en las próximas horas',
      startSoon: '{subject} {verbStart} {when}',
      startAfter: '{subject} {verbStart} después de las {time}',
      fogClearsAt: 'La niebla se disipará hacia las {time}',
      fogContinues: 'La niebla continuará en las próximas horas',
      nightCooling: 'Bajará hasta {temp} por la mañana',
      dryUntilSunset: 'Sin precipitaciones hasta el atardecer',
      dryNextHours: 'Sin precipitaciones en las próximas horas',
      currentPrecipPerHour: 'Precipitación: {amount}/h',
      currentPrecipMins: 'Precipitación en {mins} min: {amount}',
      currentPrecipHours: 'Precipitación en {hours} h: {amount}',
      currentPrecip: 'Precipitación: {amount}',
    },
  },

  // ===========================================================================
  // Tarjeta del día (escritorio, vista móvil, arco solar, emergente)
  // ===========================================================================
  dayCard: {
    colTime: 'Hora',
    colWeather: 'Tiempo',
    colFeelsLike: 'Sens.',
    colWind: 'Viento, {unit}',
    colHumidity: 'Humed.',
    colPressure: 'Pres., {unit}',
    colPrecip: 'Precip.',
    gustsTitle: 'Rachas hasta {value} {unit}',
    sideUv: 'Índice UV',
    sideUvMax: 'Índice UV (máx.)',
    sideAqi: 'Aire (AQI)',
    sideWaterTemp: 'Temperatura del agua',
    sideMoon: 'Luna',
    sideMoonPhase: 'Fase lunar',
    waterShort: 'Agua {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Luz solar',
    sunrise: 'Amanecer',
    sunset: 'Atardecer',

    // Vista móvil detallada del día
    mobileDateRailAria: 'Elegir fecha del pronóstico',
    mobileTempTitle: 'Temperatura, {unit}',
    mobileFeelsNote: 'Abajo — sensación térmica',
    mobilePrecipTitle: 'Probabilidad de precipitación',
    mobileWindTitle: 'Viento, {unit}',
    mobileGustsNote: '↑ Rachas de viento',
    mobilePressureTitle: 'Presión, {unit}',
    mobileHumidityTitle: 'Humedad',
    mobileUvTitle: 'Índice UV',
  },

  // ===========================================================================
  // Sección «30 días»
  // ===========================================================================
  thirtyDay: {
    title: '30 días',
    legendForecastUntil: 'Pronóstico hasta el {date} ({days})',
    legendForecastGeneric: 'Pronóstico de Open-Meteo',
    legendClimate: 'Media de 10 años',
    archiveLoading: 'Cargando medias de 10 años',
    archiveError: 'Los datos de archivo no están disponibles temporalmente. {error}',
    climateDivider: 'Desde el {date} — media de 10 años',
    cellSourceClimate: 'media de 10 años',
    cellSourceForecast: 'pronóstico',
    cellSourcePast: 'día pasado',
    cellAriaDay: '{todayPrefix}{date}, {source}, día {dayTemp}, noche {nightTemp}',
    cellAriaEmpty: '{date}, sin datos',
    sheetTitleForecast: 'Pronóstico del día',
    sheetTitleClimate: 'Valores medios',
    sheetTitlePast: 'Día pasado',
    sheetClimateNote:
      'Media climática del archivo ERA5 de {years} años — estadística histórica, no un pronóstico exacto.',
    sheetAction: 'Detalles',
  },

  // ===========================================================================
  // Sección «Índice UV»
  // ===========================================================================
  uv: {
    title: 'Índice UV',
    daySelectorAria: 'Elegir día para el índice UV',
    noDataTitle: 'Sin datos de índice UV',
    noDataDesc: 'El pronóstico diario del índice UV no está disponible temporalmente para esta ciudad.',
    dayNoDataTitle: 'Índice UV · {day}',
    dayNoDataDesc: 'No hay datos de índice UV para el día seleccionado.',
    kickerCurrent: 'Hoy · Ahora ({time})',
    kickerDailyMax: '{day} · Máximo del día',
    dailyMaxWithPeak: 'Máx. del día {uv} · sobre las {time}',
    dailyMaxOnly: 'Máx. del día {uv}',
    peakAround: 'Pico sobre las {time}',
    hourlyTitle: 'Por horas',
    hourlyUnavailable: 'Datos horarios de índice UV no disponibles',
    hourlyPeakWithTier: 'Pico sobre las {peakTime} · «{level}» desde las {tierTime}',
    hourlyLowAllDay: 'Bajo todo el día (0)',
    hourlyNoData: 'No hay datos por horas para el día seleccionado.',
    legendNow: 'Ahora',
    legendPeak: 'Pico',
    barStatusNow: 'ahora',
    barStatusPeak: 'pico del día',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'sin datos',
    scaleTitle: 'Escala del índice UV',
    modalLevelsAria: 'Niveles del índice UV',

    levels: {
      low: {
        label: 'Bajo',
        shortLabel: 'Bajo',
        advice: 'No se necesita protección — puede estar al aire libre con tranquilidad.',
        protections: {
          glasses: 'Gafas con sol intenso',
        },
      },
      moderate: {
        label: 'Moderado',
        shortLabel: 'Moder.',
        advice: 'Al mediodía conviene buscar sombra y usar protector solar FPS 30+.',
        protections: {
          spf: 'FPS 30+',
          glasses: 'Gafas de sol',
          hat: 'Sombrero o gorra',
        },
      },
      high: {
        label: 'Alto',
        shortLabel: 'Alto',
        advice:
          'Imprescindibles FPS 50+, gafas y gorra. Evite el sol directo de 11:00 a 16:00.',
        protections: {
          spf: 'FPS 50+',
          hat: 'Sombrero o gorra',
          glasses: 'Gafas de sol',
          shade: 'Sombra al mediodía',
        },
      },
      'very-high': {
        label: 'Muy alto',
        shortLabel: 'M. alto',
        advice: 'Alto riesgo de quemaduras en 15–25 minutos. Se requiere máxima protección y sombra.',
        protections: {
          spf: 'FPS 50+',
          hat: 'Sombrero o gorra',
          glasses: 'Gafas de sol',
          clothes: 'Ropa protectora',
          shade: 'Interiores / sombra',
        },
      },
      extreme: {
        label: 'Extremo',
        shortLabel: 'Extremo',
        advice: 'Exponerse al sol directo es peligroso — durante el día es mejor permanecer en interiores.',
        protections: {
          shade: 'Permanezca en interiores',
          spf: 'FPS 50+',
          clothes: 'Ropa protectora',
          hat: 'Sombrero o gorra',
          glasses: 'Gafas de sol',
        },
      },
    },
  },

  // ===========================================================================
  // Mapa meteorológico
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Precipitación',
      temperature: 'Temperatura',
      wind: 'Viento',
      pressure: 'Presión',
      snow_depth: 'Espesor de nieve',
      air_quality: 'Aire (PM2.5)',
    },
    layersAria: 'Capas del mapa',
    controlsAria: 'Controles del mapa',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    recenterCity: 'Centrar en la ubicación actual',
    pause: 'Pausar',
    play: 'Reproducir',
    prevStep: 'Paso anterior',
    nextStep: 'Paso siguiente',
    timelineAria: 'Línea temporal del mapa',
    closeProbeAria: 'Cerrar aviso',
    mobileScaleAria: 'Escala: {layer}, {unit}',
    allLayersDisabled: 'Todas las capas del mapa están desactivadas — active las que desee en «Ajustes»',
    layerUnsupported: 'La capa seleccionada no es compatible con este modelo',
    loadingLayer: 'Cargando capa…',
    loadingLayerShown: ' (mostrando {layer}, {time})',
    loadingLayers: 'Cargando capas…',
    modelPrefix: 'Modelo: ',
    unavailableTitle: 'Mapa no disponible',
    unavailableFallbackNote: 'El resto de secciones de la aplicación siguen funcionando.',
    webglError: 'Mapa no disponible (WebGL2): {message}',
    webglGenericError: 'No se pudo inicializar el mapa WebGL2',
    basemapError: 'No se pudo cargar el mapa base',
    layerAttachError: 'No se pudo añadir la capa al mapa',
    layerLoadError: 'Error al cargar la capa meteorológica',
    layerUpdateError: 'Error al actualizar la capa meteorológica',
    manifestError: 'No se pudo cargar el manifiesto del mapa meteorológico de Open-Meteo',
    invalidManifestError: 'Manifiesto no válido {modelId}',
  },

  // ===========================================================================
  // Búsqueda de ciudades y favoritos (modal)
  // ===========================================================================
  search: {
    modalTitle: 'Ciudades',
    inputPlaceholder: 'Buscar ciudad',
    inputAria: 'Buscar ciudad',
    clearAria: 'Limpiar búsqueda',
    searching: 'Buscando ciudades…',
    searchingShort: 'Buscando…',
    empty: 'No se encontraron resultados',
    emptyFavorites: 'Todavía no hay ciudades favoritas',
    favoritesLabel: 'Favoritos',
    resultsAria: 'Resultados de búsqueda',
    removeCityFavoriteAria: 'Quitar {city} de favoritos',
    addCityFavoriteAria: 'Añadir {city} a favoritos',
    removeFavoriteTitle: 'Quitar de favoritos',
    addFavoriteTitle: 'Añadir a favoritos',
  },

  // ===========================================================================
  // Primer inicio (selección de ciudad)
  // ===========================================================================
  onboarding: {
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    languageAria: 'Idioma de la interfaz',
    title: 'Elija su localidad',
    subtitle:
      'Indique una localidad para consultar el pronóstico del tiempo. Podrá cambiarla más tarde.',
    placeholder: 'Ej.: Madrid, Londres, Tokio…',
    locateButton: 'Detectar mi ubicación',
    locatingButton: 'Detectando ubicación…',
    geoError: 'No se pudieron obtener las coordenadas — elija una localidad desde la búsqueda',
    popularLabel: 'Ciudades populares',
  },

  // ===========================================================================
  // Ajustes
  // ===========================================================================
  settings: {
    title: 'Ajustes',
    reset: 'Restablecer',
    appearanceTitle: 'Apariencia y datos',
    languageLabel: 'Idioma',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    refreshLabel: 'Actualización del pronóstico',
    refreshButton: 'Actualizar',
    refreshingButton: 'Actualizando…',
    updatedAt: 'Última actualización: {time}',
    updatedLoaded: 'Datos cargados',
    updatedNever: 'Aún no actualizado',
    cachedCopyAt: 'Copia guardada de las {time}',
    cachedCopy: 'Se muestra una copia guardada',
    refreshErrorWithCache:
      'No se pudo actualizar el pronóstico. {error} Se muestran los datos cargados anteriormente.',
    refreshErrorNoCache: 'No se pudo cargar el pronóstico. {error}',
    offlineCachedBanner: 'Sin conexión con el servicio meteorológico. Se muestran los datos guardados{atTime}.',
    offlineCachedAt: ' de las {time}',

    unitsTitle: 'Unidades de medida',
    unitTemp: 'Temperatura',
    unitWind: 'Velocidad del viento',
    unitPressure: 'Presión',

    groupTabsTitle: 'Secciones de navegación',
    groupTabsSub: 'Puede ocultar del menú las pestañas que no necesite',
    groupMapLayersTitle: 'Capas del mapa',
    groupMapLayersSub: 'Elija qué capas meteorológicas mostrar en la sección «Mapa»',
    groupMapControlsTitle: 'Opciones del mapa',
    groupMapControlsSub: 'Personalice el mapa a su gusto',
    groupHomeTitle: 'Pantalla de inicio',
    groupHomeSub: 'Configure su propia pantalla de inicio',
    groupMetricsTitle: 'Indicadores',
    groupMetricsSub: 'Se aplica en todas partes: tablas, tarjetas y avisos',
    groupExtraTitle: 'Más opciones',

    miniMapPlacementLabel: 'Posición del minimapa',
    miniMapBelowHourly: 'Debajo de «Por horas»',
    miniMapBelowHero: 'Debajo del resumen',
    miniMapAuto: 'Automático',
    miniMapAutoDesc:
      'Si se esperan precipitaciones en las próximas 2 horas, el mapa aparecerá justo debajo del tiempo actual. El resto del tiempo, debajo del pronóstico por horas.',

    resetModalTitle: '¿Restablecer ajustes?',
    resetModalText:
      'La apariencia, las unidades y los widgets volverán a sus valores iniciales. Las ciudades favoritas se conservarán.',

    toggles: {
      tabMap: {
        label: 'Pestaña «Mapa»',
        desc: 'Mapa meteorológico interactivo de Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Pestaña «30 días»',
        desc: 'Calendario con selección de días concretos',
      },
      tabUv: {
        label: 'Pestaña «Índice UV»',
        desc: 'Indicaciones, barras por horas y escala',
      },
      mapLayerPrecipitation: {
        label: 'Precipitación',
        desc: 'Intensidad de lluvia y nieve (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperatura',
        desc: 'Temperatura del aire a 2 m de altura',
      },
      mapLayerWind: {
        label: 'Viento',
        desc: 'Velocidad del viento y animación de partículas',
      },
      mapLayerPressure: {
        label: 'Presión',
        desc: 'Presión atmosférica e isobaras',
      },
      mapLayerSnowDepth: {
        label: 'Espesor de nieve',
        desc: 'Grosor de la capa de nieve (cm)',
      },
      mapLayerAirQuality: {
        label: 'Aire (PM2.5)',
        desc: 'Contaminación del aire por micropartículas',
      },
      mapZoomButtons: {
        label: 'Botones de zoom en el mapa',
        desc: 'Botones + y − en el mapa; el zoom con gestos y rueda funciona de forma independiente',
      },
      mapLeftHand: {
        label: 'Modo para zurdos',
        desc: 'Invierte la disposición de los botones en la sección «Mapa»',
      },
      homeHourly: {
        label: 'Por horas',
        desc: 'Pronóstico para las próximas 24 horas',
      },
      homeMiniMap: {
        label: 'Mapa de precipitaciones',
        desc: 'Capa de precipitaciones en vivo sobre la ciudad actual',
      },
      homeWellness: {
        label: 'Tiempo y bienestar',
        desc: 'Tarjetas con los principales indicadores',
      },
      homeTenDayChart: {
        label: 'Gráfico de 10 días',
        desc: 'Pronóstico de 10 días con evolución de la temperatura',
      },
      homeDayCards: {
        label: 'Pronóstico detallado por días',
        desc: 'Lista de tarjetas con datos detallados de cada día',
      },
      showDescription: {
        label: 'Descripción del tiempo',
        desc: 'Por ejemplo: «Cubierto», «Nieve ligera»',
      },
      showFeelsLike: {
        label: 'Sensación térmica',
        desc: 'Temperatura percibida',
      },
      showWind: {
        label: 'Viento y dirección',
        desc: 'Muestra la velocidad y dirección del viento',
      },
      showWindGusts: {
        label: 'Rachas de viento',
        desc: 'Se muestra cuando las rachas superan claramente la media',
      },
      showHumidity: {
        label: 'Humedad',
        desc: 'Humedad relativa del aire',
      },
      showPressure: {
        label: 'Presión',
        desc: 'En las unidades elegidas (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Precipitación (mm / %)',
        desc: 'Cantidad y probabilidad de precipitación',
      },
      showDaylight: {
        label: 'Luz solar',
        desc: 'Horas de amanecer, atardecer y duración del día',
      },
      showUvIndex: {
        label: 'Índice UV',
        desc: 'Nivel de radiación ultravioleta',
      },
      showAirQuality: {
        label: 'Calidad del aire (AQI)',
        desc: 'Índice de contaminación por micropartículas',
      },
      showWaterTemp: {
        label: 'Temperatura del agua',
        desc: 'No se muestra para ciudades sin costa',
      },
      showMoonPhase: {
        label: 'Fase lunar',
        desc: 'Aspecto de la luna en un día concreto',
      },
      hideUvOnHomeWhenLow: {
        label: 'Ocultar UV ≤ 2',
        desc: 'La tarjeta aparece automáticamente cuando el UV es más alto',
      },
      enableGeolocation: {
        label: 'Mostrar «Ubicarme»',
        desc: 'Las coordenadas solo se solicitan al pulsar el botón',
      },
      weatherAnimations: {
        label: 'Animaciones del tiempo',
        desc: 'Efectos sutiles de cielo y precipitaciones en la tarjeta principal',
      },
    },
  },

  // ===========================================================================
  // Avisos, banners y pantallas de carga
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'No se pudieron guardar los ajustes — el almacenamiento local está lleno.',
    storageFavoritesFull:
      'No se pudieron guardar las ciudades favoritas — el almacenamiento local está lleno.',
    storageActiveCityFull:
      'No se pudo guardar la ciudad seleccionada — el almacenamiento local está lleno.',
    geoUnavailable: 'Geolocalización no disponible',
    geoPermissionDenied: 'Se denegó el acceso a la ubicación',
    geoTimeout: 'No se pudo obtener la ubicación a tiempo',
    geoFailed: 'No se pudo determinar su ubicación',
    forecastLoadErrorTitle: 'No se pudo cargar el pronóstico: {city}',
    forecastLoading: 'Cargando pronóstico: {city}…',
  },

  // ===========================================================================
  // Errores de red y de servicio
  // ===========================================================================
  errors: {
    rateLimited: 'Demasiadas solicitudes. Inténtelo de nuevo en un minuto.',
    server5xxSearch: 'Servicio de búsqueda no disponible temporalmente (error {code}).',
    server5xxArchive: 'Servicio de datos de archivo no disponible temporalmente (error {code}).',
    server5xxForecast: 'Servicio meteorológico no disponible temporalmente (error {code}).',
    httpGeneric: 'El servicio devolvió un error ({code}).',
    offline: 'Sin conexión a Internet.',
    networkSearch: 'Sin conexión con el servicio de búsqueda. Compruebe su conexión a Internet.',
    networkArchive: 'Sin conexión con el servicio de datos de archivo.',
    networkMap: 'Sin conexión con el servicio de mapas.',
    networkForecast: 'Sin conexión con el servicio meteorológico. Compruebe su conexión a Internet.',
    timeout: 'El servicio tarda demasiado en responder. Inténtelo de nuevo.',
    parseError: 'Se recibieron datos no válidos.',
    genericSearch: 'No se pudo completar la búsqueda. Inténtelo de nuevo.',
    genericArchive: 'No se pudieron cargar los datos de archivo.',
    genericMap: 'No se pudieron cargar los datos del mapa.',
    genericForecast: 'No se pudo cargar el pronóstico. Inténtelo de nuevo.',
  },
};
