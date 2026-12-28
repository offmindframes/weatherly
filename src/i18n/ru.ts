/**
 * Русский словарь интерфейса Weatherly.
 *
 * Все пользовательские тексты приложения собраны в этом файле.
 * Фигурные скобки вроде {city}, {temp}, {time} — это подстановки, их имена менять не нужно.
 */

export const ru = {
  locale: 'ru-RU',
  decimalSep: ',',

  // ===========================================================================
  // Общие кнопки и короткие подписи
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Закрыть',
    cancel: 'Отмена',
    retry: 'Повторить',
    hide: 'Скрыть',
    add: 'Добавить',
    moreDetails: 'Подробнее',
    myLocation: 'Моё место',
    noData: 'Нет данных',
    now: 'Сейчас',
    today: 'Сегодня',
    tomorrow: 'Завтра',
    yesterday: 'Вчера',
    day: 'День',
    night: 'Ночь',
    pastDay: 'Прошедший день',
    pastDayBadge: 'прошедший день',
    factBadge: 'Факт',
    factBadgeLower: 'факт',
    avgShort: 'ср.',
    avgForYears: 'Ср. за {years} лет',
    avgForYearsLower: 'ср. за {years} лет',
  },

  // ===========================================================================
  // Навигация и верхняя панель
  // ===========================================================================
  nav: {
    navigationAria: 'Навигация',
    sectionsAria: 'Разделы',
    mobileNavigationAria: 'Мобильная навигация',
    brandToHomeAria: 'Weatherly — на главную',
    toHomeAria: 'На главную',
    home: 'Главная',
    map: 'Карта',
    thirtyDay: '30 дней',
    uv: 'УФ-индекс',
    settings: 'Настройки',
    favorites: 'Избранное',
    searchCityAria: 'Поиск города · {city}',
    locateMe: 'Найти меня',
    locating: 'Ищу…',
    locatingShort: 'Определяю…',
    refreshForecastAria: 'Обновить прогноз',
    lightThemeTitle: 'Светлая тема',
    darkThemeTitle: 'Тёмная тема',
    enableLightThemeAria: 'Включить светлую тему',
    enableDarkThemeAria: 'Включить тёмную тему',
    toggleThemeTitle: 'Переключить тему',
    removeFavoriteAria: 'Убрать из избранного · {city}',
    addFavoriteAria: 'Добавить в избранное · {city}',
  },

  // ===========================================================================
  // Единицы измерения и стороны света
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'м/с',
    windKmh: 'км/ч',
    pressureMmhg: 'мм рт. ст.',
    pressureHpa: 'гПа',
    precipMm: 'мм',
    precipMmPerHour: 'мм/ч',
    snowCm: 'см',
    airPmUnit: 'мкг/м³',
    compass: ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'] as const,
  },

  // ===========================================================================
  // Даты, дни недели, длительность светового дня
  // ===========================================================================
  dates: {
    // 0 = Воскресенье .. 6 = Суббота (порядок Date.getDay())
    weekdaysShort: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'] as const,
    weekdaysFull: [
      'Воскресенье',
      'Понедельник',
      'Вторник',
      'Среда',
      'Четверг',
      'Пятница',
      'Суббота',
    ] as const,
    // Заголовки столбцов календаря (Пн–Вс)
    weekdaysCalendar: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'] as const,
    monthsGenitive: [
      'января',
      'февраля',
      'марта',
      'апреля',
      'мая',
      'июня',
      'июля',
      'августа',
      'сентября',
      'октября',
      'ноября',
      'декабря',
    ] as const,
    monthsShort: [
      'янв',
      'фев',
      'мар',
      'апр',
      'мая',
      'июн',
      'июл',
      'авг',
      'сен',
      'окт',
      'ноя',
      'дек',
    ] as const,
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} ч {m} мин',
    polarNight: 'Полярная ночь',
    polarDay: 'Полярный день',
    sunNeverRises: 'Солнце не восходит',
    sunNeverSets: 'Солнце не заходит',
    daysPlural: {
      one: '{n} день',
      few: '{n} дня',
      many: '{n} дней',
    },
  },

  // ===========================================================================
  // Части суток
  // ===========================================================================
  dayParts: {
    morning: 'Утром',
    day: 'Днём',
    evening: 'Вечером',
    night: 'Ночью',
  },

  // ===========================================================================
  // Описания погодных явлений (WMO-коды)
  // ===========================================================================
  wmo: {
    0: { label: 'Ясно', shortLabel: 'Ясно' },
    1: { label: 'Преимущественно ясно', shortLabel: 'Малооблачно' },
    2: { label: 'Переменная облачность', shortLabel: 'Облачно' },
    3: { label: 'Пасмурно', shortLabel: 'Пасмурно' },
    45: { label: 'Туман', shortLabel: 'Туман' },
    48: { label: 'Изморозь и туман', shortLabel: 'Туман' },
    51: { label: 'Лёгкая морось', shortLabel: 'Морось' },
    53: { label: 'Морось', shortLabel: 'Морось' },
    55: { label: 'Сильная морось', shortLabel: 'Морось' },
    56: { label: 'Замерзающая морось', shortLabel: 'Гололёд' },
    57: { label: 'Сильная замерз. морось', shortLabel: 'Гололёд' },
    61: { label: 'Небольшой дождь', shortLabel: 'Дождь' },
    63: { label: 'Дождь', shortLabel: 'Дождь' },
    65: { label: 'Сильный дождь', shortLabel: 'Ливень' },
    66: { label: 'Ледяной дождь', shortLabel: 'Лед. дождь' },
    67: { label: 'Сильный ледяной дождь', shortLabel: 'Лед. дождь' },
    71: { label: 'Небольшой снег', shortLabel: 'Снег' },
    73: { label: 'Снег', shortLabel: 'Снег' },
    75: { label: 'Сильный снег', shortLabel: 'Метель' },
    77: { label: 'Снежные зёрна', shortLabel: 'Снег' },
    80: { label: 'Небольшой ливень', shortLabel: 'Дождь' },
    81: { label: 'Ливень', shortLabel: 'Ливень' },
    82: { label: 'Сильный ливень', shortLabel: 'Ливень' },
    85: { label: 'Снегопад', shortLabel: 'Снег' },
    86: { label: 'Сильный снегопад', shortLabel: 'Метель' },
    95: { label: 'Гроза', shortLabel: 'Гроза' },
    96: { label: 'Гроза с градом', shortLabel: 'Град' },
    99: { label: 'Сильная гроза с градом', shortLabel: 'Град' },
    fallback: { label: 'Переменная облачность', shortLabel: 'Облачно' },
    noData: { label: 'Нет данных', shortLabel: '—' },
  },

  // ===========================================================================
  // Качество воздуха (AQI и PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Отличный',
    good: 'Хороший',
    moderate: 'Умеренный',
    poor: 'Плохой',
    veryPoor: 'Очень плохой',
    hazardous: 'Опасный',
  },

  pm25Quality: {
    excellent: 'Отличное',
    good: 'Хорошее',
    moderate: 'Умеренное',
    poor: 'Плохое',
    veryPoor: 'Очень плохое',
    hazardous: 'Опасное',
  },

  // ===========================================================================
  // Фазы луны
  // ===========================================================================
  moon: {
    newMoon: 'Новолуние',
    waxingCrescent: 'Растущий серп',
    firstQuarter: 'Первая четверть',
    waxingGibbous: 'Растущая луна',
    fullMoon: 'Полнолуние',
    waningGibbous: 'Убывающая луна',
    lastQuarter: 'Последняя четверть',
    waningCrescent: 'Убывающий серп',
  },

  // ===========================================================================
  // Главный экран
  // ===========================================================================
  home: {
    feelsLike: 'Ощущается как {temp}',
    hourlyTitle: 'По часам',
    hourlyAria: 'Почасовой прогноз',
    hourlyEarlier: 'Раньше',
    hourlyLater: 'Позже',
    wellnessTitle: 'Погода и самочувствие',
    uvLowLink: 'УФ сейчас низкий ({uv}) →',
    tenDayTitle: 'На 10 дней',

    // Карточки «Погода и самочувствие»
    windTitle: 'Ветер',
    windDirEmpty: 'Направление —',
    windGustsUpTo: ' · до {gust}',
    humidityTitle: 'Влажность',
    cloudCover: 'Облачность {value}',
    cloudCoverEmpty: 'Облачность —',
    pressureTitle: 'Давление',
    pressureLow: 'Пониженное',
    pressureHigh: 'Повышенное',
    pressureNormal: 'В норме',
    daylightTitle: 'Световой день',
    uvTitle: 'УФ-индекс',
    uvMaxShort: '· макс. {value}',
    airTitle: 'Воздух',
    waterTitle: 'Вода',
    waterSubtitle: 'T° поверхности',
    moonTitle: 'Фаза луны',

    // Мини-карта на главной
    miniMapTitle: 'Карта осадков',
    miniMapLayerUnavailable: ' · слой недоступен',
    miniMapOpen: 'Перейти',
    miniMapAria: 'Мини-карта осадков · {city}. Перейти к полной карте',
    miniMapFallback: 'Мини-карта временно недоступна — используйте раздел «Карта»',

    // Короткие подсказки под температурой (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'гроза', verbStop: 'стихнет', verbStart: 'ожидается' },
        heavySnow: { subject: 'сильный снег', verbStop: 'ослабеет', verbStart: 'ожидается' },
        snow: { subject: 'снег', verbStop: 'прекратится', verbStart: 'ожидается' },
        freezingRain: { subject: 'ледяной дождь', verbStop: 'прекратится', verbStart: 'ожидается' },
        drizzle: { subject: 'морось', verbStop: 'закончится', verbStart: 'ожидается' },
        heavyRain: { subject: 'ливень', verbStop: 'ослабеет', verbStart: 'ожидается' },
        rain: { subject: 'дождь', verbStop: 'прекратится', verbStart: 'ожидается' },
        generic: { subject: 'осадки', verbStop: 'прекратятся', verbStart: 'ожидаются' },
      },
      soonMinutes: 'через ~{mins} мин',
      soonOneHour: 'примерно через час',
      soonTwoHours: 'примерно через 2 часа',
      soonHoursMin: 'через ~{h} ч {rem} мин',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'К {time} {subject} {verbStop}',
      continuesHours: '{subject} сохранится ближайшие часы',
      startSoon: '{when} {verbStart} {subject}',
      startAfter: 'После {time} {verbStart} {subject}',
      fogClearsAt: 'К {time} туман рассеется',
      fogContinues: 'Туман сохранится ближайшие часы',
      nightCooling: 'К утру похолодает до {temp}',
      dryUntilSunset: 'До заката без осадков',
      dryNextHours: 'Ближайшие часы без осадков',
      currentPrecipPerHour: 'Осадки: {amount}/ч',
      currentPrecipMins: 'Осадки за {mins} мин: {amount}',
      currentPrecipHours: 'Осадки за {hours} ч: {amount}',
      currentPrecip: 'Осадки: {amount}',
    },
  },

  // ===========================================================================
  // Карточка дня (десктоп, мобильный просмотр, дуга солнца, поповер)
  // ===========================================================================
  dayCard: {
    colTime: 'Время',
    colWeather: 'Погода',
    colFeelsLike: 'Ощущ.',
    colWind: 'Ветер, {unit}',
    colHumidity: 'Влажн.',
    colPressure: 'Давл., {unit}',
    colPrecip: 'Осадки',
    gustsTitle: 'Порывы до {value} {unit}',
    sideUv: 'УФ-индекс',
    sideUvMax: 'УФ-индекс (макс.)',
    sideAqi: 'Воздух (AQI)',
    sideWaterTemp: 'Температура воды',
    sideMoon: 'Луна',
    sideMoonPhase: 'Фаза луны',
    waterShort: 'Вода {temp}',
    uvShort: 'УФ {value} · {level}',
    daylightLabel: 'Световой день',
    sunrise: 'Восход',
    sunset: 'Закат',

    // Мобильный подробный экран дня
    mobileDateRailAria: 'Выбор даты прогноза',
    mobileTempTitle: 'Температура, {unit}',
    mobileFeelsNote: 'Ниже — как ощущается',
    mobilePrecipTitle: 'Вероятность осадков',
    mobileWindTitle: 'Ветер, {unit}',
    mobileGustsNote: '↑ Порывы ветра',
    mobilePressureTitle: 'Давление, {unit}',
    mobileHumidityTitle: 'Влажность',
    mobileUvTitle: 'УФ-индекс',
  },

  // ===========================================================================
  // Раздел «30 дней»
  // ===========================================================================
  thirtyDay: {
    title: '30 дней',
    legendForecastUntil: 'Прогноз до {date} ({days})',
    legendForecastGeneric: 'Прогноз Open-Meteo',
    legendClimate: 'Среднее за 10 лет',
    archiveLoading: 'Загружаю усреднённые данные за 10 лет',
    archiveError: 'Архивные данные временно недоступны. {error}',
    climateDivider: 'С {date} — среднее за 10 лет',
    cellSourceClimate: 'среднее за 10 лет',
    cellSourceForecast: 'прогноз',
    cellSourcePast: 'прошедший день',
    cellAriaDay: '{todayPrefix}{date}, {source}, днём {dayTemp}, ночью {nightTemp}',
    cellAriaEmpty: '{date}, нет данных',
    sheetTitleForecast: 'Прогноз на день',
    sheetTitleClimate: 'Средние показатели',
    sheetTitlePast: 'Прошедший день',
    sheetClimateNote:
      'Климатическое среднее по архиву ERA5 за {years} лет — это статистика прошлых лет, а не точный прогноз.',
    sheetAction: 'Подробнее',
  },

  // ===========================================================================
  // Раздел «УФ-индекс»
  // ===========================================================================
  uv: {
    title: 'УФ-индекс',
    daySelectorAria: 'Выбор дня для УФ-индекса',
    noDataTitle: 'Нет данных об УФ-индексе',
    noDataDesc: 'Суточный прогноз УФ-индекса для этого города временно недоступен.',
    dayNoDataTitle: 'УФ-индекс · {day}',
    dayNoDataDesc: 'Данные об УФ-индексе для выбранного дня отсутствуют.',
    kickerCurrent: 'Сегодня · Сейчас ({time})',
    kickerDailyMax: '{day} · Максимум за день',
    dailyMaxWithPeak: 'Макс. за день {uv} · около {time}',
    dailyMaxOnly: 'Макс. за день {uv}',
    peakAround: 'Пик около {time}',
    hourlyTitle: 'По часам',
    hourlyUnavailable: 'Почасовые данные УФ-индекса недоступны',
    hourlyPeakWithTier: 'Пик около {peakTime} · «{level}» с {tierTime}',
    hourlyLowAllDay: 'Низкий весь день (0)',
    hourlyNoData: 'Нет почасовых данных для выбранного дня.',
    legendNow: 'Сейчас',
    legendPeak: 'Пик',
    barStatusNow: 'сейчас',
    barStatusPeak: 'пик дня',
    barStatusUv: 'УФ {uv}',
    barStatusNoData: 'нет данных',
    scaleTitle: 'Шкала УФ-индекса',
    modalLevelsAria: 'Уровни УФ-индекса',

    levels: {
      low: {
        label: 'Низкий',
        shortLabel: 'Низкий',
        advice: 'Защита не требуется — можно спокойно гулять на улице.',
        protections: {
          glasses: 'Очки на ярком солнце',
        },
      },
      moderate: {
        label: 'Умеренный',
        shortLabel: 'Умерен.',
        advice: 'Днём лучше держаться в тени и пользоваться кремом SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Очки',
          hat: 'Головной убор',
        },
      },
      high: {
        label: 'Высокий',
        shortLabel: 'Высокий',
        advice:
          'Обязателен SPF 50+, очки и кепка. Избегайте прямого солнца с 11:00 до 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Головной убор',
          glasses: 'Очки',
          shade: 'Тень днём',
        },
      },
      'very-high': {
        label: 'Очень высокий',
        shortLabel: 'Оч. выс.',
        advice: 'Высокий риск ожога за 15–25 минут. Нужна максимальная защита и тень.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Головной убор',
          glasses: 'Очки',
          clothes: 'Закрытая одежда',
          shade: 'В помещение / тень',
        },
      },
      extreme: {
        label: 'Экстремальный',
        shortLabel: 'Экстрем.',
        advice: 'Находиться под прямым солнцем опасно — днём лучше оставаться в помещении.',
        protections: {
          shade: 'Оставайтесь в помещении',
          spf: 'SPF 50+',
          clothes: 'Закрытая одежда',
          hat: 'Головной убор',
          glasses: 'Очки',
        },
      },
    },
  },

  // ===========================================================================
  // Погодная карта
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Осадки',
      temperature: 'Температура',
      wind: 'Ветер',
      pressure: 'Давление',
      snow_depth: 'Глубина снега',
      air_quality: 'Воздух (PM2.5)',
    },
    layersAria: 'Слои карты',
    controlsAria: 'Управление картой',
    zoomIn: 'Приблизить',
    zoomOut: 'Отдалить',
    recenterCity: 'К текущему местоположению',
    pause: 'Пауза',
    play: 'Воспроизведение',
    prevStep: 'Предыдущий шаг',
    nextStep: 'Следующий шаг',
    timelineAria: 'Время на карте',
    closeProbeAria: 'Закрыть подсказку',
    mobileScaleAria: 'Шкала: {layer}, {unit}',
    allLayersDisabled: 'Все слои карты отключены — включите нужные в «Настройках»',
    layerUnsupported: 'Выбранный слой не поддерживается моделью',
    loadingLayer: 'Загрузка слоя…',
    loadingLayerShown: ' (показано {layer}, {time})',
    loadingLayers: 'Загрузка слоёв…',
    modelPrefix: 'Модель: ',
    unavailableTitle: 'Карта недоступна',
    unavailableFallbackNote: 'Остальные разделы приложения продолжают работать.',
    webglError: 'Карта недоступна (WebGL2): {message}',
    webglGenericError: 'Не удалось инициализировать WebGL2-карту',
    basemapError: 'Не удалось загрузить подложку карты',
    layerAttachError: 'Не удалось подключить слой карты',
    layerLoadError: 'Ошибка загрузки погодного слоя',
    layerUpdateError: 'Ошибка обновления погодного слоя',
    manifestError: 'Не удалось загрузить манифест погодной карты Open-Meteo',
    invalidManifestError: 'Некорректный манифест {modelId}',
  },

  // ===========================================================================
  // Поиск городов и избранное (модалка)
  // ===========================================================================
  search: {
    modalTitle: 'Города',
    inputPlaceholder: 'Найти город',
    inputAria: 'Найти город',
    clearAria: 'Очистить поиск',
    searching: 'Ищу города…',
    searchingShort: 'Ищу…',
    empty: 'Ничего не найдено',
    emptyFavorites: 'Пока нет избранных городов',
    favoritesLabel: 'Избранное',
    resultsAria: 'Результаты поиска',
    removeCityFavoriteAria: 'Убрать {city} из избранного',
    addCityFavoriteAria: 'Добавить {city} в избранное',
    removeFavoriteTitle: 'Убрать из избранного',
    addFavoriteTitle: 'В избранное',
  },

  // ===========================================================================
  // Первый запуск (выбор города)
  // ===========================================================================
  onboarding: {
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    languageAria: 'Язык интерфейса',
    title: 'Выберите ваш населённый пункт',
    subtitle:
      'Укажите населённый пункт для прогноза погоды. Вы можете сменить его позже.',
    placeholder: 'Например: Лондон, Токио, Москва…',
    locateButton: 'Определить моё местоположение',
    locatingButton: 'Определяем местоположение…',
    geoError: 'Не удалось получить координаты — выберите населённый пункт из поиска',
    popularLabel: 'Популярные города',
  },

  // ===========================================================================
  // Настройки
  // ===========================================================================
  settings: {
    title: 'Настройки',
    reset: 'Сбросить',
    appearanceTitle: 'Оформление и данные',
    languageLabel: 'Язык',
    themeSystem: 'Системная',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    refreshLabel: 'Обновление прогноза',
    refreshButton: 'Обновить',
    refreshingButton: 'Обновляем…',
    updatedAt: 'Последнее обновление: {time}',
    updatedLoaded: 'Данные загружены',
    updatedNever: 'Ещё не обновлялось',
    cachedCopyAt: 'Сохранённая копия от {time}',
    cachedCopy: 'Показана сохранённая копия',
    refreshErrorWithCache:
      'Не удалось обновить прогноз. {error} Показаны ранее загруженные данные.',
    refreshErrorNoCache: 'Не удалось загрузить прогноз. {error}',
    offlineCachedBanner: 'Нет связи с сервисом погоды. Показаны сохранённые данные{atTime}.',
    offlineCachedAt: ' от {time}',

    unitsTitle: 'Единицы измерения',
    unitTemp: 'Температура',
    unitWind: 'Скорость ветра',
    unitPressure: 'Давление',

    groupTabsTitle: 'Разделы навигации',
    groupTabsSub: 'Можно скрыть ненужные вкладки из меню',
    groupMapLayersTitle: 'Слои карты',
    groupMapLayersSub: 'Можно выбрать, какие погодные слои показывать в разделе «Карта»',
    groupMapControlsTitle: 'Параметры карты',
    groupMapControlsSub: 'Возможность настроить карту под себя',
    groupHomeTitle: 'На главной',
    groupHomeSub: 'Соберите свой главный экран',
    groupMetricsTitle: 'Показатели',
    groupMetricsSub: 'Действует сразу везде: в таблицах, карточках и подсказках',
    groupExtraTitle: 'Дополнительно',

    miniMapPlacementLabel: 'Где показывать карту',
    miniMapBelowHourly: 'Под блоком «По часам»',
    miniMapBelowHero: 'Под сводкой',
    miniMapAuto: 'Авто',
    miniMapAutoDesc:
      'Если в ближайшие 2 часа ожидаются осадки, карта появится сразу под текущей погодой. В остальное время — под почасовым прогнозом.',

    resetModalTitle: 'Сбросить настройки?',
    resetModalText:
      'Оформление, единицы измерения и виджеты вернутся к исходным значениям. Избранные города сохранятся.',

    toggles: {
      tabMap: {
        label: 'Вкладка «Карта»',
        desc: 'Интерактивная погодная карта Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Вкладка «30 дней»',
        desc: 'Календарь с возможностью выбора конкретного дня',
      },
      tabUv: {
        label: 'Вкладка «УФ-индекс»',
        desc: 'Персонажи, почасовые столбики и шкала',
      },
      mapLayerPrecipitation: {
        label: 'Осадки',
        desc: 'Интенсивность дождя и снега (мм/ч)',
      },
      mapLayerTemperature: {
        label: 'Температура',
        desc: 'Температура воздуха на высоте 2 м',
      },
      mapLayerWind: {
        label: 'Ветер',
        desc: 'Скорость ветра и анимация частиц',
      },
      mapLayerPressure: {
        label: 'Давление',
        desc: 'Атмосферное давление и изобары',
      },
      mapLayerSnowDepth: {
        label: 'Глубина снега',
        desc: 'Толщина снежного покрова (см)',
      },
      mapLayerAirQuality: {
        label: 'Воздух (PM2.5)',
        desc: 'Загрязнение воздуха микрочастицами',
      },
      mapZoomButtons: {
        label: 'Кнопки масштаба на карте',
        desc: 'Кнопки + и − на карте; масштаб жестами и колесом работает независимо',
      },
      mapLeftHand: {
        label: 'Режим для левшей',
        desc: 'Переносит кнопки в разделе «Карта» зеркально',
      },
      homeHourly: {
        label: 'По часам',
        desc: 'Прогноз на ближайшие 24 часа',
      },
      homeMiniMap: {
        label: 'Карта осадков',
        desc: 'Живой слой осадков над текущим городом',
      },
      homeWellness: {
        label: 'Погода и самочувствие',
        desc: 'Карточки с различными показателями',
      },
      homeTenDayChart: {
        label: 'График на 10 дней',
        desc: 'Прогноз погоды на 10 дней с динамикой температуры',
      },
      homeDayCards: {
        label: 'Подробный прогноз по дням',
        desc: 'Лента карточек с подробными данными каждого дня',
      },
      showDescription: {
        label: 'Описание погоды словами',
        desc: 'Например: «Пасмурно», «Небольшой снег»',
      },
      showFeelsLike: {
        label: 'Ощущается как',
        desc: 'Субъективный показатель температуры',
      },
      showWind: {
        label: 'Ветер и направление',
        desc: 'Показывает скорость и направление ветра',
      },
      showWindGusts: {
        label: 'Порывы ветра',
        desc: 'Отображается, когда порывы заметно выше среднего значения',
      },
      showHumidity: {
        label: 'Влажность',
        desc: 'Относительная влажность воздуха',
      },
      showPressure: {
        label: 'Давление',
        desc: 'В выбранных единицах (мм рт. ст. / гПа)',
      },
      showPrecipitation: {
        label: 'Осадки (мм / %)',
        desc: 'Количество и вероятность осадков',
      },
      showDaylight: {
        label: 'Световой день',
        desc: 'Время восхода и заката; длительность',
      },
      showUvIndex: {
        label: 'УФ-индекс',
        desc: 'Уровень ультрафиолетового излучения',
      },
      showAirQuality: {
        label: 'Качество воздуха (AQI)',
        desc: 'Индекс загрязнения воздуха микрочастицами',
      },
      showWaterTemp: {
        label: 'Температура воды',
        desc: 'Не отображается для городов не у моря',
      },
      showMoonPhase: {
        label: 'Фаза луны',
        desc: 'Внешний вид луны в конкретный день',
      },
      hideUvOnHomeWhenLow: {
        label: 'Скрывать УФ ≤ 2',
        desc: 'Карточка появляется сама при более высоком УФ',
      },
      enableGeolocation: {
        label: 'Показывать «Найти меня»',
        desc: 'Координаты запрашиваются при нажатии на кнопку',
      },
      weatherAnimations: {
        label: 'Анимация погоды',
        desc: 'Блики воды и движение осадков на фоне в главной карточке',
      },
    },
  },

  // ===========================================================================
  // Уведомления, баннеры и экраны загрузки
  // ===========================================================================
  notices: {
    storageSettingsFull:
      'Не удалось сохранить настройки — локальное хранилище переполнено.',
    storageFavoritesFull:
      'Не удалось сохранить избранные города — локальное хранилище переполнено.',
    storageActiveCityFull:
      'Не удалось сохранить выбранный город — локальное хранилище переполнено.',
    geoUnavailable: 'Геолокация недоступна',
    geoPermissionDenied: 'Доступ к координатам не предоставлен',
    geoTimeout: 'Не удалось определить координаты вовремя',
    geoFailed: 'Не удалось определить местоположение',
    forecastLoadErrorTitle: 'Не удалось загрузить прогноз: {city}',
    forecastLoading: 'Загружаю прогноз: {city}…',
  },

  // ===========================================================================
  // Сетевые и сервисные ошибки
  // ===========================================================================
  errors: {
    rateLimited: 'Слишком много запросов. Попробуйте через минуту.',
    server5xxSearch: 'Сервис поиска временно недоступен (ошибка {code}).',
    server5xxArchive: 'Сервис архивных данных временно недоступен (ошибка {code}).',
    server5xxForecast: 'Сервис погоды временно недоступен (ошибка {code}).',
    httpGeneric: 'Сервис вернул ошибку ({code}).',
    offline: 'Нет подключения к интернету.',
    networkSearch: 'Нет связи с сервисом поиска. Проверьте подключение к интернету.',
    networkArchive: 'Нет связи с сервисом архивных данных.',
    networkMap: 'Нет связи с сервисом карт.',
    networkForecast: 'Нет связи с сервисом погоды. Проверьте подключение к интернету.',
    timeout: 'Сервис слишком долго не отвечает. Попробуйте ещё раз.',
    parseError: 'Получены некорректные данные.',
    genericSearch: 'Не удалось выполнить поиск. Попробуйте ещё раз.',
    genericArchive: 'Не удалось загрузить архивные данные.',
    genericMap: 'Не удалось загрузить данные карты.',
    genericForecast: 'Не удалось загрузить прогноз. Попробуйте ещё раз.',
  },
} as const;
