import type { TranslationDict } from './types';

/**
 * Weatherly 日本語UI辞書。
 *
 * アプリ内のすべてのユーザー向けテキストをこのファイルに集約しています。
 * {city}、{temp}、{time} などの波括弧はプレースホルダーのため、変数名は変更しないでください。
 */

export const ja: TranslationDict = {
  locale: 'ja-JP',
  decimalSep: '.',

  // ===========================================================================
  // 共通ボタン・短いラベル
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: '閉じる',
    cancel: 'キャンセル',
    retry: '再試行',
    hide: '非表示',
    add: '追加',
    moreDetails: '詳細',
    myLocation: '現在地',
    noData: 'データなし',
    now: '現在',
    today: '今日',
    tomorrow: '明日',
    yesterday: '昨日',
    day: '日中',
    night: '夜間',
    pastDay: '過去の日',
    pastDayBadge: '過去の日',
    factBadge: '実況',
    factBadgeLower: '実況',
    avgShort: '平均',
    avgForYears: '過去{years}年平均',
    avgForYearsLower: '過去{years}年平均',
  },

  // ===========================================================================
  // ナビゲーション・上部バー
  // ===========================================================================
  nav: {
    navigationAria: 'ナビゲーション',
    sectionsAria: 'セクション',
    mobileNavigationAria: 'モバイルナビゲーション',
    brandToHomeAria: 'Weatherly — ホームへ',
    toHomeAria: 'ホームへ',
    home: 'ホーム',
    map: '地図',
    thirtyDay: '30日間',
    uv: 'UV指数',
    settings: '設定',
    favorites: 'お気に入り',
    searchCityAria: '都市を検索 · {city}',
    locateMe: '現在地',
    locating: '取得中…',
    locatingShort: '取得中…',
    refreshForecastAria: '予報を更新',
    lightThemeTitle: 'ライトテーマ',
    darkThemeTitle: 'ダークテーマ',
    enableLightThemeAria: 'ライトテーマに切り替え',
    enableDarkThemeAria: 'ダークテーマに切り替え',
    toggleThemeTitle: 'テーマを切り替え',
    removeFavoriteAria: 'お気に入りから削除 · {city}',
    addFavoriteAria: 'お気に入りに追加 · {city}',
  },

  // ===========================================================================
  // 単位・方位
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
    compass: ['北', '北東', '東', '南東', '南', '南西', '西', '北西'] as const,
  },

  // ===========================================================================
  // 日付・曜日・日照時間
  // ===========================================================================
  dates: {
    // 0 = 日曜日 .. 6 = 土曜日（Date.getDay() の順序）
    weekdaysShort: ['日', '月', '火', '水', '木', '金', '土'] as const,
    weekdaysFull: [
      '日曜日',
      '月曜日',
      '火曜日',
      '水曜日',
      '木曜日',
      '金曜日',
      '土曜日',
    ] as const,
    // カレンダー列見出し（月〜日）
    weekdaysCalendar: ['月', '火', '水', '木', '金', '土', '日'] as const,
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
    dayWithWeekday: '{dayMonth}（{wd}）',
    relativeDay: '{day}日({wd})',
    durationHoursMin: '{h}時間{m}分',
    polarNight: '極夜',
    polarDay: '白夜',
    sunNeverRises: '太陽は昇りません',
    sunNeverSets: '太陽は沈みません',
    daysPlural: {
      one: '{n}日間',
      few: '{n}日間',
      many: '{n}日間',
    },
  },

  // ===========================================================================
  // 時間帯
  // ===========================================================================
  dayParts: {
    morning: '朝',
    day: '昼',
    evening: '夕方',
    night: '夜',
  },

  // ===========================================================================
  // 天気現象の説明（WMOコード）
  // ===========================================================================
  wmo: {
    0: { label: '快晴', shortLabel: '晴れ' },
    1: { label: 'おおむね晴れ', shortLabel: '晴れ' },
    2: { label: '晴れ時々曇り', shortLabel: '曇り' },
    3: { label: '曇り', shortLabel: '曇り' },
    45: { label: '霧', shortLabel: '霧' },
    48: { label: '着氷性の霧', shortLabel: '霧' },
    51: { label: '弱い霧雨', shortLabel: '霧雨' },
    53: { label: '霧雨', shortLabel: '霧雨' },
    55: { label: '強い霧雨', shortLabel: '霧雨' },
    56: { label: '着氷性の霧雨', shortLabel: '着氷' },
    57: { label: '強い着氷性の霧雨', shortLabel: '着氷' },
    61: { label: '弱い雨', shortLabel: '小雨' },
    63: { label: '雨', shortLabel: '雨' },
    65: { label: '強い雨', shortLabel: '大雨' },
    66: { label: '着氷性の雨', shortLabel: '凍雨' },
    67: { label: '強い着氷性の雨', shortLabel: '凍雨' },
    71: { label: '弱い雪', shortLabel: '小雪' },
    73: { label: '雪', shortLabel: '雪' },
    75: { label: '強い雪', shortLabel: '大雪' },
    77: { label: '霧雪', shortLabel: '雪' },
    80: { label: '弱いにわか雨', shortLabel: '小雨' },
    81: { label: 'にわか雨', shortLabel: 'にわか雨' },
    82: { label: '強いにわか雨', shortLabel: '大雨' },
    85: { label: 'にわか雪', shortLabel: '雪' },
    86: { label: '強いにわか雪', shortLabel: '大雪' },
    95: { label: '雷雨', shortLabel: '雷雨' },
    96: { label: 'ひょうを伴う雷雨', shortLabel: 'ひょう' },
    99: { label: '激しいひょうを伴う雷雨', shortLabel: 'ひょう' },
    fallback: { label: '晴れ時々曇り', shortLabel: '曇り' },
    noData: { label: 'データなし', shortLabel: '—' },
  },

  // ===========================================================================
  // 空気質（AQI・PM2.5）
  // ===========================================================================
  aqi: {
    excellent: '非常に良好',
    good: '良好',
    moderate: '普通',
    poor: 'やや悪い',
    veryPoor: '悪い',
    hazardous: '危険',
  },

  pm25Quality: {
    excellent: '非常に良好',
    good: '良好',
    moderate: '普通',
    poor: 'やや悪い',
    veryPoor: '悪い',
    hazardous: '危険',
  },

  // ===========================================================================
  // 月齢・月相
  // ===========================================================================
  moon: {
    newMoon: '新月',
    waxingCrescent: '三日月',
    firstQuarter: '上弦の月',
    waxingGibbous: '満ちていく月',
    fullMoon: '満月',
    waningGibbous: '欠けていく月',
    lastQuarter: '下弦の月',
    waningCrescent: '有明の月',
  },

  // ===========================================================================
  // ホーム画面
  // ===========================================================================
  home: {
    feelsLike: '体感 {temp}',
    hourlyTitle: '時間ごと',
    hourlyAria: '時間ごとの予報',
    hourlyEarlier: '前へ',
    hourlyLater: '次へ',
    wellnessTitle: '天気と体感',
    uvLowLink: '現在のUV指数は低め（{uv}）→',
    tenDayTitle: '10日間の予報',

    // 「天気と体感」カード
    windTitle: '風',
    windDirEmpty: '風向 —',
    windGustsUpTo: ' · 突風 {gust}',
    humidityTitle: '湿度',
    cloudCover: '雲量 {value}',
    cloudCoverEmpty: '雲量 —',
    pressureTitle: '気圧',
    pressureLow: '低め',
    pressureHigh: '高め',
    pressureNormal: '標準',
    daylightTitle: '日照時間',
    uvTitle: 'UV指数',
    uvMaxShort: '· 最大 {value}',
    airTitle: '空気質',
    waterTitle: '水温',
    waterSubtitle: '海面水温',
    moonTitle: '月相',

    // ホームのミニ地図
    miniMapTitle: '降水マップ',
    miniMapLayerUnavailable: ' · レイヤー利用不可',
    miniMapOpen: '開く',
    miniMapAria: '降水ミニマップ · {city}。地図画面を開く',
    miniMapFallback: 'ミニマップは一時的に利用できません。「地図」からご確認ください',

    // 気温下の短いヒント（Hero）
    hints: {
      precipNouns: {
        thunder: { subject: '雷雨', verbStop: '収まります', verbStart: '予想されます' },
        heavySnow: { subject: '大雪', verbStop: '弱まります', verbStart: '予想されます' },
        snow: { subject: '雪', verbStop: 'やみます', verbStart: '予想されます' },
        freezingRain: { subject: '凍雨', verbStop: 'やみます', verbStart: '予想されます' },
        drizzle: { subject: '霧雨', verbStop: 'やみます', verbStart: '予想されます' },
        heavyRain: { subject: '大雨', verbStop: '弱まります', verbStart: '予想されます' },
        rain: { subject: '雨', verbStop: 'やみます', verbStart: '予想されます' },
        generic: { subject: '降水', verbStop: '収まります', verbStart: '予想されます' },
      },
      soonMinutes: '約{mins}分後',
      soonOneHour: '約1時間後',
      soonTwoHours: '約2時間後',
      soonHoursMin: '約{h}時間{rem}分後',
      stopSoon: '{when}に{subject}は{verbStop}',
      stopAt: '{time}ごろまでに{subject}は{verbStop}',
      continuesHours: '{subject}はこの先数時間続きます',
      startSoon: '{when}に{subject}が{verbStart}',
      startAfter: '{time}以降に{subject}が{verbStart}',
      fogClearsAt: '{time}ごろまでに霧は晴れます',
      fogContinues: '霧はこの先数時間続きます',
      nightCooling: '朝までに{temp}まで冷え込みます',
      dryUntilSunset: '日没まで降水はありません',
      dryNextHours: 'この先数時間は降水がありません',
      currentPrecipPerHour: '降水量：{amount}/h',
      currentPrecipMins: '{mins}分間の降水量：{amount}',
      currentPrecipHours: '{hours}時間の降水量：{amount}',
      currentPrecip: '降水量：{amount}',
    },
  },

  // ===========================================================================
  // 日別カード（デスクトップ・モバイル・日照アーク・ポップオーバー）
  // ===========================================================================
  dayCard: {
    colTime: '時間帯',
    colWeather: '天気',
    colFeelsLike: '体感',
    colWind: '風 ({unit})',
    colHumidity: '湿度',
    colPressure: '気圧 ({unit})',
    colPrecip: '降水',
    gustsTitle: '最大瞬間風速 {value} {unit}',
    sideUv: 'UV指数',
    sideUvMax: 'UV指数（最大）',
    sideAqi: '空気質 (AQI)',
    sideWaterTemp: '水温',
    sideMoon: '月',
    sideMoonPhase: '月相',
    waterShort: '水温 {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: '日照時間',
    sunrise: '日の出',
    sunset: '日の入り',

    // モバイル詳細ビュー
    mobileDateRailAria: '予報日を選択',
    mobileTempTitle: '気温 ({unit})',
    mobileFeelsNote: '下段は体感温度',
    mobilePrecipTitle: '降水確率',
    mobileWindTitle: '風速 ({unit})',
    mobileGustsNote: '↑ 突風',
    mobilePressureTitle: '気圧 ({unit})',
    mobileHumidityTitle: '湿度',
    mobileUvTitle: 'UV指数',
  },

  // ===========================================================================
  // 「30日間」セクション
  // ===========================================================================
  thirtyDay: {
    title: '30日間',
    legendForecastUntil: '{date}までの予報（{days}）',
    legendForecastGeneric: 'Open-Meteo 予報',
    legendClimate: '過去10年平均',
    archiveLoading: '過去10年の平均データを読み込み中です',
    archiveError: '過去データを一時的に利用できません。{error}',
    climateDivider: '{date}以降は過去10年平均',
    cellSourceClimate: '過去10年平均',
    cellSourceForecast: '予報',
    cellSourcePast: '過去の日',
    cellAriaDay: '{todayPrefix}{date}、{source}、日中 {dayTemp}、夜間 {nightTemp}',
    cellAriaEmpty: '{date}、データなし',
    sheetTitleForecast: '日別の予報',
    sheetTitleClimate: '過去の平均値',
    sheetTitlePast: '過去の日',
    sheetClimateNote:
      'ERA5の過去{years}年分のデータから算出した気候平均です。過去の統計であり、正確な予報ではありません。',
    sheetAction: '詳しく見る',
  },

  // ===========================================================================
  // 「UV指数」セクション
  // ===========================================================================
  uv: {
    title: 'UV指数',
    daySelectorAria: 'UV指数の日付を選択',
    noDataTitle: 'UV指数データがありません',
    noDataDesc: 'この都市の日別UV指数予報は一時的に利用できません。',
    dayNoDataTitle: 'UV指数 · {day}',
    dayNoDataDesc: '選択した日のUV指数データはありません。',
    kickerCurrent: '今日 · 現在（{time}）',
    kickerDailyMax: '{day} · 1日の最大値',
    dailyMaxWithPeak: '1日の最大 {uv} · {time}ごろ',
    dailyMaxOnly: '1日の最大 {uv}',
    peakAround: 'ピークは{time}ごろ',
    hourlyTitle: '時間ごと',
    hourlyUnavailable: '時間ごとのUV指数データは利用できません',
    hourlyPeakWithTier: 'ピークは{peakTime}ごろ · {tierTime}から「{level}」',
    hourlyLowAllDay: '終日低め（0）',
    hourlyNoData: '選択した日の時間ごとのデータはありません。',
    legendNow: '現在',
    legendPeak: 'ピーク',
    barStatusNow: '現在',
    barStatusPeak: 'ピーク',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'データなし',
    scaleTitle: 'UV指数の目安',
    modalLevelsAria: 'UV指数のレベル一覧',

    levels: {
      low: {
        label: '弱い',
        shortLabel: '弱い',
        advice: '特別な対策は不要です。安心して屋外で過ごせます。',
        protections: {
          glasses: '日差しが強い時はサングラス',
        },
      },
      moderate: {
        label: '中程度',
        shortLabel: '中程度',
        advice: '日中は日陰を活用し、SPF 30+の日焼け止めをおすすめします。',
        protections: {
          spf: 'SPF 30+',
          glasses: 'サングラス',
          hat: '帽子',
        },
      },
      high: {
        label: '強い',
        shortLabel: '強い',
        advice:
          'SPF 50+の日焼け止め、サングラス、帽子を着用し、11:00〜16:00の直射日光は避けましょう。',
        protections: {
          spf: 'SPF 50+',
          hat: '帽子',
          glasses: 'サングラス',
          shade: '日中は日陰へ',
        },
      },
      'very-high': {
        label: '非常に強い',
        shortLabel: '非常に強い',
        advice: '15〜25分で日焼けする恐れがあります。十分な紫外線対策と日陰での行動を心がけてください。',
        protections: {
          spf: 'SPF 50+',
          hat: '帽子',
          glasses: 'サングラス',
          clothes: '長袖・UV対策衣類',
          shade: '室内・日陰',
        },
      },
      extreme: {
        label: '極端に強い',
        shortLabel: '極端',
        advice: '直射日光を浴びるのは危険です。日中はなるべく室内でお過ごしください。',
        protections: {
          shade: '室内で過ごす',
          spf: 'SPF 50+',
          clothes: '長袖・UV対策衣類',
          hat: '帽子',
          glasses: 'サングラス',
        },
      },
    },
  },

  // ===========================================================================
  // 天気マップ
  // ===========================================================================
  map: {
    layers: {
      precipitation: '降水',
      temperature: '気温',
      wind: '風',
      pressure: '気圧',
      snow_depth: '積雪深',
      air_quality: '空気質 (PM2.5)',
    },
    layersAria: '地図レイヤー',
    controlsAria: '地図操作',
    zoomIn: '拡大',
    zoomOut: '縮小',
    recenterCity: '現在の都市へ戻る',
    pause: '一時停止',
    play: '再生',
    prevStep: '前の時刻',
    nextStep: '次の時刻',
    timelineAria: '地図のタイムライン',
    closeProbeAria: 'ヒントを閉じる',
    mobileScaleAria: '凡例：{layer}（{unit}）',
    allLayersDisabled: '地図レイヤーがすべてオフです。「設定」から必要なレイヤーを有効にしてください',
    layerUnsupported: '選択したレイヤーはこのモデルでは利用できません',
    loadingLayer: 'レイヤーを読み込み中…',
    loadingLayerShown: '（表示中：{layer}、{time}）',
    loadingLayers: 'レイヤーを読み込み中…',
    modelPrefix: 'モデル：',
    unavailableTitle: '地図を表示できません',
    unavailableFallbackNote: 'アプリの他の機能は引き続きご利用いただけます。',
    webglError: '地図を利用できません（WebGL2）：{message}',
    webglGenericError: 'WebGL2地図を初期化できませんでした',
    basemapError: 'ベースマップを読み込めませんでした',
    layerAttachError: '地図レイヤーを読み込めませんでした',
    layerLoadError: '天気レイヤーの読み込みに失敗しました',
    layerUpdateError: '天気レイヤーの更新に失敗しました',
    manifestError: 'Open-Meteo 天気マップのマニフェストを読み込めませんでした',
    invalidManifestError: '無効なマニフェストです：{modelId}',
  },

  // ===========================================================================
  // 都市検索・お気に入り（モーダル）
  // ===========================================================================
  search: {
    modalTitle: '都市',
    inputPlaceholder: '都市を検索',
    inputAria: '都市を検索',
    clearAria: '検索をクリア',
    searching: '都市を検索中…',
    searchingShort: '検索中…',
    empty: '該当する都市が見つかりません',
    emptyFavorites: 'お気に入りの都市はまだありません',
    favoritesLabel: 'お気に入り',
    resultsAria: '検索結果',
    removeCityFavoriteAria: '{city}をお気に入りから削除',
    addCityFavoriteAria: '{city}をお気に入りに追加',
    removeFavoriteTitle: 'お気に入りから削除',
    addFavoriteTitle: 'お気に入りに追加',
  },

  // ===========================================================================
  // 初回起動（都市の選択）
  // ===========================================================================
  onboarding: {
    themeLight: 'ライト',
    themeDark: 'ダーク',
    languageAria: '表示言語',
    title: 'お住まいの地域を選択',
    subtitle: '天気予報を表示する地域を選んでください。あとからいつでも変更できます。',
    placeholder: '例：東京、ロンドン、ニューヨーク…',
    locateButton: '現在地を取得',
    locatingButton: '現在地を取得中…',
    geoError: '位置情報を取得できませんでした。検索から地域を選択してください',
    popularLabel: '人気の都市',
  },

  // ===========================================================================
  // 設定
  // ===========================================================================
  settings: {
    title: '設定',
    reset: 'リセット',
    appearanceTitle: '外観とデータ',
    languageLabel: '言語',
    themeSystem: 'システム',
    themeLight: 'ライト',
    themeDark: 'ダーク',
    refreshLabel: '予報の更新',
    refreshButton: '更新',
    refreshingButton: '更新中…',
    updatedAt: '最終更新：{time}',
    updatedLoaded: '読み込み済み',
    updatedNever: '未更新',
    cachedCopyAt: '保存済みデータ（{time}）',
    cachedCopy: '保存済みデータを表示中',
    refreshErrorWithCache:
      '予報を更新できませんでした。{error} 以前に取得したデータを表示しています。',
    refreshErrorNoCache: '予報を読み込めませんでした。{error}',
    offlineCachedBanner:
      '気象サービスに接続できません。保存済みのデータ{atTime}を表示しています。',
    offlineCachedAt: '（{time}時点）',

    unitsTitle: '単位',
    unitTemp: '気温',
    unitWind: '風速',
    unitPressure: '気圧',

    groupTabsTitle: 'ナビゲーション',
    groupTabsSub: '不要なタブをメニューから非表示にできます',
    groupMapLayersTitle: '地図レイヤー',
    groupMapLayersSub: '「地図」に表示する天気レイヤーを選べます',
    groupMapControlsTitle: '地図オプション',
    groupMapControlsSub: '使いやすいように地図の操作を調整できます',
    groupHomeTitle: 'ホーム画面',
    groupHomeSub: 'ホーム画面に表示する項目をカスタマイズできます',
    groupMetricsTitle: '表示項目',
    groupMetricsSub: '表・カード・ヒントのすべてに即時反映されます',
    groupExtraTitle: 'その他',

    miniMapPlacementLabel: 'ミニマップの表示位置',
    miniMapBelowHourly: '「時間ごと」の下',
    miniMapBelowHero: '現在の天気の下',
    miniMapAuto: '自動',
    miniMapAutoDesc:
      '2時間以内に降水が予想される場合は現在の天気の下に、それ以外は時間ごとの予報の下に表示します。',

    resetModalTitle: '設定をリセットしますか？',
    resetModalText:
      '外観、単位、表示ウィジェットが初期設定に戻ります。お気に入りの都市は保持されます。',

    toggles: {
      tabMap: {
        label: '「地図」タブ',
        desc: 'Open-Meteo のインタラクティブ天気マップ',
      },
      tabThirtyDay: {
        label: '「30日間」タブ',
        desc: '日付を選んで確認できるカレンダー表示',
      },
      tabUv: {
        label: '「UV指数」タブ',
        desc: 'イラスト案内、時間別グラフ、レベル表',
      },
      mapLayerPrecipitation: {
        label: '降水',
        desc: '雨や雪の強さ（mm/h）',
      },
      mapLayerTemperature: {
        label: '気温',
        desc: '地上2mの気温',
      },
      mapLayerWind: {
        label: '風',
        desc: '風速と気流パーティクルアニメーション',
      },
      mapLayerPressure: {
        label: '気圧',
        desc: '海面気圧と等圧線',
      },
      mapLayerSnowDepth: {
        label: '積雪深',
        desc: '積雪の深さ（cm）',
      },
      mapLayerAirQuality: {
        label: '空気質 (PM2.5)',
        desc: '微小粒子状物質による大気汚染',
      },
      mapZoomButtons: {
        label: '地図のズームボタン',
        desc: '地図上に + / − ボタンを表示（ピンチやホイール操作は常に有効）',
      },
      mapLeftHand: {
        label: '左手モード',
        desc: '「地図」画面のボタン配置を左右反転します',
      },
      homeHourly: {
        label: '時間ごとの予報',
        desc: 'この先24時間の推移',
      },
      homeMiniMap: {
        label: '降水マップ',
        desc: '現在の都市周辺のリアルタイム降水レイヤー',
      },
      homeWellness: {
        label: '天気と体感',
        desc: '各種気象指標のサマリーカード',
      },
      homeTenDayChart: {
        label: '10日間グラフ',
        desc: '10日間の気温推移チャート',
      },
      homeDayCards: {
        label: '日別の詳細予報',
        desc: '各日の詳しい気象データカード一覧',
      },
      showDescription: {
        label: '天気のテキスト表示',
        desc: '例：「曇り」「弱い雪」',
      },
      showFeelsLike: {
        label: '体感温度',
        desc: '実際に肌で感じる温度の目安',
      },
      showWind: {
        label: '風速と風向',
        desc: '風の強さと吹いてくる方向を表示します',
      },
      showWindGusts: {
        label: '突風',
        desc: '平均風速を大きく上回る突風がある場合に表示します',
      },
      showHumidity: {
        label: '湿度',
        desc: '相対湿度',
      },
      showPressure: {
        label: '気圧',
        desc: '選択中の単位で表示（mmHg / hPa）',
      },
      showPrecipitation: {
        label: '降水（mm / %）',
        desc: '降水量と降水確率',
      },
      showDaylight: {
        label: '日照時間',
        desc: '日の出・日の入り時刻と昼の長さ',
      },
      showUvIndex: {
        label: 'UV指数',
        desc: '紫外線の強さ',
      },
      showAirQuality: {
        label: '空気質 (AQI)',
        desc: '微小粒子による大気汚染指数',
      },
      showWaterTemp: {
        label: '水温',
        desc: '内陸の都市では表示されません',
      },
      showMoonPhase: {
        label: '月相',
        desc: 'その日の月の満ち欠け',
      },
      hideUvOnHomeWhenLow: {
        label: 'UV ≤ 2 のときは非表示',
        desc: 'UV指数が高くなると自動でホームに表示されます',
      },
      enableGeolocation: {
        label: '「現在地」ボタンを表示',
        desc: 'ボタンを押したときだけ位置情報を取得します',
      },
      weatherAnimations: {
        label: '天気アニメーション',
        desc: 'メインカード背景の水面のきらめきや降水の動き',
      },
    },
  },

  // ===========================================================================
  // 通知・バナー・読み込み画面
  // ===========================================================================
  notices: {
    storageSettingsFull: '設定を保存できませんでした。ローカルストレージの容量が不足しています。',
    storageFavoritesFull:
      'お気に入りの都市を保存できませんでした。ローカルストレージの容量が不足しています。',
    storageActiveCityFull:
      '選択中の都市を保存できませんでした。ローカルストレージの容量が不足しています。',
    geoUnavailable: '位置情報機能を利用できません',
    geoPermissionDenied: '位置情報へのアクセスが許可されていません',
    geoTimeout: '位置情報の取得がタイムアウトしました',
    geoFailed: '現在地を特定できませんでした',
    forecastLoadErrorTitle: '予報を読み込めませんでした：{city}',
    forecastLoading: '予報を読み込み中：{city}…',
  },

  // ===========================================================================
  // ネットワーク・サービスエラー
  // ===========================================================================
  errors: {
    rateLimited: 'リクエストが多すぎます。1分ほど待ってから再試行してください。',
    server5xxSearch: '検索サービスが一時的に利用できません（エラー {code}）。',
    server5xxArchive: '過去データサービスが一時的に利用できません（エラー {code}）。',
    server5xxForecast: '気象サービスが一時的に利用できません（エラー {code}）。',
    httpGeneric: 'サービスからエラーが返されました（{code}）。',
    offline: 'インターネットに接続されていません。',
    networkSearch: '検索サービスに接続できません。インターネット接続をご確認ください。',
    networkArchive: '過去データサービスに接続できません。',
    networkMap: '地図サービスに接続できません。',
    networkForecast: '気象サービスに接続できません。インターネット接続をご確認ください。',
    timeout: 'サービスの応答に時間がかかっています。もう一度お試しください。',
    parseError: '不正なデータを受信しました。',
    genericSearch: '検索できませんでした。もう一度お試しください。',
    genericArchive: '過去データを読み込めませんでした。',
    genericMap: '地図データを読み込めませんでした。',
    genericForecast: '予報を読み込めませんでした。もう一度お試しください。',
  },
};
