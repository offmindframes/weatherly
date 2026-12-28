import type { TranslationDict } from './types';

/**
 * Weatherly 繁體中文介面辭典。
 *
 * 所有使用者可見文字皆集中於此檔案。
 * 大括號中的 {city}、{temp}、{time} 等為變數佔位符，請勿更改名稱。
 */

export const zhTW: TranslationDict = {
  locale: 'zh-TW',
  decimalSep: '.',

  // ===========================================================================
  // 通用按鈕與簡短標籤
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: '關閉',
    cancel: '取消',
    retry: '重試',
    hide: '隱藏',
    add: '新增',
    moreDetails: '詳情',
    myLocation: '目前位置',
    noData: '無資料',
    now: '現在',
    today: '今天',
    tomorrow: '明天',
    yesterday: '昨天',
    day: '白天',
    night: '夜間',
    pastDay: '過去日期',
    pastDayBadge: '過去日期',
    factBadge: '實況',
    factBadgeLower: '實況',
    avgShort: '平均',
    avgForYears: '{years}年平均',
    avgForYearsLower: '{years}年平均',
  },

  // ===========================================================================
  // 導覽與頂部列
  // ===========================================================================
  nav: {
    navigationAria: '導覽',
    sectionsAria: '區塊',
    mobileNavigationAria: '行動版導覽',
    brandToHomeAria: 'Weatherly — 返回首頁',
    toHomeAria: '返回首頁',
    home: '首頁',
    map: '地圖',
    thirtyDay: '30天',
    uv: '紫外線',
    settings: '設定',
    favorites: '收藏',
    searchCityAria: '搜尋城市 · {city}',
    locateMe: '定位',
    locating: '定位中…',
    locatingShort: '定位中…',
    refreshForecastAria: '重新整理預報',
    lightThemeTitle: '淺色主題',
    darkThemeTitle: '深色主題',
    enableLightThemeAria: '切換至淺色主題',
    enableDarkThemeAria: '切換至深色主題',
    toggleThemeTitle: '切換主題',
    removeFavoriteAria: '從收藏移除 · {city}',
    addFavoriteAria: '加入收藏 · {city}',
  },

  // ===========================================================================
  // 單位與方位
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
    compass: ['北', '東北', '東', '東南', '南', '西南', '西', '西北'] as const,
  },

  // ===========================================================================
  // 日期、星期與日照時長
  // ===========================================================================
  dates: {
    // 0 = 星期日 .. 6 = 星期六（對應 Date.getDay() 順序）
    weekdaysShort: ['週日', '週一', '週二', '週三', '週四', '週五', '週六'] as const,
    weekdaysFull: [
      '星期日',
      '星期一',
      '星期二',
      '星期三',
      '星期四',
      '星期五',
      '星期六',
    ] as const,
    // 月曆欄位標題（週一至週日）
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
    durationHoursMin: '{h}小時{m}分',
    polarNight: '永夜',
    polarDay: '永晝',
    sunNeverRises: '太陽不升起',
    sunNeverSets: '太陽不落下',
    daysPlural: {
      one: '{n}天',
      few: '{n}天',
      many: '{n}天',
    },
  },

  // ===========================================================================
  // 時段
  // ===========================================================================
  dayParts: {
    morning: '早晨',
    day: '白天',
    evening: '傍晚',
    night: '夜間',
  },

  // ===========================================================================
  // 天氣現象描述（WMO 代碼）
  // ===========================================================================
  wmo: {
    0: { label: '晴朗', shortLabel: '晴' },
    1: { label: '大致晴朗', shortLabel: '少雲' },
    2: { label: '多雲', shortLabel: '多雲' },
    3: { label: '陰天', shortLabel: '陰' },
    45: { label: '有霧', shortLabel: '霧' },
    48: { label: '凍霧', shortLabel: '霧' },
    51: { label: '微毛毛雨', shortLabel: '毛毛雨' },
    53: { label: '毛毛雨', shortLabel: '毛毛雨' },
    55: { label: '濃密毛毛雨', shortLabel: '毛毛雨' },
    56: { label: '凍毛毛雨', shortLabel: '凍雨' },
    57: { label: '強凍毛毛雨', shortLabel: '凍雨' },
    61: { label: '小雨', shortLabel: '小雨' },
    63: { label: '降雨', shortLabel: '雨' },
    65: { label: '大雨', shortLabel: '大雨' },
    66: { label: '凍雨', shortLabel: '凍雨' },
    67: { label: '強凍雨', shortLabel: '凍雨' },
    71: { label: '小雪', shortLabel: '小雪' },
    73: { label: '降雪', shortLabel: '雪' },
    75: { label: '大雪', shortLabel: '暴雪' },
    77: { label: '雪粒', shortLabel: '雪' },
    80: { label: '短暫陣雨', shortLabel: '陣雨' },
    81: { label: '陣雨', shortLabel: '陣雨' },
    82: { label: '強陣雨', shortLabel: '豪雨' },
    85: { label: '陣雪', shortLabel: '雪' },
    86: { label: '強陣雪', shortLabel: '暴雪' },
    95: { label: '雷暴', shortLabel: '雷暴' },
    96: { label: '雷暴伴隨冰雹', shortLabel: '冰雹' },
    99: { label: '強雷暴伴隨冰雹', shortLabel: '冰雹' },
    fallback: { label: '多雲', shortLabel: '多雲' },
    noData: { label: '無資料', shortLabel: '—' },
  },

  // ===========================================================================
  // 空氣品質（AQI 與 PM2.5）
  // ===========================================================================
  aqi: {
    excellent: '優良',
    good: '良好',
    moderate: '普通',
    poor: '不佳',
    veryPoor: '極差',
    hazardous: '危害',
  },

  pm25Quality: {
    excellent: '優良',
    good: '良好',
    moderate: '普通',
    poor: '不佳',
    veryPoor: '極差',
    hazardous: '危害',
  },

  // ===========================================================================
  // 月相
  // ===========================================================================
  moon: {
    newMoon: '新月',
    waxingCrescent: '眉月',
    firstQuarter: '上弦月',
    waxingGibbous: '盈凸月',
    fullMoon: '滿月',
    waningGibbous: '虧凸月',
    lastQuarter: '下弦月',
    waningCrescent: '殘月',
  },

  // ===========================================================================
  // 首頁
  // ===========================================================================
  home: {
    feelsLike: '體感 {temp}',
    hourlyTitle: '逐時預報',
    hourlyAria: '逐時天氣預報',
    hourlyEarlier: '較早',
    hourlyLater: '較晚',
    wellnessTitle: '天氣與體感',
    uvLowLink: '目前紫外線低（{uv}）→',
    tenDayTitle: '未來10天',

    // 「天氣與體感」卡片
    windTitle: '風況',
    windDirEmpty: '風向 —',
    windGustsUpTo: ' · 陣風 {gust}',
    humidityTitle: '濕度',
    cloudCover: '雲量 {value}',
    cloudCoverEmpty: '雲量 —',
    pressureTitle: '氣壓',
    pressureLow: '偏低',
    pressureHigh: '偏高',
    pressureNormal: '正常',
    daylightTitle: '日照時長',
    uvTitle: '紫外線指數',
    uvMaxShort: '· 最高 {value}',
    airTitle: '空氣品質',
    waterTitle: '水溫',
    waterSubtitle: '表層水溫',
    moonTitle: '月相',

    // 首頁迷你地圖
    miniMapTitle: '降水地圖',
    miniMapLayerUnavailable: ' · 圖層無法使用',
    miniMapOpen: '查看',
    miniMapAria: '降水迷你地圖 · {city}，前往完整地圖',
    miniMapFallback: '迷你地圖暫時無法使用，請前往「地圖」查看',

    // 氣溫下方簡短提示（Hero）
    hints: {
      precipNouns: {
        thunder: { subject: '雷暴', verbStop: '減弱', verbStart: '預計會有' },
        heavySnow: { subject: '大雪', verbStop: '減弱', verbStart: '預計會有' },
        snow: { subject: '降雪', verbStop: '停止', verbStart: '預計會有' },
        freezingRain: { subject: '凍雨', verbStop: '停止', verbStart: '預計會有' },
        drizzle: { subject: '毛毛雨', verbStop: '停止', verbStart: '預計會有' },
        heavyRain: { subject: '大雨', verbStop: '減弱', verbStart: '預計會有' },
        rain: { subject: '降雨', verbStop: '停止', verbStart: '預計會有' },
        generic: { subject: '降水', verbStop: '停止', verbStart: '預計會有' },
      },
      soonMinutes: '約{mins}分鐘後',
      soonOneHour: '約1小時後',
      soonTwoHours: '約2小時後',
      soonHoursMin: '約{h}小時{rem}分鐘後',
      stopSoon: '{when}{subject}將{verbStop}',
      stopAt: '{time} 前{subject}將{verbStop}',
      continuesHours: '{subject}將在接下來幾小時持續',
      startSoon: '{when}{verbStart}{subject}',
      startAfter: '{time} 後{verbStart}{subject}',
      fogClearsAt: '{time} 前霧將消散',
      fogContinues: '接下來幾小時仍有霧',
      nightCooling: '清晨將降溫至 {temp}',
      dryUntilSunset: '日落前無降水',
      dryNextHours: '接下來幾小時無降水',
      currentPrecipPerHour: '降水量：{amount}/h',
      currentPrecipMins: '過去{mins}分鐘降水量：{amount}',
      currentPrecipHours: '過去{hours}小時降水量：{amount}',
      currentPrecip: '降水量：{amount}',
    },
  },

  // ===========================================================================
  // 每日詳情卡片（桌面版、行動版、日照弧線、懸浮卡片）
  // ===========================================================================
  dayCard: {
    colTime: '時段',
    colWeather: '天氣',
    colFeelsLike: '體感',
    colWind: '風速 ({unit})',
    colHumidity: '濕度',
    colPressure: '氣壓 ({unit})',
    colPrecip: '降水',
    gustsTitle: '陣風最高 {value} {unit}',
    sideUv: '紫外線指數',
    sideUvMax: '紫外線指數（最高）',
    sideAqi: '空氣品質 (AQI)',
    sideWaterTemp: '水溫',
    sideMoon: '月亮',
    sideMoonPhase: '月相',
    waterShort: '水溫 {temp}',
    uvShort: '紫外線 {value} · {level}',
    daylightLabel: '日照時長',
    sunrise: '日出',
    sunset: '日落',

    // 行動版每日詳情畫面
    mobileDateRailAria: '選擇預報日期',
    mobileTempTitle: '氣溫 ({unit})',
    mobileFeelsNote: '下方為體感溫度',
    mobilePrecipTitle: '降雨機率',
    mobileWindTitle: '風速 ({unit})',
    mobileGustsNote: '↑ 陣風風速',
    mobilePressureTitle: '氣壓 ({unit})',
    mobileHumidityTitle: '濕度',
    mobileUvTitle: '紫外線指數',
  },

  // ===========================================================================
  // 「30天」區塊
  // ===========================================================================
  thirtyDay: {
    title: '30天',
    legendForecastUntil: '預報至 {date}（{days}）',
    legendForecastGeneric: 'Open-Meteo 預報',
    legendClimate: '10年平均',
    archiveLoading: '正在載入10年歷史平均資料',
    archiveError: '歷史資料暫時無法使用。{error}',
    climateDivider: '{date} 起為10年歷史平均',
    cellSourceClimate: '10年平均',
    cellSourceForecast: '天氣預報',
    cellSourcePast: '過去日期',
    cellAriaDay: '{todayPrefix}{date}，{source}，白天 {dayTemp}，夜間 {nightTemp}',
    cellAriaEmpty: '{date}，無資料',
    sheetTitleForecast: '當日預報',
    sheetTitleClimate: '歷史平均',
    sheetTitlePast: '過去日期',
    sheetClimateNote:
      '根據 ERA5 過去 {years} 年的歷史氣候平均值整理，僅作過往統計參考，並非精確天氣預報。',
    sheetAction: '詳細資訊',
  },

  // ===========================================================================
  // 「紫外線」區塊
  // ===========================================================================
  uv: {
    title: '紫外線指數',
    daySelectorAria: '選擇紫外線預報日期',
    noDataTitle: '無紫外線指數資料',
    noDataDesc: '此城市的每日紫外線指數預報暫時無法使用。',
    dayNoDataTitle: '紫外線指數 · {day}',
    dayNoDataDesc: '所選日期沒有紫外線指數資料。',
    kickerCurrent: '今天 · 目前（{time}）',
    kickerDailyMax: '{day} · 當日最高',
    dailyMaxWithPeak: '當日最高 {uv} · 約 {time}',
    dailyMaxOnly: '當日最高 {uv}',
    peakAround: '高峰約在 {time}',
    hourlyTitle: '逐時預報',
    hourlyUnavailable: '無法取得逐時紫外線資料',
    hourlyPeakWithTier: '高峰約 {peakTime} · {tierTime} 起達「{level}」',
    hourlyLowAllDay: '全天低量級（0）',
    hourlyNoData: '所選日期無逐時資料。',
    legendNow: '現在',
    legendPeak: '高峰',
    barStatusNow: '目前',
    barStatusPeak: '當日高峰',
    barStatusUv: '紫外線 {uv}',
    barStatusNoData: '無資料',
    scaleTitle: '紫外線等級量表',
    modalLevelsAria: '紫外線指數等級',

    levels: {
      low: {
        label: '低量級',
        shortLabel: '低',
        advice: '無須特別防護，可安心在戶外活動。',
        protections: {
          glasses: '陽光刺眼時配戴太陽眼鏡',
        },
      },
      moderate: {
        label: '中量級',
        shortLabel: '中',
        advice: '白天建議待在陰涼處，並使用 SPF 30+ 防曬乳。',
        protections: {
          spf: 'SPF 30+',
          glasses: '太陽眼鏡',
          hat: '帽子',
        },
      },
      high: {
        label: '高量級',
        shortLabel: '高',
        advice: '請務必使用 SPF 50+ 防曬乳並配戴太陽眼鏡與帽子，11:00 至 16:00 避免直接日曬。',
        protections: {
          spf: 'SPF 50+',
          hat: '帽子',
          glasses: '太陽眼鏡',
          shade: '白天遮蔭',
        },
      },
      'very-high': {
        label: '過量級',
        shortLabel: '過量',
        advice: '曝曬 15–25 分鐘即可能曬傷，請做好完整防曬並盡量待在陰涼處。',
        protections: {
          spf: 'SPF 50+',
          hat: '帽子',
          glasses: '太陽眼鏡',
          clothes: '長袖防曬衣物',
          shade: '待在室內 / 陰涼處',
        },
      },
      extreme: {
        label: '危險級',
        shortLabel: '危險',
        advice: '直接曝曬於陽光下相當危險，白天建議盡量留在室內。',
        protections: {
          shade: '留在室內',
          spf: 'SPF 50+',
          clothes: '長袖防曬衣物',
          hat: '帽子',
          glasses: '太陽眼鏡',
        },
      },
    },
  },

  // ===========================================================================
  // 天氣地圖
  // ===========================================================================
  map: {
    layers: {
      precipitation: '降水',
      temperature: '氣溫',
      wind: '風速',
      pressure: '氣壓',
      snow_depth: '積雪深度',
      air_quality: '空氣 (PM2.5)',
    },
    layersAria: '地圖圖層',
    controlsAria: '地圖控制項',
    zoomIn: '放大',
    zoomOut: '縮小',
    recenterCity: '回到目前位置',
    pause: '暫停',
    play: '播放',
    prevStep: '上一個時段',
    nextStep: '下一個時段',
    timelineAria: '地圖時間軸',
    closeProbeAria: '關閉提示',
    mobileScaleAria: '圖例：{layer}，{unit}',
    allLayersDisabled: '所有地圖圖層皆已關閉，請在「設定」中開啟所需圖層',
    layerUnsupported: '目前的氣象模型不支援所選圖層',
    loadingLayer: '正在載入圖層…',
    loadingLayerShown: '（目前顯示 {layer}，{time}）',
    loadingLayers: '正在載入圖層…',
    modelPrefix: '模型：',
    unavailableTitle: '地圖無法使用',
    unavailableFallbackNote: '應用程式的其他功能仍可正常運作。',
    webglError: '地圖無法使用（WebGL2）：{message}',
    webglGenericError: '無法初始化 WebGL2 地圖',
    basemapError: '無法載入地圖底圖',
    layerAttachError: '無法載入地圖圖層',
    layerLoadError: '天氣圖層載入失敗',
    layerUpdateError: '天氣圖層更新失敗',
    manifestError: '無法載入 Open-Meteo 天氣地圖資訊清單',
    invalidManifestError: '無效的模型資訊清單：{modelId}',
  },

  // ===========================================================================
  // 城市搜尋與收藏（視窗）
  // ===========================================================================
  search: {
    modalTitle: '城市',
    inputPlaceholder: '搜尋城市',
    inputAria: '搜尋城市',
    clearAria: '清除搜尋',
    searching: '正在搜尋城市…',
    searchingShort: '搜尋中…',
    empty: '找不到符合的結果',
    emptyFavorites: '尚無收藏的城市',
    favoritesLabel: '收藏',
    resultsAria: '搜尋結果',
    removeCityFavoriteAria: '將 {city} 從收藏移除',
    addCityFavoriteAria: '將 {city} 加入收藏',
    removeFavoriteTitle: '從收藏移除',
    addFavoriteTitle: '加入收藏',
  },

  // ===========================================================================
  // 首次啟動（選擇城市）
  // ===========================================================================
  onboarding: {
    themeLight: '淺色',
    themeDark: '深色',
    languageAria: '介面語言',
    title: '選擇您的所在地區',
    subtitle: '選擇要查看天氣預報的地區，之後可隨時變更。',
    placeholder: '例如：台北、東京、倫敦…',
    locateButton: '偵測我的位置',
    locatingButton: '正在定位…',
    geoError: '無法取得位置資訊，請透過搜尋選擇地區',
    popularLabel: '熱門城市',
  },

  // ===========================================================================
  // 設定
  // ===========================================================================
  settings: {
    title: '設定',
    reset: '重設',
    appearanceTitle: '外觀與資料',
    languageLabel: '語言',
    themeSystem: '跟隨系統',
    themeLight: '淺色',
    themeDark: '深色',
    refreshLabel: '更新天氣預報',
    refreshButton: '重新整理',
    refreshingButton: '更新中…',
    updatedAt: '上次更新：{time}',
    updatedLoaded: '資料已載入',
    updatedNever: '尚未更新',
    cachedCopyAt: '已儲存的複本（{time}）',
    cachedCopy: '目前顯示已儲存的資料',
    refreshErrorWithCache: '無法更新天氣預報。{error} 目前顯示先前載入的資料。',
    refreshErrorNoCache: '無法載入天氣預報。{error}',
    offlineCachedBanner: '無法連線至天氣服務，目前顯示已儲存的資料{atTime}。',
    offlineCachedAt: '（{time}）',

    unitsTitle: '單位',
    unitTemp: '溫度',
    unitWind: '風速',
    unitPressure: '氣壓',

    groupTabsTitle: '導覽分頁',
    groupTabsSub: '可隱藏選單中不需要的分頁',
    groupMapLayersTitle: '地圖圖層',
    groupMapLayersSub: '選擇要在「地圖」分頁中顯示的天氣圖層',
    groupMapControlsTitle: '地圖選項',
    groupMapControlsSub: '依照使用習慣自訂地圖介面',
    groupHomeTitle: '首頁區塊',
    groupHomeSub: '自由組合您的首頁畫面',
    groupMetricsTitle: '氣象指標',
    groupMetricsSub: '套用至所有表格、卡片與提示',
    groupExtraTitle: '其他選項',

    miniMapPlacementLabel: '迷你地圖位置',
    miniMapBelowHourly: '「逐時預報」下方',
    miniMapBelowHero: '目前天氣下方',
    miniMapAuto: '自動',
    miniMapAutoDesc:
      '未來2小時內預計有降水時，地圖會顯示在目前天氣下方；其餘時間顯示在逐時預報下方。',

    resetModalTitle: '要重設設定嗎？',
    resetModalText: '外觀、單位與首頁模組將恢復為預設值，收藏的城市將會保留。',

    toggles: {
      tabMap: {
        label: '「地圖」分頁',
        desc: 'Open-Meteo 互動式天氣地圖',
      },
      tabThirtyDay: {
        label: '「30天」分頁',
        desc: '可挑選特定日期的月曆檢視',
      },
      tabUv: {
        label: '「紫外線」分頁',
        desc: '防護圖示、逐時長條圖與等級量表',
      },
      mapLayerPrecipitation: {
        label: '降水',
        desc: '雨雪強度（mm/h）',
      },
      mapLayerTemperature: {
        label: '氣溫',
        desc: '離地 2 公尺處的空氣溫度',
      },
      mapLayerWind: {
        label: '風速',
        desc: '風速與粒子動態流場',
      },
      mapLayerPressure: {
        label: '氣壓',
        desc: '海平面氣壓與等壓線',
      },
      mapLayerSnowDepth: {
        label: '積雪深度',
        desc: '積雪厚度（cm）',
      },
      mapLayerAirQuality: {
        label: '空氣 (PM2.5)',
        desc: '細懸浮微粒空氣污染分布',
      },
      mapZoomButtons: {
        label: '地圖縮放按鈕',
        desc: '在地圖上顯示 + 與 − 按鈕，手勢與滾輪縮放不受影響',
      },
      mapLeftHand: {
        label: '左手模式',
        desc: '將「地圖」區塊的按鈕左右鏡像切換',
      },
      homeHourly: {
        label: '逐時預報',
        desc: '未來 24 小時的天氣變化',
      },
      homeMiniMap: {
        label: '降水地圖',
        desc: '目前城市上空的即時降水圖層',
      },
      homeWellness: {
        label: '天氣與體感',
        desc: '顯示多項氣象指標的概覽卡片',
      },
      homeTenDayChart: {
        label: '10天趨勢圖',
        desc: '未來 10 天的氣溫變化曲線',
      },
      homeDayCards: {
        label: '每日詳細預報',
        desc: '依日期排列的詳細氣象卡片',
      },
      showDescription: {
        label: '天氣文字描述',
        desc: '例如：「陰天」、「小雪」',
      },
      showFeelsLike: {
        label: '體感溫度',
        desc: '人體實際感受的溫度',
      },
      showWind: {
        label: '風速與風向',
        desc: '顯示風速與來風方向',
      },
      showWindGusts: {
        label: '陣風',
        desc: '當陣風明顯高於平均風速時顯示',
      },
      showHumidity: {
        label: '濕度',
        desc: '空氣相對濕度',
      },
      showPressure: {
        label: '氣壓',
        desc: '依所選單位顯示（mmHg / hPa）',
      },
      showPrecipitation: {
        label: '降水（mm / %）',
        desc: '降水量與降雨機率',
      },
      showDaylight: {
        label: '日照時長',
        desc: '日出、日落時間與白晝長度',
      },
      showUvIndex: {
        label: '紫外線指數',
        desc: '太陽紫外線輻射強度',
      },
      showAirQuality: {
        label: '空氣品質 (AQI)',
        desc: '空氣細懸浮微粒污染指標',
      },
      showWaterTemp: {
        label: '水溫',
        desc: '僅於沿海城市顯示',
      },
      showMoonPhase: {
        label: '月相',
        desc: '當日月亮盈虧外觀',
      },
      hideUvOnHomeWhenLow: {
        label: '紫外線 ≤ 2 時隱藏',
        desc: '紫外線升高時卡片會自動顯示於首頁',
      },
      enableGeolocation: {
        label: '顯示「定位」按鈕',
        desc: '僅在點擊按鈕時才會請求您的位置',
      },
      weatherAnimations: {
        label: '天氣動畫效果',
        desc: '主卡片背景的水面微光與降水動態',
      },
    },
  },

  // ===========================================================================
  // 通知、橫幅與載入畫面
  // ===========================================================================
  notices: {
    storageSettingsFull: '無法儲存設定，本機儲存空間已滿。',
    storageFavoritesFull: '無法儲存收藏城市，本機儲存空間已滿。',
    storageActiveCityFull: '無法儲存目前選擇的城市，本機儲存空間已滿。',
    geoUnavailable: '無法使用定位功能',
    geoPermissionDenied: '未授權存取位置資訊',
    geoTimeout: '無法在時限內取得位置資訊',
    geoFailed: '無法取得目前位置',
    forecastLoadErrorTitle: '無法載入預報：{city}',
    forecastLoading: '正在載入預報：{city}…',
  },

  // ===========================================================================
  // 網路與服務錯誤
  // ===========================================================================
  errors: {
    rateLimited: '請求次數過多，請一分鐘後再試。',
    server5xxSearch: '搜尋服務暫時無法使用（錯誤 {code}）。',
    server5xxArchive: '歷史資料服務暫時無法使用（錯誤 {code}）。',
    server5xxForecast: '天氣服務暫時無法使用（錯誤 {code}）。',
    httpGeneric: '服務回傳錯誤（{code}）。',
    offline: '沒有網路連線。',
    networkSearch: '無法連線至搜尋服務，請檢查網路連線。',
    networkArchive: '無法連線至歷史資料服務。',
    networkMap: '無法連線至地圖服務。',
    networkForecast: '無法連線至天氣服務，請檢查網路連線。',
    timeout: '服務回應逾時，請再試一次。',
    parseError: '收到的資料格式有誤。',
    genericSearch: '搜尋失敗，請再試一次。',
    genericArchive: '無法載入歷史資料。',
    genericMap: '無法載入地圖資料。',
    genericForecast: '無法載入天氣預報，請再試一次。',
  },
};
