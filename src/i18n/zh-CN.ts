import type { TranslationDict } from './types';

/**
 * Weatherly 简体中文界面词典。
 *
 * 所有用户可见文本均集中在此文件中。
 * 花括号中的 {city}、{temp}、{time} 等为占位符，请勿修改变量名。
 */

export const zhCN: TranslationDict = {
  locale: 'zh-CN',
  decimalSep: '.',

  // ===========================================================================
  // 通用按钮与简短标签
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: '关闭',
    cancel: '取消',
    retry: '重试',
    hide: '隐藏',
    add: '添加',
    moreDetails: '详情',
    myLocation: '我的位置',
    noData: '暂无数据',
    now: '现在',
    today: '今天',
    tomorrow: '明天',
    yesterday: '昨天',
    day: '白天',
    night: '夜间',
    pastDay: '过去日期',
    pastDayBadge: '过去日期',
    factBadge: '实况',
    factBadgeLower: '实况',
    avgShort: '均值',
    avgForYears: '{years}年均值',
    avgForYearsLower: '{years}年均值',
  },

  // ===========================================================================
  // 导航与顶部栏
  // ===========================================================================
  nav: {
    navigationAria: '导航',
    sectionsAria: '栏目',
    mobileNavigationAria: '移动端导航',
    brandToHomeAria: 'Weatherly — 返回首页',
    toHomeAria: '返回首页',
    home: '首页',
    map: '地图',
    thirtyDay: '30天',
    uv: '紫外线',
    settings: '设置',
    favorites: '收藏',
    searchCityAria: '搜索城市 · {city}',
    locateMe: '定位',
    locating: '定位中…',
    locatingShort: '定位中…',
    refreshForecastAria: '刷新天气预报',
    lightThemeTitle: '浅色主题',
    darkThemeTitle: '深色主题',
    enableLightThemeAria: '切换到浅色主题',
    enableDarkThemeAria: '切换到深色主题',
    toggleThemeTitle: '切换主题',
    removeFavoriteAria: '取消收藏 · {city}',
    addFavoriteAria: '添加到收藏 · {city}',
  },

  // ===========================================================================
  // 单位与方位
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
    airPmUnit: 'μg/m³',
    compass: ['北', '东北', '东', '东南', '南', '西南', '西', '西北'] as const,
  },

  // ===========================================================================
  // 日期、星期与日照时长
  // ===========================================================================
  dates: {
    // 0 = 星期日 .. 6 = 星期六（对应 Date.getDay() 顺序）
    weekdaysShort: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'] as const,
    weekdaysFull: [
      '星期日',
      '星期一',
      '星期二',
      '星期三',
      '星期四',
      '星期五',
      '星期六',
    ] as const,
    // 日历列标题（周一至周日）
    weekdaysCalendar: ['一', '二', '三', '四', '五', '六', '日'] as const,
    monthsGenitive: [
      '1月',
      '2月',
      '3月',
      '4月',
      '5月',
      '6月',
      '7月',
      '8月',
      '9月',
      '10月',
      '11月',
      '12月',
    ] as const,
    monthsShort: [
      '1月',
      '2月',
      '3月',
      '4月',
      '5月',
      '6月',
      '7月',
      '8月',
      '9月',
      '10月',
      '11月',
      '12月',
    ] as const,
    dayMonthShort: '{month}{day}日',
    dayMonthFull: '{month}{day}日',
    dayWithWeekday: '{dayMonth} {wd}',
    relativeDay: '{day}日({wd})',
    durationHoursMin: '{h}小时{m}分',
    polarNight: '极夜',
    polarDay: '极昼',
    sunNeverRises: '太阳不升起',
    sunNeverSets: '太阳不落下',
    daysPlural: {
      one: '{n}天',
      few: '{n}天',
      many: '{n}天',
    },
  },

  // ===========================================================================
  // 时段
  // ===========================================================================
  dayParts: {
    morning: '早晨',
    day: '白天',
    evening: '傍晚',
    night: '夜间',
  },

  // ===========================================================================
  // 天气现象描述（WMO 代码）
  // ===========================================================================
  wmo: {
    0: { label: '晴', shortLabel: '晴' },
    1: { label: '大部晴朗', shortLabel: '少云' },
    2: { label: '多云', shortLabel: '多云' },
    3: { label: '阴', shortLabel: '阴' },
    45: { label: '雾', shortLabel: '雾' },
    48: { label: '冻雾', shortLabel: '雾' },
    51: { label: '小毛毛雨', shortLabel: '毛毛雨' },
    53: { label: '毛毛雨', shortLabel: '毛毛雨' },
    55: { label: '浓毛毛雨', shortLabel: '毛毛雨' },
    56: { label: '冻毛毛雨', shortLabel: '冻雨' },
    57: { label: '强冻毛毛雨', shortLabel: '冻雨' },
    61: { label: '小雨', shortLabel: '小雨' },
    63: { label: '中雨', shortLabel: '雨' },
    65: { label: '大雨', shortLabel: '大雨' },
    66: { label: '冻雨', shortLabel: '冻雨' },
    67: { label: '强冻雨', shortLabel: '冻雨' },
    71: { label: '小雪', shortLabel: '小雪' },
    73: { label: '中雪', shortLabel: '雪' },
    75: { label: '大雪', shortLabel: '暴雪' },
    77: { label: '米雪', shortLabel: '雪' },
    80: { label: '小阵雨', shortLabel: '阵雨' },
    81: { label: '阵雨', shortLabel: '阵雨' },
    82: { label: '强阵雨', shortLabel: '暴雨' },
    85: { label: '阵雪', shortLabel: '雪' },
    86: { label: '强阵雪', shortLabel: '暴雪' },
    95: { label: '雷暴', shortLabel: '雷暴' },
    96: { label: '雷暴伴冰雹', shortLabel: '冰雹' },
    99: { label: '强雷暴伴冰雹', shortLabel: '冰雹' },
    fallback: { label: '多云', shortLabel: '多云' },
    noData: { label: '暂无数据', shortLabel: '—' },
  },

  // ===========================================================================
  // 空气质量（AQI 与 PM2.5）
  // ===========================================================================
  aqi: {
    excellent: '优',
    good: '良',
    moderate: '中等',
    poor: '较差',
    veryPoor: '很差',
    hazardous: '危险',
  },

  pm25Quality: {
    excellent: '优',
    good: '良',
    moderate: '中等',
    poor: '较差',
    veryPoor: '很差',
    hazardous: '危险',
  },

  // ===========================================================================
  // 月相
  // ===========================================================================
  moon: {
    newMoon: '新月',
    waxingCrescent: '蛾眉月',
    firstQuarter: '上弦月',
    waxingGibbous: '盈凸月',
    fullMoon: '满月',
    waningGibbous: '亏凸月',
    lastQuarter: '下弦月',
    waningCrescent: '残月',
  },

  // ===========================================================================
  // 首页
  // ===========================================================================
  home: {
    feelsLike: '体感 {temp}',
    hourlyTitle: '逐小时',
    hourlyAria: '逐小时预报',
    hourlyEarlier: '更早',
    hourlyLater: '更晚',
    wellnessTitle: '天气与体感',
    uvLowLink: '当前紫外线较弱（{uv}）→',
    tenDayTitle: '未来10天',

    // 「天气与体感」卡片
    windTitle: '风况',
    windDirEmpty: '风向 —',
    windGustsUpTo: ' · 阵风 {gust}',
    humidityTitle: '湿度',
    cloudCover: '云量 {value}',
    cloudCoverEmpty: '云量 —',
    pressureTitle: '气压',
    pressureLow: '偏低',
    pressureHigh: '偏高',
    pressureNormal: '正常',
    daylightTitle: '日照时长',
    uvTitle: '紫外线指数',
    uvMaxShort: '· 最高 {value}',
    airTitle: '空气质量',
    waterTitle: '水温',
    waterSubtitle: '表层水温',
    moonTitle: '月相',

    // 首页迷你地图
    miniMapTitle: '降水地图',
    miniMapLayerUnavailable: ' · 图层不可用',
    miniMapOpen: '查看',
    miniMapAria: '降水迷你地图 · {city}，前往完整地图',
    miniMapFallback: '迷你地图暂时不可用，请前往「地图」查看',

    // 气温下方简短提示（Hero）
    hints: {
      precipNouns: {
        thunder: { subject: '雷暴', verbStop: '减弱', verbStart: '预计有' },
        heavySnow: { subject: '大雪', verbStop: '减弱', verbStart: '预计有' },
        snow: { subject: '降雪', verbStop: '停止', verbStart: '预计有' },
        freezingRain: { subject: '冻雨', verbStop: '停止', verbStart: '预计有' },
        drizzle: { subject: '毛毛雨', verbStop: '停止', verbStart: '预计有' },
        heavyRain: { subject: '大雨', verbStop: '减弱', verbStart: '预计有' },
        rain: { subject: '降雨', verbStop: '停止', verbStart: '预计有' },
        generic: { subject: '降水', verbStop: '停止', verbStart: '预计有' },
      },
      soonMinutes: '约{mins}分钟后',
      soonOneHour: '约1小时后',
      soonTwoHours: '约2小时后',
      soonHoursMin: '约{h}小时{rem}分钟后',
      stopSoon: '{when}{subject}将{verbStop}',
      stopAt: '{time} 前{subject}将{verbStop}',
      continuesHours: '{subject}将在未来几小时持续',
      startSoon: '{when}{verbStart}{subject}',
      startAfter: '{time} 后{verbStart}{subject}',
      fogClearsAt: '{time} 前雾将消散',
      fogContinues: '未来几小时仍有雾',
      nightCooling: '清晨将降温至 {temp}',
      dryUntilSunset: '日落前无降水',
      dryNextHours: '未来几小时无降水',
      currentPrecipPerHour: '降水量：{amount}/h',
      currentPrecipMins: '过去{mins}分钟降水量：{amount}',
      currentPrecipHours: '过去{hours}小时降水量：{amount}',
      currentPrecip: '降水量：{amount}',
    },
  },

  // ===========================================================================
  // 每日详情卡片（桌面端、移动端、日照弧线、悬浮卡片）
  // ===========================================================================
  dayCard: {
    colTime: '时段',
    colWeather: '天气',
    colFeelsLike: '体感',
    colWind: '风速 ({unit})',
    colHumidity: '湿度',
    colPressure: '气压 ({unit})',
    colPrecip: '降水',
    gustsTitle: '阵风最高 {value} {unit}',
    sideUv: '紫外线指数',
    sideUvMax: '紫外线指数（最高）',
    sideAqi: '空气质量 (AQI)',
    sideWaterTemp: '水温',
    sideMoon: '月相',
    sideMoonPhase: '月相',
    waterShort: '水温 {temp}',
    uvShort: '紫外线 {value} · {level}',
    daylightLabel: '日照时长',
    sunrise: '日出',
    sunset: '日落',

    // 移动端每日详情视图
    mobileDateRailAria: '选择预报日期',
    mobileTempTitle: '气温 ({unit})',
    mobileFeelsNote: '下方为体感温度',
    mobilePrecipTitle: '降水概率',
    mobileWindTitle: '风速 ({unit})',
    mobileGustsNote: '↑ 阵风风速',
    mobilePressureTitle: '气压 ({unit})',
    mobileHumidityTitle: '湿度',
    mobileUvTitle: '紫外线指数',
  },

  // ===========================================================================
  // 「30天」栏目
  // ===========================================================================
  thirtyDay: {
    title: '30天',
    legendForecastUntil: '预报至 {date}（{days}）',
    legendForecastGeneric: 'Open-Meteo 预报',
    legendClimate: '10年均值',
    archiveLoading: '正在加载10年历史均值数据',
    archiveError: '历史数据暂时不可用。{error}',
    climateDivider: '{date} 起为10年历史均值',
    cellSourceClimate: '10年均值',
    cellSourceForecast: '天气预报',
    cellSourcePast: '过去日期',
    cellAriaDay: '{todayPrefix}{date}，{source}，白天 {dayTemp}，夜间 {nightTemp}',
    cellAriaEmpty: '{date}，暂无数据',
    sheetTitleForecast: '每日预报',
    sheetTitleClimate: '历史均值',
    sheetTitlePast: '过去日期',
    sheetClimateNote:
      '基于 ERA5 过去 {years} 年的历史气候平均值，仅供参考，并非精确天气预报。',
    sheetAction: '查看详情',
  },

  // ===========================================================================
  // 「紫外线」栏目
  // ===========================================================================
  uv: {
    title: '紫外线指数',
    daySelectorAria: '选择紫外线预报日期',
    noDataTitle: '暂无紫外线指数数据',
    noDataDesc: '当前城市的每日紫外线指数预报暂时不可用。',
    dayNoDataTitle: '紫外线指数 · {day}',
    dayNoDataDesc: '所选日期暂无紫外线指数数据。',
    kickerCurrent: '今天 · 当前（{time}）',
    kickerDailyMax: '{day} · 当日最高',
    dailyMaxWithPeak: '当日最高 {uv} · 约 {time}',
    dailyMaxOnly: '当日最高 {uv}',
    peakAround: '峰值约在 {time}',
    hourlyTitle: '逐小时',
    hourlyUnavailable: '逐小时紫外线数据不可用',
    hourlyPeakWithTier: '峰值约 {peakTime} · {tierTime} 起达「{level}」',
    hourlyLowAllDay: '全天较弱（0）',
    hourlyNoData: '所选日期暂无逐小时数据。',
    legendNow: '现在',
    legendPeak: '峰值',
    barStatusNow: '当前',
    barStatusPeak: '当日峰值',
    barStatusUv: '紫外线 {uv}',
    barStatusNoData: '无数据',
    scaleTitle: '紫外线等级说明',
    modalLevelsAria: '紫外线指数等级',

    levels: {
      low: {
        label: '弱',
        shortLabel: '弱',
        advice: '无需特别防护，可放心进行户外活动。',
        protections: {
          glasses: '强光下可佩戴太阳镜',
        },
      },
      moderate: {
        label: '中等',
        shortLabel: '中等',
        advice: '白天尽量待在阴凉处，并涂抹 SPF 30+ 防晒霜。',
        protections: {
          spf: 'SPF 30+',
          glasses: '太阳镜',
          hat: '遮阳帽',
        },
      },
      high: {
        label: '强',
        shortLabel: '强',
        advice: '建议涂抹 SPF 50+ 防晒霜并佩戴太阳镜和帽子，11:00–16:00 避免阳光直射。',
        protections: {
          spf: 'SPF 50+',
          hat: '遮阳帽',
          glasses: '太阳镜',
          shade: '白天避阳',
        },
      },
      'very-high': {
        label: '很强',
        shortLabel: '很强',
        advice: '暴晒 15–25 分钟即可能晒伤，需加强防晒并尽量待在阴凉处。',
        protections: {
          spf: 'SPF 50+',
          hat: '遮阳帽',
          glasses: '太阳镜',
          clothes: '防晒衣物',
          shade: '室内 / 阴凉处',
        },
      },
      extreme: {
        label: '极强',
        shortLabel: '极强',
        advice: '阳光直射风险极高，白天建议尽量留在室内。',
        protections: {
          shade: '留在室内',
          spf: 'SPF 50+',
          clothes: '防晒衣物',
          hat: '遮阳帽',
          glasses: '太阳镜',
        },
      },
    },
  },

  // ===========================================================================
  // 天气地图
  // ===========================================================================
  map: {
    layers: {
      precipitation: '降水',
      temperature: '气温',
      wind: '风场',
      pressure: '气压',
      snow_depth: '积雪深度',
      air_quality: '空气 (PM2.5)',
    },
    layersAria: '地图图层',
    controlsAria: '地图控制',
    zoomIn: '放大',
    zoomOut: '缩小',
    recenterCity: '回到当前城市',
    pause: '暂停',
    play: '播放',
    prevStep: '上一时刻',
    nextStep: '下一时刻',
    timelineAria: '地图时间轴',
    closeProbeAria: '关闭提示',
    mobileScaleAria: '色标：{layer}，{unit}',
    allLayersDisabled: '地图图层已全部关闭，请在「设置」中开启所需图层',
    layerUnsupported: '当前气象模型不支持所选图层',
    loadingLayer: '正在加载图层…',
    loadingLayerShown: '（当前显示 {layer}，{time}）',
    loadingLayers: '正在加载图层…',
    modelPrefix: '模型：',
    unavailableTitle: '地图不可用',
    unavailableFallbackNote: '应用的其他功能仍可正常使用。',
    webglError: '地图不可用（WebGL2）：{message}',
    webglGenericError: '无法初始化 WebGL2 地图',
    basemapError: '无法加载地图底图',
    layerAttachError: '无法加载地图图层',
    layerLoadError: '天气图层加载失败',
    layerUpdateError: '天气图层更新失败',
    manifestError: '无法加载 Open-Meteo 天气地图清单',
    invalidManifestError: '无效的模型清单：{modelId}',
  },

  // ===========================================================================
  // 城市搜索与收藏（弹窗）
  // ===========================================================================
  search: {
    modalTitle: '城市',
    inputPlaceholder: '搜索城市',
    inputAria: '搜索城市',
    clearAria: '清空搜索',
    searching: '正在搜索城市…',
    searchingShort: '搜索中…',
    empty: '未找到相关城市',
    emptyFavorites: '暂无收藏城市',
    favoritesLabel: '收藏',
    resultsAria: '搜索结果',
    removeCityFavoriteAria: '将 {city} 移出收藏',
    addCityFavoriteAria: '将 {city} 添加到收藏',
    removeFavoriteTitle: '取消收藏',
    addFavoriteTitle: '收藏',
  },

  // ===========================================================================
  // 首次启动（选择城市）
  // ===========================================================================
  onboarding: {
    themeLight: '浅色',
    themeDark: '深色',
    languageAria: '界面语言',
    title: '选择您的所在城市',
    subtitle: '选择需要查看天气的城市，之后可随时更改。',
    placeholder: '例如：北京、东京、伦敦…',
    locateButton: '获取我的位置',
    locatingButton: '正在定位…',
    geoError: '无法获取位置信息，请通过搜索选择城市',
    popularLabel: '热门城市',
  },

  // ===========================================================================
  // 设置
  // ===========================================================================
  settings: {
    title: '设置',
    reset: '重置',
    appearanceTitle: '外观与数据',
    languageLabel: '语言',
    themeSystem: '跟随系统',
    themeLight: '浅色',
    themeDark: '深色',
    refreshLabel: '更新天气预报',
    refreshButton: '刷新',
    refreshingButton: '刷新中…',
    updatedAt: '上次更新：{time}',
    updatedLoaded: '数据已加载',
    updatedNever: '尚未更新',
    cachedCopyAt: '已保存的缓存（{time}）',
    cachedCopy: '当前显示缓存数据',
    refreshErrorWithCache: '无法刷新天气预报。{error} 当前显示已缓存的数据。',
    refreshErrorNoCache: '无法加载天气预报。{error}',
    offlineCachedBanner: '无法连接天气服务，当前显示已保存的数据{atTime}。',
    offlineCachedAt: '（{time}）',

    unitsTitle: '计量单位',
    unitTemp: '温度',
    unitWind: '风速',
    unitPressure: '气压',

    groupTabsTitle: '导航栏目',
    groupTabsSub: '隐藏菜单中不需要的标签页',
    groupMapLayersTitle: '地图图层',
    groupMapLayersSub: '选择在「地图」栏目中显示的天气图层',
    groupMapControlsTitle: '地图选项',
    groupMapControlsSub: '按习惯自定义地图交互方式',
    groupHomeTitle: '首页模块',
    groupHomeSub: '自由组合您的首页内容',
    groupMetricsTitle: '天气指标',
    groupMetricsSub: '全局生效，应用于表格、卡片与提示',
    groupExtraTitle: '更多选项',

    miniMapPlacementLabel: '迷你地图位置',
    miniMapBelowHourly: '「逐小时」下方',
    miniMapBelowHero: '当前天气下方',
    miniMapAuto: '自动',
    miniMapAutoDesc:
      '未来2小时内有降水时，地图会显示在当前天气下方；其余时间显示在逐小时预报下方。',

    resetModalTitle: '重置所有设置？',
    resetModalText: '外观、单位与模块设置将恢复默认值，收藏的城市会被保留。',

    toggles: {
      tabMap: {
        label: '「地图」标签页',
        desc: 'Open-Meteo 交互式天气地图',
      },
      tabThirtyDay: {
        label: '「30天」标签页',
        desc: '按日历查看并选择任意日期',
      },
      tabUv: {
        label: '「紫外线」标签页',
        desc: '防护提示、逐小时柱状图与等级说明',
      },
      mapLayerPrecipitation: {
        label: '降水',
        desc: '雨雪强度（mm/h）',
      },
      mapLayerTemperature: {
        label: '气温',
        desc: '距地面 2 米处的空气温度',
      },
      mapLayerWind: {
        label: '风场',
        desc: '风速与粒子流场动画',
      },
      mapLayerPressure: {
        label: '气压',
        desc: '海平面气压与等压线',
      },
      mapLayerSnowDepth: {
        label: '积雪深度',
        desc: '积雪厚度（cm）',
      },
      mapLayerAirQuality: {
        label: '空气 (PM2.5)',
        desc: '细颗粒物空气污染分布',
      },
      mapZoomButtons: {
        label: '地图缩放按钮',
        desc: '在地图上显示 + / − 按钮，不影响手势和滚轮缩放',
      },
      mapLeftHand: {
        label: '左手模式',
        desc: '将「地图」界面按钮镜像切换至另一侧',
      },
      homeHourly: {
        label: '逐小时预报',
        desc: '未来 24 小时天气变化',
      },
      homeMiniMap: {
        label: '降水地图',
        desc: '当前城市上空的实时降水图层',
      },
      homeWellness: {
        label: '天气与体感',
        desc: '多项气象指标概览卡片',
      },
      homeTenDayChart: {
        label: '10天趋势图',
        desc: '未来 10 天气温变化曲线',
      },
      homeDayCards: {
        label: '每日详细预报',
        desc: '按天展开的详细气象数据卡片',
      },
      showDescription: {
        label: '天气文字描述',
        desc: '例如：「阴」「小雪」',
      },
      showFeelsLike: {
        label: '体感温度',
        desc: '人体实际感受到的温度',
      },
      showWind: {
        label: '风速与风向',
        desc: '显示风速及来风方向',
      },
      showWindGusts: {
        label: '阵风',
        desc: '阵风明显高于平均风速时显示',
      },
      showHumidity: {
        label: '湿度',
        desc: '空气相对湿度',
      },
      showPressure: {
        label: '气压',
        desc: '按所选单位显示（mmHg / hPa）',
      },
      showPrecipitation: {
        label: '降水（mm / %）',
        desc: '降水量与降水概率',
      },
      showDaylight: {
        label: '日照时长',
        desc: '日出、日落时间及白昼时长',
      },
      showUvIndex: {
        label: '紫外线指数',
        desc: '太阳紫外线辐射强度',
      },
      showAirQuality: {
        label: '空气质量 (AQI)',
        desc: '空气细颗粒物污染指数',
      },
      showWaterTemp: {
        label: '水温',
        desc: '仅在沿海城市显示',
      },
      showMoonPhase: {
        label: '月相',
        desc: '当日月亮盈亏状态',
      },
      hideUvOnHomeWhenLow: {
        label: '紫外线 ≤ 2 时隐藏',
        desc: '紫外线升高后自动在首页显示卡片',
      },
      enableGeolocation: {
        label: '显示「定位」按钮',
        desc: '仅在点击按钮时请求您的位置',
      },
      weatherAnimations: {
        label: '天气背景动画',
        desc: '主卡片背景中的水波光影与降水动效',
      },
    },
  },

  // ===========================================================================
  // 通知、横幅与加载提示
  // ===========================================================================
  notices: {
    storageSettingsFull: '无法保存设置，本地存储空间已满。',
    storageFavoritesFull: '无法保存收藏城市，本地存储空间已满。',
    storageActiveCityFull: '无法保存当前城市，本地存储空间已满。',
    geoUnavailable: '定位服务不可用',
    geoPermissionDenied: '未授予位置权限',
    geoTimeout: '获取位置超时',
    geoFailed: '无法获取当前位置',
    forecastLoadErrorTitle: '无法加载预报：{city}',
    forecastLoading: '正在加载预报：{city}…',
  },

  // ===========================================================================
  // 网络与服务错误
  // ===========================================================================
  errors: {
    rateLimited: '请求过于频繁，请一分钟后再试。',
    server5xxSearch: '搜索服务暂时不可用（错误 {code}）。',
    server5xxArchive: '历史数据服务暂时不可用（错误 {code}）。',
    server5xxForecast: '天气服务暂时不可用（错误 {code}）。',
    httpGeneric: '服务返回错误（{code}）。',
    offline: '无网络连接。',
    networkSearch: '无法连接搜索服务，请检查网络连接。',
    networkArchive: '无法连接历史数据服务。',
    networkMap: '无法连接地图服务。',
    networkForecast: '无法连接天气服务，请检查网络连接。',
    timeout: '服务响应超时，请重试。',
    parseError: '收到的数据格式有误。',
    genericSearch: '搜索失败，请重试。',
    genericArchive: '无法加载历史数据。',
    genericMap: '无法加载地图数据。',
    genericForecast: '无法加载天气预报，请重试。',
  },
};
