import type { TranslationDict } from './types';

/**
 * Weatherly 한국어 인터페이스 사전.
 */

export const ko: TranslationDict = {
  locale: 'ko-KR',
  decimalSep: '.',

  // ===========================================================================
  // 공통 버튼 및 짧은 레이블
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: '닫기',
    cancel: '취소',
    retry: '다시 시도',
    hide: '숨기기',
    add: '추가',
    moreDetails: '자세히',
    myLocation: '내 위치',
    noData: '데이터 없음',
    now: '지금',
    today: '오늘',
    tomorrow: '내일',
    yesterday: '어제',
    day: '낮',
    night: '밤',
    pastDay: '지난 날',
    pastDayBadge: '지난 날',
    factBadge: '관측',
    factBadgeLower: '관측',
    avgShort: '평균',
    avgForYears: '{years}년 평균',
    avgForYearsLower: '{years}년 평균',
  },

  // ===========================================================================
  // 내비게이션 및 상단 바
  // ===========================================================================
  nav: {
    navigationAria: '내비게이션',
    sectionsAria: '메뉴',
    mobileNavigationAria: '모바일 내비게이션',
    brandToHomeAria: 'Weatherly — 홈으로',
    toHomeAria: '홈으로',
    home: '홈',
    map: '지도',
    thirtyDay: '30일',
    uv: '자외선',
    settings: '설정',
    favorites: '즐겨찾기',
    searchCityAria: '도시 검색 · {city}',
    locateMe: '내 위치',
    locating: '찾는 중…',
    locatingShort: '확인 중…',
    refreshForecastAria: '예보 새로고침',
    lightThemeTitle: '라이트 테마',
    darkThemeTitle: '다크 테마',
    enableLightThemeAria: '라이트 테마 켜기',
    enableDarkThemeAria: '다크 테마 켜기',
    toggleThemeTitle: '테마 전환',
    removeFavoriteAria: '즐겨찾기에서 제거 · {city}',
    addFavoriteAria: '즐겨찾기에 추가 · {city}',
  },

  // ===========================================================================
  // 단위 및 방위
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
    compass: ['북', '북동', '동', '남동', '남', '남서', '서', '북서'],
  },

  // ===========================================================================
  // 날짜, 요일, 낮 길이
  // ===========================================================================
  dates: {
    weekdaysShort: ['일', '월', '화', '수', '목', '금', '토'],
    weekdaysFull: [
      '일요일',
      '월요일',
      '화요일',
      '수요일',
      '목요일',
      '금요일',
      '토요일',
    ],
    weekdaysCalendar: ['월', '화', '수', '목', '금', '토', '일'],
    monthsGenitive: [
      '1월',
      '2월',
      '3월',
      '4월',
      '5월',
      '6월',
      '7월',
      '8월',
      '9월',
      '10월',
      '11월',
      '12월',
    ],
    monthsShort: [
      '1월',
      '2월',
      '3월',
      '4월',
      '5월',
      '6월',
      '7월',
      '8월',
      '9월',
      '10월',
      '11월',
      '12월',
    ],
    dayMonthShort: '{month} {day}일',
    dayMonthFull: '{month} {day}일',
    dayWithWeekday: '{dayMonth} ({wd})',
    relativeDay: '{day}일 ({wd})',
    durationHoursMin: '{h}시간 {m}분',
    polarNight: '극야',
    polarDay: '백야',
    sunNeverRises: '해가 뜨지 않아요',
    sunNeverSets: '해가 지지 않아요',
    daysPlural: {
      one: '{n}일',
      few: '{n}일',
      many: '{n}일',
    },
  },

  // ===========================================================================
  // 시간대
  // ===========================================================================
  dayParts: {
    morning: '아침',
    day: '낮',
    evening: '저녁',
    night: '밤',
  },

  // ===========================================================================
  // 날씨 상태 설명 (WMO 코드)
  // ===========================================================================
  wmo: {
    0: { label: '맑음', shortLabel: '맑음' },
    1: { label: '대체로 맑음', shortLabel: '대체로 맑음' },
    2: { label: '구름 조금', shortLabel: '구름 조금' },
    3: { label: '흐림', shortLabel: '흐림' },
    45: { label: '안개', shortLabel: '안개' },
    48: { label: '상고대 안개', shortLabel: '안개' },
    51: { label: '약한 이슬비', shortLabel: '이슬비' },
    53: { label: '이슬비', shortLabel: '이슬비' },
    55: { label: '강한 이슬비', shortLabel: '이슬비' },
    56: { label: '어는 이슬비', shortLabel: '어는 비' },
    57: { label: '강한 어는 이슬비', shortLabel: '어는 비' },
    61: { label: '약한 비', shortLabel: '비' },
    63: { label: '비', shortLabel: '비' },
    65: { label: '강한 비', shortLabel: '폭우' },
    66: { label: '어는 비', shortLabel: '어는 비' },
    67: { label: '강한 어는 비', shortLabel: '어는 비' },
    71: { label: '약한 눈', shortLabel: '눈' },
    73: { label: '눈', shortLabel: '눈' },
    75: { label: '강한 눈', shortLabel: '폭설' },
    77: { label: '싸락눈', shortLabel: '눈' },
    80: { label: '약한 소나기', shortLabel: '소나기' },
    81: { label: '소나기', shortLabel: '소나기' },
    82: { label: '강한 소나기', shortLabel: '폭우' },
    85: { label: '눈보라', shortLabel: '눈' },
    86: { label: '강한 눈보라', shortLabel: '폭설' },
    95: { label: '천둥번개', shortLabel: '뇌우' },
    96: { label: '우박을 동반한 뇌우', shortLabel: '우박' },
    99: { label: '강한 우박 뇌우', shortLabel: '우박' },
    fallback: { label: '구름 조금', shortLabel: '구름 조금' },
    noData: { label: '데이터 없음', shortLabel: '—' },
  },

  // ===========================================================================
  // 대기질 (AQI 및 PM2.5)
  // ===========================================================================
  aqi: {
    excellent: '매우 좋음',
    good: '좋음',
    moderate: '보통',
    poor: '나쁨',
    veryPoor: '매우 나쁨',
    hazardous: '위험',
  },

  pm25Quality: {
    excellent: '매우 좋음',
    good: '좋음',
    moderate: '보통',
    poor: '나쁨',
    veryPoor: '매우 나쁨',
    hazardous: '위험',
  },

  // ===========================================================================
  // 달 위상
  // ===========================================================================
  moon: {
    newMoon: '신월',
    waxingCrescent: '초승달',
    firstQuarter: '상현달',
    waxingGibbous: '차오르는 달',
    fullMoon: '보름달',
    waningGibbous: '기우는 달',
    lastQuarter: '하현달',
    waningCrescent: '그믐달',
  },

  // ===========================================================================
  // 홈 화면
  // ===========================================================================
  home: {
    feelsLike: '체감 {temp}',
    hourlyTitle: '시간별',
    hourlyAria: '시간별 예보',
    hourlyEarlier: '이전',
    hourlyLater: '다음',
    wellnessTitle: '날씨와 컨디션',
    uvLowLink: '지금 자외선 낮음 ({uv}) →',
    tenDayTitle: '10일 예보',

    // «날씨와 컨디션» 카드
    windTitle: '바람',
    windDirEmpty: '풍향 —',
    windGustsUpTo: ' · 돌풍 {gust}',
    humidityTitle: '습도',
    cloudCover: '구름 {value}',
    cloudCoverEmpty: '구름 —',
    pressureTitle: '기압',
    pressureLow: '낮음',
    pressureHigh: '높음',
    pressureNormal: '보통',
    daylightTitle: '낮 길이',
    uvTitle: '자외선 지수',
    uvMaxShort: '· 최고 {value}',
    airTitle: '대기질',
    waterTitle: '수온',
    waterSubtitle: '표면 온도',
    moonTitle: '달 위상',

    // 홈 미니 지도
    miniMapTitle: '강수 지도',
    miniMapLayerUnavailable: ' · 레이어 사용 불가',
    miniMapOpen: '열기',
    miniMapAria: '강수 미니 지도 · {city}. 전체 지도 열기',
    miniMapFallback: '미니 지도를 일시적으로 불러올 수 없어요 — «지도» 탭을 이용해 주세요',

    // 기온 아래 짧은 힌트 (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: '천둥번개가', verbStop: '잦아들어요', verbStart: '예상돼요' },
        heavySnow: { subject: '폭설이', verbStop: '약해져요', verbStart: '예상돼요' },
        snow: { subject: '눈이', verbStop: '그쳐요', verbStart: '예상돼요' },
        freezingRain: { subject: '어는 비가', verbStop: '그쳐요', verbStart: '예상돼요' },
        drizzle: { subject: '이슬비가', verbStop: '그쳐요', verbStart: '예상돼요' },
        heavyRain: { subject: '폭우가', verbStop: '약해져요', verbStart: '예상돼요' },
        rain: { subject: '비가', verbStop: '그쳐요', verbStart: '예상돼요' },
        generic: { subject: '강수가', verbStop: '그쳐요', verbStart: '예상돼요' },
      },
      soonMinutes: '약 {mins}분 후',
      soonOneHour: '약 1시간 후',
      soonTwoHours: '약 2시간 후',
      soonHoursMin: '약 {h}시간 {rem}분 후',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: '{time}쯤 {subject} {verbStop}',
      continuesHours: '{subject} 당분간 이어져요',
      startSoon: '{when} {subject} {verbStart}',
      startAfter: '{time} 이후 {subject} {verbStart}',
      fogClearsAt: '{time}쯤 안개가 걷혀요',
      fogContinues: '안개가 당분간 이어져요',
      nightCooling: '아침에는 {temp}까지 내려가요',
      dryUntilSunset: '해 질 때까지 비 소식 없어요',
      dryNextHours: '당분간 비 소식 없어요',
      currentPrecipPerHour: '강수량: {amount}/시간',
      currentPrecipMins: '{mins}분간 강수량: {amount}',
      currentPrecipHours: '{hours}시간 강수량: {amount}',
      currentPrecip: '강수량: {amount}',
    },
  },

  // ===========================================================================
  // 일별 카드 (데스크톱, 모바일 상세, 일출·일몰 호, 팝오버)
  // ===========================================================================
  dayCard: {
    colTime: '시간',
    colWeather: '날씨',
    colFeelsLike: '체감',
    colWind: '바람, {unit}',
    colHumidity: '습도',
    colPressure: '기압, {unit}',
    colPrecip: '강수',
    gustsTitle: '최대 돌풍 {value} {unit}',
    sideUv: '자외선 지수',
    sideUvMax: '자외선 지수 (최고)',
    sideAqi: '대기질 (AQI)',
    sideWaterTemp: '수온',
    sideMoon: '달',
    sideMoonPhase: '달 위상',
    waterShort: '수온 {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: '낮 길이',
    sunrise: '일출',
    sunset: '일몰',

    // 모바일 일별 상세 화면
    mobileDateRailAria: '예보 날짜 선택',
    mobileTempTitle: '기온, {unit}',
    mobileFeelsNote: '아래는 체감 온도',
    mobilePrecipTitle: '강수 확률',
    mobileWindTitle: '바람, {unit}',
    mobileGustsNote: '↑ 돌풍',
    mobilePressureTitle: '기압, {unit}',
    mobileHumidityTitle: '습도',
    mobileUvTitle: '자외선 지수',
  },

  // ===========================================================================
  // «30일» 섹션
  // ===========================================================================
  thirtyDay: {
    title: '30일',
    legendForecastUntil: '{date}까지 예보 ({days})',
    legendForecastGeneric: 'Open-Meteo 예보',
    legendClimate: '10년 평균',
    archiveLoading: '10년 평균 데이터를 불러오고 있어요',
    archiveError: '과거 기후 데이터를 일시적으로 불러올 수 없어요. {error}',
    climateDivider: '{date}부터 — 10년 평균',
    cellSourceClimate: '10년 평균',
    cellSourceForecast: '예보',
    cellSourcePast: '지난 날',
    cellAriaDay: '{todayPrefix}{date}, {source}, 낮 {dayTemp}, 밤 {nightTemp}',
    cellAriaEmpty: '{date}, 데이터 없음',
    sheetTitleForecast: '일별 예보',
    sheetTitleClimate: '평균 기온',
    sheetTitlePast: '지난 날',
    sheetClimateNote:
      'ERA5 과거 기록 기준 {years}년 기후 평균이에요. 정확한 예보가 아닌 과거 통계입니다.',
    sheetAction: '자세히',
  },

  // ===========================================================================
  // «자외선» 섹션
  // ===========================================================================
  uv: {
    title: '자외선 지수',
    daySelectorAria: '자외선 지수 날짜 선택',
    noDataTitle: '자외선 지수 데이터 없음',
    noDataDesc: '이 도시의 일별 자외선 지수 예보를 일시적으로 확인할 수 없어요.',
    dayNoDataTitle: '자외선 지수 · {day}',
    dayNoDataDesc: '선택한 날짜의 자외선 지수 데이터가 없어요.',
    kickerCurrent: '오늘 · 지금 ({time})',
    kickerDailyMax: '{day} · 일 최고',
    dailyMaxWithPeak: '일 최고 {uv} · {time}쯤',
    dailyMaxOnly: '일 최고 {uv}',
    peakAround: '{time}쯤 최고',
    hourlyTitle: '시간별',
    hourlyUnavailable: '시간별 자외선 지수 데이터를 불러올 수 없어요',
    hourlyPeakWithTier: '{peakTime}쯤 최고 · {tierTime}부터 «{level}»',
    hourlyLowAllDay: '하루 종일 낮음 (0)',
    hourlyNoData: '선택한 날짜의 시간별 데이터가 없어요.',
    legendNow: '지금',
    legendPeak: '최고',
    barStatusNow: '지금',
    barStatusPeak: '일 최고',
    barStatusUv: 'UV {uv}',
    barStatusNoData: '데이터 없음',
    scaleTitle: '자외선 지수 단계',
    modalLevelsAria: '자외선 지수 단계 안내',

    levels: {
      low: {
        label: '낮음',
        shortLabel: '낮음',
        advice: '별도의 자외선 차단 없이 편하게 야외 활동할 수 있어요.',
        protections: {
          glasses: '강한 햇빛엔 선글라스',
        },
      },
      moderate: {
        label: '보통',
        shortLabel: '보통',
        advice: '낮에는 그늘에 머물고 SPF 30+ 자외선 차단제를 바르세요.',
        protections: {
          spf: 'SPF 30+',
          glasses: '선글라스',
          hat: '모자',
        },
      },
      high: {
        label: '높음',
        shortLabel: '높음',
        advice:
          'SPF 50+, 선글라스, 모자가 필요해요. 오전 11시~오후 4시에는 직사광선을 피하세요.',
        protections: {
          spf: 'SPF 50+',
          hat: '모자',
          glasses: '선글라스',
          shade: '낮엔 그늘',
        },
      },
      'very-high': {
        label: '매우 높음',
        shortLabel: '매우 높음',
        advice: '15~25분 만에 피부가 탈 수 있어요. 철저한 차단과 그늘이 필요해요.',
        protections: {
          spf: 'SPF 50+',
          hat: '모자',
          glasses: '선글라스',
          clothes: '긴 소매 옷',
          shade: '실내 / 그늘',
        },
      },
      extreme: {
        label: '위험',
        shortLabel: '위험',
        advice: '직사광선 노출이 매우 위험해요. 낮에는 가급적 실내에 머무세요.',
        protections: {
          shade: '실내에 머물기',
          spf: 'SPF 50+',
          clothes: '긴 소매 옷',
          hat: '모자',
          glasses: '선글라스',
        },
      },
    },
  },

  // ===========================================================================
  // 날씨 지도
  // ===========================================================================
  map: {
    layers: {
      precipitation: '강수',
      temperature: '기온',
      wind: '바람',
      pressure: '기압',
      snow_depth: '적설량',
      air_quality: '대기질 (PM2.5)',
    },
    layersAria: '지도 레이어',
    controlsAria: '지도 조작',
    zoomIn: '확대',
    zoomOut: '축소',
    recenterCity: '현재 위치로 이동',
    pause: '일시정지',
    play: '재생',
    prevStep: '이전 단계',
    nextStep: '다음 단계',
    timelineAria: '지도 시간대',
    closeProbeAria: '정보 창 닫기',
    mobileScaleAria: '범례: {layer}, {unit}',
    allLayersDisabled: '모든 지도 레이어가 꺼져 있어요 — «설정»에서 필요한 레이어를 켜 주세요',
    layerUnsupported: '선택한 레이어는 현재 모델에서 지원되지 않아요',
    loadingLayer: '레이어 불러오는 중…',
    loadingLayerShown: ' ({layer}, {time} 표시 중)',
    loadingLayers: '레이어 불러오는 중…',
    modelPrefix: '모델: ',
    unavailableTitle: '지도를 사용할 수 없어요',
    unavailableFallbackNote: '다른 화면은 정상적으로 이용할 수 있어요.',
    webglError: '지도를 사용할 수 없어요 (WebGL2): {message}',
    webglGenericError: 'WebGL2 지도를 초기화할 수 없어요',
    basemapError: '기본 지도를 불러올 수 없어요',
    layerAttachError: '지도 레이어를 연결할 수 없어요',
    layerLoadError: '날씨 레이어를 불러오지 못했어요',
    layerUpdateError: '날씨 레이어를 업데이트하지 못했어요',
    manifestError: 'Open-Meteo 날씨 지도 정보를 불러오지 못했어요',
    invalidManifestError: '잘못된 지도 정보입니다 ({modelId})',
  },

  // ===========================================================================
  // 도시 검색 및 즐겨찾기 (모달)
  // ===========================================================================
  search: {
    modalTitle: '도시',
    inputPlaceholder: '도시 검색',
    inputAria: '도시 검색',
    clearAria: '검색어 지우기',
    searching: '도시 찾는 중…',
    searchingShort: '찾는 중…',
    empty: '검색 결과가 없어요',
    emptyFavorites: '즐겨찾기한 도시가 아직 없어요',
    favoritesLabel: '즐겨찾기',
    resultsAria: '검색 결과',
    removeCityFavoriteAria: '{city} 즐겨찾기에서 제거',
    addCityFavoriteAria: '{city} 즐겨찾기에 추가',
    removeFavoriteTitle: '즐겨찾기에서 제거',
    addFavoriteTitle: '즐겨찾기에 추가',
  },

  // ===========================================================================
  // 첫 실행 (도시 선택)
  // ===========================================================================
  onboarding: {
    themeLight: '라이트',
    themeDark: '다크',
    languageAria: '인터페이스 언어',
    title: '지역을 선택해 주세요',
    subtitle: '날씨 예보를 확인할 지역을 선택하세요. 나중에 언제든 바꿀 수 있어요.',
    placeholder: '예: 서울, 도쿄, 런던…',
    locateButton: '내 위치 찾기',
    locatingButton: '위치 확인 중…',
    geoError: '위치 정보를 가져오지 못했어요 — 검색에서 지역을 선택해 주세요',
    popularLabel: '인기 도시',
  },

  // ===========================================================================
  // 설정
  // ===========================================================================
  settings: {
    title: '설정',
    reset: '초기화',
    appearanceTitle: '화면 및 데이터',
    languageLabel: '언어',
    themeSystem: '시스템',
    themeLight: '라이트',
    themeDark: '다크',
    refreshLabel: '예보 업데이트',
    refreshButton: '새로고침',
    refreshingButton: '업데이트 중…',
    updatedAt: '마지막 업데이트: {time}',
    updatedLoaded: '데이터를 불러왔어요',
    updatedNever: '아직 업데이트되지 않았어요',
    cachedCopyAt: '{time} 저장본',
    cachedCopy: '저장된 데이터를 표시 중이에요',
    refreshErrorWithCache:
      '예보를 업데이트하지 못했어요. {error} 이전에 불러온 데이터를 표시하고 있어요.',
    refreshErrorNoCache: '예보를 불러오지 못했어요. {error}',
    offlineCachedBanner:
      '날씨 서비스에 연결할 수 없어요. 저장된 데이터를 표시하고 있어요{atTime}.',
    offlineCachedAt: ' ({time} 기준)',

    unitsTitle: '측정 단위',
    unitTemp: '기온',
    unitWind: '풍속',
    unitPressure: '기압',

    groupTabsTitle: '내비게이션 메뉴',
    groupTabsSub: '사용하지 않는 탭을 메뉴에서 숨길 수 있어요',
    groupMapLayersTitle: '지도 레이어',
    groupMapLayersSub: '«지도» 탭에 표시할 날씨 레이어를 선택할 수 있어요',
    groupMapControlsTitle: '지도 옵션',
    groupMapControlsSub: '지도를 편하게 맞춰 설정할 수 있어요',
    groupHomeTitle: '홈 화면 구성',
    groupHomeSub: '원하는 블록으로 홈 화면을 구성해 보세요',
    groupMetricsTitle: '표시 항목',
    groupMetricsSub: '표, 카드, 안내 문구 전체에 바로 적용돼요',
    groupExtraTitle: '추가 설정',

    miniMapPlacementLabel: '미니 지도 위치',
    miniMapBelowHourly: '«시간별» 아래',
    miniMapBelowHero: '현재 날씨 아래',
    miniMapAuto: '자동',
    miniMapAutoDesc:
      '앞으로 2시간 안에 비나 눈이 예상되면 현재 날씨 바로 아래에 표시되고, 평소에는 시간별 예보 아래에 표시돼요.',

    resetModalTitle: '설정을 초기화할까요?',
    resetModalText:
      '테마, 단위, 위젯 설정이 기본값으로 돌아가요. 즐겨찾기 도시는 유지돼요.',

    toggles: {
      tabMap: {
        label: '«지도» 탭',
        desc: 'Open-Meteo 인터랙티브 날씨 지도',
      },
      tabThirtyDay: {
        label: '«30일» 탭',
        desc: '원하는 날짜를 선택할 수 있는 달력',
      },
      tabUv: {
        label: '«자외선» 탭',
        desc: '가이드 일러스트, 시간별 막대 그래프 및 단계표',
      },
      mapLayerPrecipitation: {
        label: '강수',
        desc: '비와 눈의 세기 (mm/h)',
      },
      mapLayerTemperature: {
        label: '기온',
        desc: '지상 2m 공기 온도',
      },
      mapLayerWind: {
        label: '바람',
        desc: '풍속 및 바람 입자 애니메이션',
      },
      mapLayerPressure: {
        label: '기압',
        desc: '대기압 및 등압선',
      },
      mapLayerSnowDepth: {
        label: '적설량',
        desc: '눈이 쌓인 깊이 (cm)',
      },
      mapLayerAirQuality: {
        label: '대기질 (PM2.5)',
        desc: '초미세먼지 농도',
      },
      mapZoomButtons: {
        label: '지도 확대/축소 버튼',
        desc: '지도에 + / − 버튼 표시 (제스처와 휠 확대는 항상 작동해요)',
      },
      mapLeftHand: {
        label: '왼손 모드',
        desc: '«지도» 화면의 버튼 배치를 좌우 반전해요',
      },
      homeHourly: {
        label: '시간별',
        desc: '앞으로 24시간 예보',
      },
      homeMiniMap: {
        label: '강수 지도',
        desc: '현재 도시 상공의 실시간 강수 레이어',
      },
      homeWellness: {
        label: '날씨와 컨디션',
        desc: '주요 기상 지표 카드 모음',
      },
      homeTenDayChart: {
        label: '10일 기온 그래프',
        desc: '10일간의 기온 변화 추이',
      },
      homeDayCards: {
        label: '일별 상세 예보',
        desc: '날짜별 상세 정보를 담은 카드 목록',
      },
      showDescription: {
        label: '날씨 문구 설명',
        desc: '예: «흐림», «약한 눈»',
      },
      showFeelsLike: {
        label: '체감 온도',
        desc: '몸으로 느껴지는 온도',
      },
      showWind: {
        label: '바람과 풍향',
        desc: '풍속과 바람 방향 표시',
      },
      showWindGusts: {
        label: '돌풍',
        desc: '돌풍이 평균 풍속보다 눈에 띄게 강할 때 표시해요',
      },
      showHumidity: {
        label: '습도',
        desc: '상대 습도',
      },
      showPressure: {
        label: '기압',
        desc: '선택한 단위 기준 (mmHg / hPa)',
      },
      showPrecipitation: {
        label: '강수 (mm / %)',
        desc: '강수량 및 강수 확률',
      },
      showDaylight: {
        label: '낮 길이',
        desc: '일출·일몰 시각 및 낮 시간',
      },
      showUvIndex: {
        label: '자외선 지수',
        desc: '자외선 강도 수치',
      },
      showAirQuality: {
        label: '대기질 (AQI)',
        desc: '미세먼지 기반 대기질 지수',
      },
      showWaterTemp: {
        label: '수온',
        desc: '해안 도시에서만 표시돼요',
      },
      showMoonPhase: {
        label: '달 위상',
        desc: '해당 날짜의 달 모양',
      },
      hideUvOnHomeWhenLow: {
        label: '자외선 ≤ 2일 때 숨기기',
        desc: '지수가 높아지면 카드가 자동으로 나타나요',
      },
      enableGeolocation: {
        label: '«내 위치» 버튼 표시',
        desc: '버튼을 누를 때만 위치 정보를 요청해요',
      },
      weatherAnimations: {
        label: '날씨 애니메이션',
        desc: '메인 카드 배경의 물빛 반사와 비·눈 움직임',
      },
    },
  },

  // ===========================================================================
  // 알림, 배너 및 로딩 화면
  // ===========================================================================
  notices: {
    storageSettingsFull: '설정을 저장하지 못했어요 — 로컬 저장 공간이 가득 찼어요.',
    storageFavoritesFull:
      '즐겨찾기 도시를 저장하지 못했어요 — 로컬 저장 공간이 가득 찼어요.',
    storageActiveCityFull:
      '선택한 도시를 저장하지 못했어요 — 로컬 저장 공간이 가득 찼어요.',
    geoUnavailable: '위치 서비스를 사용할 수 없어요',
    geoPermissionDenied: '위치 접근 권한이 허용되지 않았어요',
    geoTimeout: '위치 확인 시간이 초과됐어요',
    geoFailed: '현재 위치를 확인하지 못했어요',
    forecastLoadErrorTitle: '예보를 불러오지 못했어요: {city}',
    forecastLoading: '예보 불러오는 중: {city}…',
  },

  // ===========================================================================
  // 네트워크 및 서비스 오류
  // ===========================================================================
  errors: {
    rateLimited: '요청이 너무 많아요. 잠시 후 다시 시도해 주세요.',
    server5xxSearch: '검색 서비스를 일시적으로 이용할 수 없어요 (오류 {code}).',
    server5xxArchive: '과거 데이터 서비스를 일시적으로 이용할 수 없어요 (오류 {code}).',
    server5xxForecast: '날씨 서비스를 일시적으로 이용할 수 없어요 (오류 {code}).',
    httpGeneric: '서비스에서 오류가 발생했어요 ({code}).',
    offline: '인터넷에 연결되어 있지 않아요.',
    networkSearch: '검색 서비스에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.',
    networkArchive: '과거 데이터 서비스에 연결할 수 없어요.',
    networkMap: '지도 서비스에 연결할 수 없어요.',
    networkForecast: '날씨 서비스에 연결할 수 없어요. 인터넷 연결을 확인해 주세요.',
    timeout: '서비스 응답이 너무 오래 걸려요. 다시 시도해 주세요.',
    parseError: '올바르지 않은 데이터를 받았어요.',
    genericSearch: '검색을 완료하지 못했어요. 다시 시도해 주세요.',
    genericArchive: '과거 데이터를 불러오지 못했어요.',
    genericMap: '지도 데이터를 불러오지 못했어요.',
    genericForecast: '예보를 불러오지 못했어요. 다시 시도해 주세요.',
  },
};
