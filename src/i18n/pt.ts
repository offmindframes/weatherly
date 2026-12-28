import type { TranslationDict } from './types';

/**
 * Dicionário de português (Brasil) da interface do Weatherly.
 */
export const pt: TranslationDict = {
  locale: 'pt-BR',
  decimalSep: ',',

  // ===========================================================================
  // Botões comuns e rótulos curtos
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Fechar',
    cancel: 'Cancelar',
    retry: 'Tentar novamente',
    hide: 'Ocultar',
    add: 'Adicionar',
    moreDetails: 'Detalhes',
    myLocation: 'Meu local',
    noData: 'Sem dados',
    now: 'Agora',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    yesterday: 'Ontem',
    day: 'Dia',
    night: 'Noite',
    pastDay: 'Dia passado',
    pastDayBadge: 'dia passado',
    factBadge: 'Observado',
    factBadgeLower: 'observado',
    avgShort: 'méd.',
    avgForYears: 'Média de {years} anos',
    avgForYearsLower: 'média de {years} anos',
  },

  // ===========================================================================
  // Navegação e barra superior
  // ===========================================================================
  nav: {
    navigationAria: 'Navegação',
    sectionsAria: 'Seções',
    mobileNavigationAria: 'Navegação móvel',
    brandToHomeAria: 'Weatherly — ir para o início',
    toHomeAria: 'Ir para o início',
    home: 'Início',
    map: 'Mapa',
    thirtyDay: '30 dias',
    uv: 'Índice UV',
    settings: 'Ajustes',
    favorites: 'Favoritos',
    searchCityAria: 'Buscar cidade · {city}',
    locateMe: 'Localizar',
    locating: 'Buscando…',
    locatingShort: 'Localizando…',
    refreshForecastAria: 'Atualizar previsão',
    lightThemeTitle: 'Tema claro',
    darkThemeTitle: 'Tema escuro',
    enableLightThemeAria: 'Ativar tema claro',
    enableDarkThemeAria: 'Ativar tema escuro',
    toggleThemeTitle: 'Alternar tema',
    removeFavoriteAria: 'Remover dos favoritos · {city}',
    addFavoriteAria: 'Adicionar aos favoritos · {city}',
  },

  // ===========================================================================
  // Unidades de medida e pontos cardeais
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
    compass: ['N', 'NE', 'L', 'SE', 'S', 'SO', 'O', 'NO'],
  },

  // ===========================================================================
  // Datas, dias da semana, duração da luz do dia
  // ===========================================================================
  dates: {
    // 0 = Domingo .. 6 = Sábado (ordem Date.getDay())
    weekdaysShort: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    weekdaysFull: [
      'Domingo',
      'Segunda-feira',
      'Terça-feira',
      'Quarta-feira',
      'Quinta-feira',
      'Sexta-feira',
      'Sábado',
    ],
    // Cabeçalhos das colunas do calendário (Seg–Dom)
    weekdaysCalendar: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    monthsGenitive: [
      'janeiro',
      'fevereiro',
      'março',
      'abril',
      'maio',
      'junho',
      'julho',
      'agosto',
      'setembro',
      'outubro',
      'novembro',
      'dezembro',
    ],
    monthsShort: [
      'jan',
      'fev',
      'mar',
      'abr',
      'mai',
      'jun',
      'jul',
      'ago',
      'set',
      'out',
      'nov',
      'dez',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} de {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} h {m} min',
    polarNight: 'Noite polar',
    polarDay: 'Dia polar',
    sunNeverRises: 'O sol não nasce',
    sunNeverSets: 'O sol não se põe',
    daysPlural: {
      one: '{n} dia',
      few: '{n} dias',
      many: '{n} dias',
    },
  },

  // ===========================================================================
  // Períodos do dia
  // ===========================================================================
  dayParts: {
    morning: 'Manhã',
    day: 'Tarde',
    evening: 'Anoitecer',
    night: 'Noite',
  },

  // ===========================================================================
  // Descrições do tempo (códigos WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Céu limpo', shortLabel: 'Limpo' },
    1: { label: 'Predominantemente limpo', shortLabel: 'Poucas nuv.' },
    2: { label: 'Parcialmente nublado', shortLabel: 'Nublado' },
    3: { label: 'Encoberto', shortLabel: 'Encoberto' },
    45: { label: 'Neblina', shortLabel: 'Neblina' },
    48: { label: 'Neblina com geada', shortLabel: 'Neblina' },
    51: { label: 'Chuvisco fraco', shortLabel: 'Chuvisco' },
    53: { label: 'Chuvisco', shortLabel: 'Chuvisco' },
    55: { label: 'Chuvisco forte', shortLabel: 'Chuvisco' },
    56: { label: 'Chuvisco congelante', shortLabel: 'Gelo' },
    57: { label: 'Chuvisco congelante forte', shortLabel: 'Gelo' },
    61: { label: 'Chuva fraca', shortLabel: 'Chuva' },
    63: { label: 'Chuva', shortLabel: 'Chuva' },
    65: { label: 'Chuva forte', shortLabel: 'Chuva forte' },
    66: { label: 'Chuva congelante', shortLabel: 'Chuva gel.' },
    67: { label: 'Chuva congelante forte', shortLabel: 'Chuva gel.' },
    71: { label: 'Neve fraca', shortLabel: 'Neve' },
    73: { label: 'Neve', shortLabel: 'Neve' },
    75: { label: 'Neve forte', shortLabel: 'Nevasca' },
    77: { label: 'Grãos de neve', shortLabel: 'Neve' },
    80: { label: 'Pancada fraca', shortLabel: 'Chuva' },
    81: { label: 'Pancada de chuva', shortLabel: 'Pancada' },
    82: { label: 'Pancada forte', shortLabel: 'Chuva forte' },
    85: { label: 'Nevasca fraca', shortLabel: 'Neve' },
    86: { label: 'Nevasca forte', shortLabel: 'Nevasca' },
    95: { label: 'Tempestade', shortLabel: 'Tempestade' },
    96: { label: 'Tempestade com granizo', shortLabel: 'Granizo' },
    99: { label: 'Tempestade forte com granizo', shortLabel: 'Granizo' },
    fallback: { label: 'Parcialmente nublado', shortLabel: 'Nublado' },
    noData: { label: 'Sem dados', shortLabel: '—' },
  },

  // ===========================================================================
  // Qualidade do ar (AQI e PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Excelente',
    good: 'Bom',
    moderate: 'Moderado',
    poor: 'Ruim',
    veryPoor: 'Muito ruim',
    hazardous: 'Perigoso',
  },

  pm25Quality: {
    excellent: 'Excelente',
    good: 'Boa',
    moderate: 'Moderada',
    poor: 'Ruim',
    veryPoor: 'Muito ruim',
    hazardous: 'Perigosa',
  },

  // ===========================================================================
  // Fases da lua
  // ===========================================================================
  moon: {
    newMoon: 'Lua nova',
    waxingCrescent: 'Lua crescente',
    firstQuarter: 'Quarto crescente',
    waxingGibbous: 'Gibosa crescente',
    fullMoon: 'Lua cheia',
    waningGibbous: 'Gibosa minguante',
    lastQuarter: 'Quarto minguante',
    waningCrescent: 'Lua minguante',
  },

  // ===========================================================================
  // Tela inicial
  // ===========================================================================
  home: {
    feelsLike: 'Sensação de {temp}',
    hourlyTitle: 'Por hora',
    hourlyAria: 'Previsão por hora',
    hourlyEarlier: 'Antes',
    hourlyLater: 'Depois',
    wellnessTitle: 'Clima e bem-estar',
    uvLowLink: 'UV baixo agora ({uv}) →',
    tenDayTitle: 'Próximos 10 dias',

    // Cartões «Clima e bem-estar»
    windTitle: 'Vento',
    windDirEmpty: 'Direção —',
    windGustsUpTo: ' · até {gust}',
    humidityTitle: 'Umidade',
    cloudCover: 'Nebulosidade {value}',
    cloudCoverEmpty: 'Nebulosidade —',
    pressureTitle: 'Pressão',
    pressureLow: 'Baixa',
    pressureHigh: 'Alta',
    pressureNormal: 'Normal',
    daylightTitle: 'Luz do dia',
    uvTitle: 'Índice UV',
    uvMaxShort: '· máx. {value}',
    airTitle: 'Ar',
    waterTitle: 'Água',
    waterSubtitle: 'T° da superfície',
    moonTitle: 'Fase da lua',

    // Minimapa na tela inicial
    miniMapTitle: 'Mapa de precipitação',
    miniMapLayerUnavailable: ' · camada indisponível',
    miniMapOpen: 'Abrir',
    miniMapAria: 'Minimapa de precipitação · {city}. Abrir mapa completo',
    miniMapFallback: 'Minimapa temporariamente indisponível — use a seção "Mapa"',

    // Dicas curtas abaixo da temperatura (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'a tempestade', verbStop: 'deve diminuir', verbStart: 'deve começar' },
        heavySnow: { subject: 'a neve forte', verbStop: 'deve diminuir', verbStart: 'deve começar' },
        snow: { subject: 'a neve', verbStop: 'deve parar', verbStart: 'deve começar' },
        freezingRain: { subject: 'a chuva congelante', verbStop: 'deve parar', verbStart: 'deve começar' },
        drizzle: { subject: 'o chuvisco', verbStop: 'deve parar', verbStart: 'deve começar' },
        heavyRain: { subject: 'a chuva forte', verbStop: 'deve diminuir', verbStart: 'deve começar' },
        rain: { subject: 'a chuva', verbStop: 'deve parar', verbStart: 'deve começar' },
        generic: { subject: 'a precipitação', verbStop: 'deve parar', verbStart: 'deve começar' },
      },
      soonMinutes: 'em ~{mins} min',
      soonOneHour: 'em cerca de 1 hora',
      soonTwoHours: 'em cerca de 2 horas',
      soonHoursMin: 'em ~{h} h {rem} min',
      stopSoon: '{when}, {subject} {verbStop}',
      stopAt: 'Até {time}, {subject} {verbStop}',
      continuesHours: '{subject} continua nas próximas horas',
      startSoon: '{when}, {subject} {verbStart}',
      startAfter: 'Após {time}, {subject} {verbStart}',
      fogClearsAt: 'Até {time}, a neblina deve se dissipar',
      fogContinues: 'A neblina continua nas próximas horas',
      nightCooling: 'Até de manhã, esfria para {temp}',
      dryUntilSunset: 'Sem precipitação até o pôr do sol',
      dryNextHours: 'Sem precipitação nas próximas horas',
      currentPrecipPerHour: 'Precipitação: {amount}/h',
      currentPrecipMins: 'Precipitação em {mins} min: {amount}',
      currentPrecipHours: 'Precipitação em {hours} h: {amount}',
      currentPrecip: 'Precipitação: {amount}',
    },
  },

  // ===========================================================================
  // Cartão do dia (desktop, visualização móvel, arco solar, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Hora',
    colWeather: 'Clima',
    colFeelsLike: 'Sens.',
    colWind: 'Vento, {unit}',
    colHumidity: 'Umid.',
    colPressure: 'Press., {unit}',
    colPrecip: 'Precip.',
    gustsTitle: 'Rajadas de até {value} {unit}',
    sideUv: 'Índice UV',
    sideUvMax: 'Índice UV (máx.)',
    sideAqi: 'Ar (AQI)',
    sideWaterTemp: 'Temperatura da água',
    sideMoon: 'Lua',
    sideMoonPhase: 'Fase da lua',
    waterShort: 'Água {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Luz do dia',
    sunrise: 'Nascer do sol',
    sunset: 'Pôr do sol',

    // Tela móvel de detalhes do dia
    mobileDateRailAria: 'Selecionar data da previsão',
    mobileTempTitle: 'Temperatura, {unit}',
    mobileFeelsNote: 'Abaixo — sensação térmica',
    mobilePrecipTitle: 'Chance de precipitação',
    mobileWindTitle: 'Vento, {unit}',
    mobileGustsNote: '↑ Rajadas de vento',
    mobilePressureTitle: 'Pressão, {unit}',
    mobileHumidityTitle: 'Umidade',
    mobileUvTitle: 'Índice UV',
  },

  // ===========================================================================
  // Seção "30 dias"
  // ===========================================================================
  thirtyDay: {
    title: '30 dias',
    legendForecastUntil: 'Previsão até {date} ({days})',
    legendForecastGeneric: 'Previsão Open-Meteo',
    legendClimate: 'Média de 10 anos',
    archiveLoading: 'Carregando médias dos últimos 10 anos',
    archiveError: 'Dados históricos temporariamente indisponíveis. {error}',
    climateDivider: 'A partir de {date} — média de 10 anos',
    cellSourceClimate: 'média de 10 anos',
    cellSourceForecast: 'previsão',
    cellSourcePast: 'dia passado',
    cellAriaDay: '{todayPrefix}{date}, {source}, dia {dayTemp}, noite {nightTemp}',
    cellAriaEmpty: '{date}, sem dados',
    sheetTitleForecast: 'Previsão do dia',
    sheetTitleClimate: 'Médias climáticas',
    sheetTitlePast: 'Dia passado',
    sheetClimateNote:
      'Média climática do arquivo ERA5 dos últimos {years} anos — estatística histórica, não uma previsão exata.',
    sheetAction: 'Detalhes',
  },

  // ===========================================================================
  // Seção "Índice UV"
  // ===========================================================================
  uv: {
    title: 'Índice UV',
    daySelectorAria: 'Escolher dia para o índice UV',
    noDataTitle: 'Sem dados do índice UV',
    noDataDesc: 'A previsão diária do índice UV para esta cidade está temporariamente indisponível.',
    dayNoDataTitle: 'Índice UV · {day}',
    dayNoDataDesc: 'Não há dados do índice UV para o dia selecionado.',
    kickerCurrent: 'Hoje · Agora ({time})',
    kickerDailyMax: '{day} · Máximo do dia',
    dailyMaxWithPeak: 'Máx. do dia {uv} · por volta de {time}',
    dailyMaxOnly: 'Máx. do dia {uv}',
    peakAround: 'Pico por volta de {time}',
    hourlyTitle: 'Por hora',
    hourlyUnavailable: 'Dados horários do índice UV indisponíveis',
    hourlyPeakWithTier: 'Pico por volta de {peakTime} · "{level}" a partir de {tierTime}',
    hourlyLowAllDay: 'Baixo o dia todo (0)',
    hourlyNoData: 'Sem dados por hora para o dia selecionado.',
    legendNow: 'Agora',
    legendPeak: 'Pico',
    barStatusNow: 'agora',
    barStatusPeak: 'pico do dia',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'sem dados',
    scaleTitle: 'Escala do índice UV',
    modalLevelsAria: 'Níveis do índice UV',

    levels: {
      low: {
        label: 'Baixo',
        shortLabel: 'Baixo',
        advice: 'Proteção não necessária — você pode ficar ao ar livre com tranquilidade.',
        protections: {
          glasses: 'Óculos em sol forte',
        },
      },
      moderate: {
        label: 'Moderado',
        shortLabel: 'Moder.',
        advice: 'Prefira a sombra durante o dia e use protetor solar FPS 30+.',
        protections: {
          spf: 'FPS 30+',
          glasses: 'Óculos',
          hat: 'Boné ou chapéu',
        },
      },
      high: {
        label: 'Alto',
        shortLabel: 'Alto',
        advice:
          'Use FPS 50+, óculos e boné. Evite o sol direto entre 11:00 e 16:00.',
        protections: {
          spf: 'FPS 50+',
          hat: 'Boné ou chapéu',
          glasses: 'Óculos',
          shade: 'Sombra de dia',
        },
      },
      'very-high': {
        label: 'Muito alto',
        shortLabel: 'M. alto',
        advice: 'Alto risco de queimadura em 15–25 minutos. Proteção máxima e sombra são essenciais.',
        protections: {
          spf: 'FPS 50+',
          hat: 'Boné ou chapéu',
          glasses: 'Óculos',
          clothes: 'Roupas compridas',
          shade: 'Local fechado / sombra',
        },
      },
      extreme: {
        label: 'Extremo',
        shortLabel: 'Extremo',
        advice: 'Exposição direta ao sol é perigosa — prefira ficar em local fechado durante o dia.',
        protections: {
          shade: 'Fique em local fechado',
          spf: 'FPS 50+',
          clothes: 'Roupas compridas',
          hat: 'Boné ou chapéu',
          glasses: 'Óculos',
        },
      },
    },
  },

  // ===========================================================================
  // Mapa do tempo
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Precipitação',
      temperature: 'Temperatura',
      wind: 'Vento',
      pressure: 'Pressão',
      snow_depth: 'Altura da neve',
      air_quality: 'Ar (PM2.5)',
    },
    layersAria: 'Camadas do mapa',
    controlsAria: 'Controles do mapa',
    zoomIn: 'Aproximar',
    zoomOut: 'Afastar',
    recenterCity: 'Centralizar na localização atual',
    pause: 'Pausar',
    play: 'Reproduzir',
    prevStep: 'Passo anterior',
    nextStep: 'Próximo passo',
    timelineAria: 'Horário no mapa',
    closeProbeAria: 'Fechar painel',
    mobileScaleAria: 'Escala: {layer}, {unit}',
    allLayersDisabled: 'Todas as camadas estão desativadas — ative as desejadas em "Ajustes"',
    layerUnsupported: 'A camada selecionada não é compatível com o modelo',
    loadingLayer: 'Carregando camada…',
    loadingLayerShown: ' (exibindo {layer}, {time})',
    loadingLayers: 'Carregando camadas…',
    modelPrefix: 'Modelo: ',
    unavailableTitle: 'Mapa indisponível',
    unavailableFallbackNote: 'As outras seções do app continuam funcionando.',
    webglError: 'Mapa indisponível (WebGL2): {message}',
    webglGenericError: 'Não foi possível inicializar o mapa WebGL2',
    basemapError: 'Não foi possível carregar o mapa base',
    layerAttachError: 'Não foi possível conectar a camada do mapa',
    layerLoadError: 'Erro ao carregar a camada climática',
    layerUpdateError: 'Erro ao atualizar a camada climática',
    manifestError: 'Não foi possível carregar o manifesto do mapa Open-Meteo',
    invalidManifestError: 'Manifesto inválido {modelId}',
  },

  // ===========================================================================
  // Busca de cidades e favoritos (modal)
  // ===========================================================================
  search: {
    modalTitle: 'Cidades',
    inputPlaceholder: 'Buscar cidade',
    inputAria: 'Buscar cidade',
    clearAria: 'Limpar busca',
    searching: 'Buscando cidades…',
    searchingShort: 'Buscando…',
    empty: 'Nada encontrado',
    emptyFavorites: 'Nenhuma cidade favorita ainda',
    favoritesLabel: 'Favoritos',
    resultsAria: 'Resultados da busca',
    removeCityFavoriteAria: 'Remover {city} dos favoritos',
    addCityFavoriteAria: 'Adicionar {city} aos favoritos',
    removeFavoriteTitle: 'Remover dos favoritos',
    addFavoriteTitle: 'Favoritar',
  },

  // ===========================================================================
  // Primeiro acesso (seleção de cidade)
  // ===========================================================================
  onboarding: {
    themeLight: 'Claro',
    themeDark: 'Escuro',
    languageAria: 'Idioma da interface',
    title: 'Escolha sua cidade',
    subtitle:
      'Informe uma cidade para ver a previsão do tempo. Você pode alterá-la depois.',
    placeholder: 'Ex.: São Paulo, Rio de Janeiro, Lisboa…',
    locateButton: 'Detectar minha localização',
    locatingButton: 'Detectando localização…',
    geoError: 'Não foi possível obter as coordenadas — escolha uma cidade pela busca',
    popularLabel: 'Cidades populares',
  },

  // ===========================================================================
  // Ajustes
  // ===========================================================================
  settings: {
    title: 'Ajustes',
    reset: 'Redefinir',
    appearanceTitle: 'Aparência e dados',
    languageLabel: 'Idioma',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    refreshLabel: 'Atualização da previsão',
    refreshButton: 'Atualizar',
    refreshingButton: 'Atualizando…',
    updatedAt: 'Última atualização: {time}',
    updatedLoaded: 'Dados carregados',
    updatedNever: 'Ainda não atualizado',
    cachedCopyAt: 'Cópia salva às {time}',
    cachedCopy: 'Exibindo cópia salva',
    refreshErrorWithCache:
      'Não foi possível atualizar a previsão. {error} Exibindo os dados salvos anteriormente.',
    refreshErrorNoCache: 'Não foi possível carregar a previsão. {error}',
    offlineCachedBanner: 'Sem conexão com o serviço de clima. Exibindo dados salvos{atTime}.',
    offlineCachedAt: ' às {time}',

    unitsTitle: 'Unidades de medida',
    unitTemp: 'Temperatura',
    unitWind: 'Velocidade do vento',
    unitPressure: 'Pressão',

    groupTabsTitle: 'Seções de navegação',
    groupTabsSub: 'Oculte do menu as abas que você não usa',
    groupMapLayersTitle: 'Camadas do mapa',
    groupMapLayersSub: 'Escolha quais camadas climáticas exibir na seção "Mapa"',
    groupMapControlsTitle: 'Opções do mapa',
    groupMapControlsSub: 'Personalize o mapa do seu jeito',
    groupHomeTitle: 'Tela inicial',
    groupHomeSub: 'Monte sua tela inicial',
    groupMetricsTitle: 'Indicadores',
    groupMetricsSub: 'Aplica-se em todo o app: tabelas, cartões e dicas',
    groupExtraTitle: 'Extras',

    miniMapPlacementLabel: 'Onde mostrar o mapa',
    miniMapBelowHourly: 'Abaixo de "Por hora"',
    miniMapBelowHero: 'Abaixo do resumo',
    miniMapAuto: 'Auto',
    miniMapAutoDesc:
      'Se houver previsão de precipitação nas próximas 2 horas, o mapa aparece logo abaixo do clima atual. Nos demais momentos, abaixo da previsão por hora.',

    resetModalTitle: 'Redefinir ajustes?',
    resetModalText:
      'Aparência, unidades de medida e blocos voltarão aos valores padrão. Suas cidades favoritas serão mantidas.',

    toggles: {
      tabMap: {
        label: 'Aba "Mapa"',
        desc: 'Mapa climático interativo Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Aba "30 dias"',
        desc: 'Calendário para escolher um dia específico',
      },
      tabUv: {
        label: 'Aba "Índice UV"',
        desc: 'Ilustrações, barras por hora e escala UV',
      },
      mapLayerPrecipitation: {
        label: 'Precipitação',
        desc: 'Intensidade de chuva e neve (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Temperatura',
        desc: 'Temperatura do ar a 2 m de altura',
      },
      mapLayerWind: {
        label: 'Vento',
        desc: 'Velocidade do vento e animação de partículas',
      },
      mapLayerPressure: {
        label: 'Pressão',
        desc: 'Pressão atmosférica e isóbaras',
      },
      mapLayerSnowDepth: {
        label: 'Altura da neve',
        desc: 'Espessura da camada de neve (cm)',
      },
      mapLayerAirQuality: {
        label: 'Ar (PM2.5)',
        desc: 'Poluição do ar por partículas finas',
      },
      mapZoomButtons: {
        label: 'Botões de zoom no mapa',
        desc: 'Botões + e − no mapa; gestos e rolagem funcionam independentemente',
      },
      mapLeftHand: {
        label: 'Modo para canhotos',
        desc: 'Espelha a posição dos botões na seção "Mapa"',
      },
      homeHourly: {
        label: 'Por hora',
        desc: 'Previsão para as próximas 24 horas',
      },
      homeMiniMap: {
        label: 'Mapa de precipitação',
        desc: 'Camada ao vivo de precipitação sobre a cidade atual',
      },
      homeWellness: {
        label: 'Clima e bem-estar',
        desc: 'Cartões com diversos indicadores',
      },
      homeTenDayChart: {
        label: 'Gráfico de 10 dias',
        desc: 'Previsão de 10 dias com variação de temperatura',
      },
      homeDayCards: {
        label: 'Previsão detalhada por dia',
        desc: 'Lista de cartões com os detalhes de cada dia',
      },
      showDescription: {
        label: 'Descrição do clima por escrito',
        desc: 'Por exemplo: "Encoberto", "Chuva fraca"',
      },
      showFeelsLike: {
        label: 'Sensação térmica',
        desc: 'Temperatura sentida pelo corpo',
      },
      showWind: {
        label: 'Vento e direção',
        desc: 'Mostra velocidade e direção do vento',
      },
      showWindGusts: {
        label: 'Rajadas de vento',
        desc: 'Exibido quando as rajadas superam bem a média',
      },
      showHumidity: {
        label: 'Umidade',
        desc: 'Umidade relativa do ar',
      },
      showPressure: {
        label: 'Pressão',
        desc: 'Na unidade escolhida (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Precipitação (mm / %)',
        desc: 'Volume e probabilidade de precipitação',
      },
      showDaylight: {
        label: 'Luz do dia',
        desc: 'Nascer e pôr do sol e duração do dia',
      },
      showUvIndex: {
        label: 'Índice UV',
        desc: 'Nível de radiação ultravioleta',
      },
      showAirQuality: {
        label: 'Qualidade do ar (AQI)',
        desc: 'Índice de poluição por partículas',
      },
      showWaterTemp: {
        label: 'Temperatura da água',
        desc: 'Oculta para cidades que não ficam no litoral',
      },
      showMoonPhase: {
        label: 'Fase da lua',
        desc: 'Aparência da lua em um dia específico',
      },
      hideUvOnHomeWhenLow: {
        label: 'Ocultar UV ≤ 2',
        desc: 'O cartão aparece automaticamente quando o UV estiver mais alto',
      },
      enableGeolocation: {
        label: 'Mostrar "Localizar"',
        desc: 'As coordenadas só são solicitadas ao tocar no botão',
      },
      weatherAnimations: {
        label: 'Animações do clima',
        desc: 'Reflexos e movimento de precipitação no fundo do cartão principal',
      },
    },
  },

  // ===========================================================================
  // Avisos, banners e telas de carregamento
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Não foi possível salvar os ajustes — armazenamento local cheio.',
    storageFavoritesFull:
      'Não foi possível salvar as cidades favoritas — armazenamento local cheio.',
    storageActiveCityFull:
      'Não foi possível salvar a cidade selecionada — armazenamento local cheio.',
    geoUnavailable: 'Geolocalização indisponível',
    geoPermissionDenied: 'Acesso à localização negado',
    geoTimeout: 'Tempo esgotado ao obter a localização',
    geoFailed: 'Não foi possível obter a localização',
    forecastLoadErrorTitle: 'Não foi possível carregar a previsão: {city}',
    forecastLoading: 'Carregando previsão: {city}…',
  },

  // ===========================================================================
  // Erros de rede e de serviço
  // ===========================================================================
  errors: {
    rateLimited: 'Muitas solicitações. Tente novamente em um minuto.',
    server5xxSearch: 'O serviço de busca está temporariamente indisponível (erro {code}).',
    server5xxArchive: 'O serviço de dados históricos está temporariamente indisponível (erro {code}).',
    server5xxForecast: 'O serviço de clima está temporariamente indisponível (erro {code}).',
    httpGeneric: 'O serviço retornou um erro ({code}).',
    offline: 'Sem conexão com a internet.',
    networkSearch: 'Sem conexão com o serviço de busca. Verifique sua conexão com a internet.',
    networkArchive: 'Sem conexão com o serviço de dados históricos.',
    networkMap: 'Sem conexão com o serviço de mapas.',
    networkForecast: 'Sem conexão com o serviço de clima. Verifique sua conexão com a internet.',
    timeout: 'O serviço demorou muito para responder. Tente novamente.',
    parseError: 'Os dados recebidos são inválidos.',
    genericSearch: 'Não foi possível concluir a busca. Tente novamente.',
    genericArchive: 'Não foi possível carregar os dados históricos.',
    genericMap: 'Não foi possível carregar os dados do mapa.',
    genericForecast: 'Não foi possível carregar a previsão. Tente novamente.',
  },
};
