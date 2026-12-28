import type { TranslationDict } from './types';

/**
 * Từ điển giao diện tiếng Việt cho Weatherly.
 */

export const vi: TranslationDict = {
  locale: 'vi-VN',
  decimalSep: ',',

  // ===========================================================================
  // Nút chung và nhãn ngắn
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'Đóng',
    cancel: 'Hủy',
    retry: 'Thử lại',
    hide: 'Ẩn',
    add: 'Thêm',
    moreDetails: 'Chi tiết',
    myLocation: 'Vị trí của tôi',
    noData: 'Không có dữ liệu',
    now: 'Bây giờ',
    today: 'Hôm nay',
    tomorrow: 'Ngày mai',
    yesterday: 'Hôm qua',
    day: 'Ngày',
    night: 'Đêm',
    pastDay: 'Ngày đã qua',
    pastDayBadge: 'ngày đã qua',
    factBadge: 'Thực tế',
    factBadgeLower: 'thực tế',
    avgShort: 'TB',
    avgForYears: 'TB {years} năm',
    avgForYearsLower: 'TB {years} năm',
  },

  // ===========================================================================
  // Điều hướng và thanh trên cùng
  // ===========================================================================
  nav: {
    navigationAria: 'Điều hướng',
    sectionsAria: 'Các mục',
    mobileNavigationAria: 'Điều hướng di động',
    brandToHomeAria: 'Weatherly — về trang chủ',
    toHomeAria: 'Về trang chủ',
    home: 'Trang chủ',
    map: 'Bản đồ',
    thirtyDay: '30 ngày',
    uv: 'Chỉ số UV',
    settings: 'Cài đặt',
    favorites: 'Yêu thích',
    searchCityAria: 'Tìm thành phố · {city}',
    locateMe: 'Định vị',
    locating: 'Đang tìm…',
    locatingShort: 'Đang định vị…',
    refreshForecastAria: 'Cập nhật dự báo',
    lightThemeTitle: 'Giao diện sáng',
    darkThemeTitle: 'Giao diện tối',
    enableLightThemeAria: 'Bật giao diện sáng',
    enableDarkThemeAria: 'Bật giao diện tối',
    toggleThemeTitle: 'Đổi giao diện',
    removeFavoriteAria: 'Bỏ khỏi yêu thích · {city}',
    addFavoriteAria: 'Thêm vào yêu thích · {city}',
  },

  // ===========================================================================
  // Đơn vị đo và hướng gió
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
    compass: ['B', 'ĐB', 'Đ', 'ĐN', 'N', 'TN', 'T', 'TB'],
  },

  // ===========================================================================
  // Ngày tháng, thứ trong tuần, thời lượng ban ngày
  // ===========================================================================
  dates: {
    weekdaysShort: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    weekdaysFull: [
      'Chủ nhật',
      'Thứ Hai',
      'Thứ Ba',
      'Thứ Tư',
      'Thứ Năm',
      'Thứ Sáu',
      'Thứ Bảy',
    ],
    weekdaysCalendar: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    monthsGenitive: [
      'tháng 1',
      'tháng 2',
      'tháng 3',
      'tháng 4',
      'tháng 5',
      'tháng 6',
      'tháng 7',
      'tháng 8',
      'tháng 9',
      'tháng 10',
      'tháng 11',
      'tháng 12',
    ],
    monthsShort: [
      'thg 1',
      'thg 2',
      'thg 3',
      'thg 4',
      'thg 5',
      'thg 6',
      'thg 7',
      'thg 8',
      'thg 9',
      'thg 10',
      'thg 11',
      'thg 12',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth}, {wd}',
    relativeDay: '{wd}, {day}',
    durationHoursMin: '{h} giờ {m} phút',
    polarNight: 'Đêm địa cực',
    polarDay: 'Ngày địa cực',
    sunNeverRises: 'Mặt trời không mọc',
    sunNeverSets: 'Mặt trời không lặn',
    daysPlural: {
      one: '{n} ngày',
      few: '{n} ngày',
      many: '{n} ngày',
    },
  },

  // ===========================================================================
  // Các buổi trong ngày
  // ===========================================================================
  dayParts: {
    morning: 'Sáng',
    day: 'Trưa',
    evening: 'Chiều tối',
    night: 'Đêm',
  },

  // ===========================================================================
  // Mô tả hiện tượng thời tiết (mã WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'Trời quang', shortLabel: 'Quang' },
    1: { label: 'Chủ yếu quang đãng', shortLabel: 'Ít mây' },
    2: { label: 'Có mây rải rác', shortLabel: 'Có mây' },
    3: { label: 'Nhiều mây', shortLabel: 'U ám' },
    45: { label: 'Sương mù', shortLabel: 'Sương mù' },
    48: { label: 'Sương mù băng giá', shortLabel: 'Sương mù' },
    51: { label: 'Mưa phùn nhẹ', shortLabel: 'Mưa phùn' },
    53: { label: 'Mưa phùn', shortLabel: 'Mưa phùn' },
    55: { label: 'Mưa phùn dày', shortLabel: 'Mưa phùn' },
    56: { label: 'Mưa phùn đóng băng', shortLabel: 'Mưa băng' },
    57: { label: 'Mưa phùn đóng băng dày', shortLabel: 'Mưa băng' },
    61: { label: 'Mưa nhẹ', shortLabel: 'Mưa nhẹ' },
    63: { label: 'Mưa', shortLabel: 'Mưa' },
    65: { label: 'Mưa lớn', shortLabel: 'Mưa lớn' },
    66: { label: 'Mưa đóng băng', shortLabel: 'Mưa băng' },
    67: { label: 'Mưa đóng băng lớn', shortLabel: 'Mưa băng' },
    71: { label: 'Tuyết nhẹ', shortLabel: 'Tuyết' },
    73: { label: 'Tuyết rơi', shortLabel: 'Tuyết' },
    75: { label: 'Tuyết dày', shortLabel: 'Tuyết dày' },
    77: { label: 'Mưa tuyết hạt', shortLabel: 'Tuyết' },
    80: { label: 'Mưa rào nhẹ', shortLabel: 'Mưa rào' },
    81: { label: 'Mưa rào', shortLabel: 'Mưa rào' },
    82: { label: 'Mưa rào lớn', shortLabel: 'Mưa lớn' },
    85: { label: 'Mưa tuyết', shortLabel: 'Tuyết' },
    86: { label: 'Mưa tuyết lớn', shortLabel: 'Tuyết dày' },
    95: { label: 'Dông', shortLabel: 'Dông' },
    96: { label: 'Dông kèm mưa đá', shortLabel: 'Mưa đá' },
    99: { label: 'Dông lớn kèm mưa đá', shortLabel: 'Mưa đá' },
    fallback: { label: 'Có mây rải rác', shortLabel: 'Có mây' },
    noData: { label: 'Không có dữ liệu', shortLabel: '—' },
  },

  // ===========================================================================
  // Chất lượng không khí (AQI và PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'Rất tốt',
    good: 'Tốt',
    moderate: 'Trung bình',
    poor: 'Kém',
    veryPoor: 'Rất kém',
    hazardous: 'Nguy hại',
  },

  pm25Quality: {
    excellent: 'Rất tốt',
    good: 'Tốt',
    moderate: 'Trung bình',
    poor: 'Kém',
    veryPoor: 'Rất kém',
    hazardous: 'Nguy hại',
  },

  // ===========================================================================
  // Pha mặt trăng
  // ===========================================================================
  moon: {
    newMoon: 'Trăng non',
    waxingCrescent: 'Trăng lưỡi liềm đầu tháng',
    firstQuarter: 'Bán nguyệt đầu tháng',
    waxingGibbous: 'Trăng khuyết đầu tháng',
    fullMoon: 'Trăng tròn',
    waningGibbous: 'Trăng khuyết cuối tháng',
    lastQuarter: 'Bán nguyệt cuối tháng',
    waningCrescent: 'Trăng lưỡi liềm cuối tháng',
  },

  // ===========================================================================
  // Màn hình chính
  // ===========================================================================
  home: {
    feelsLike: 'Cảm giác như {temp}',
    hourlyTitle: 'Theo giờ',
    hourlyAria: 'Dự báo theo giờ',
    hourlyEarlier: 'Trước',
    hourlyLater: 'Sau',
    wellnessTitle: 'Thời tiết & cảm nhận',
    uvLowLink: 'UV hiện đang thấp ({uv}) →',
    tenDayTitle: 'Trong 10 ngày',

    // Thẻ «Thời tiết & cảm nhận»
    windTitle: 'Gió',
    windDirEmpty: 'Hướng gió —',
    windGustsUpTo: ' · giật {gust}',
    humidityTitle: 'Độ ẩm',
    cloudCover: 'Mây che phủ {value}',
    cloudCoverEmpty: 'Mây che phủ —',
    pressureTitle: 'Áp suất',
    pressureLow: 'Thấp',
    pressureHigh: 'Cao',
    pressureNormal: 'Bình thường',
    daylightTitle: 'Ban ngày',
    uvTitle: 'Chỉ số UV',
    uvMaxShort: '· tối đa {value}',
    airTitle: 'Không khí',
    waterTitle: 'Nước biển',
    waterSubtitle: 'Nhiệt độ mặt nước',
    moonTitle: 'Pha mặt trăng',

    // Bản đồ thu nhỏ ở trang chủ
    miniMapTitle: 'Bản đồ mưa',
    miniMapLayerUnavailable: ' · lớp không khả dụng',
    miniMapOpen: 'Mở',
    miniMapAria: 'Bản đồ mưa thu nhỏ · {city}. Mở bản đồ đầy đủ',
    miniMapFallback: 'Bản đồ thu nhỏ tạm thời không khả dụng — hãy dùng mục «Bản đồ»',

    // Gợi ý ngắn dưới nhiệt độ (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'dông', verbStop: 'sẽ dịu', verbStart: 'dự kiến có' },
        heavySnow: { subject: 'tuyết dày', verbStop: 'sẽ giảm', verbStart: 'dự kiến có' },
        snow: { subject: 'tuyết', verbStop: 'sẽ ngừng', verbStart: 'dự kiến có' },
        freezingRain: { subject: 'mưa đóng băng', verbStop: 'sẽ tạnh', verbStart: 'dự kiến có' },
        drizzle: { subject: 'mưa phùn', verbStop: 'sẽ tạnh', verbStart: 'dự kiến có' },
        heavyRain: { subject: 'mưa lớn', verbStop: 'sẽ giảm', verbStart: 'dự kiến có' },
        rain: { subject: 'mưa', verbStop: 'sẽ tạnh', verbStart: 'dự kiến có' },
        generic: { subject: 'mưa', verbStop: 'sẽ tạnh', verbStart: 'dự kiến có' },
      },
      soonMinutes: 'khoảng {mins} phút nữa',
      soonOneHour: 'khoảng 1 giờ nữa',
      soonTwoHours: 'khoảng 2 giờ nữa',
      soonHoursMin: 'khoảng {h} giờ {rem} phút nữa',
      stopSoon: '{when} {subject} {verbStop}',
      stopAt: 'Đến {time} {subject} {verbStop}',
      continuesHours: '{subject} tiếp tục trong vài giờ tới',
      startSoon: '{when} {verbStart} {subject}',
      startAfter: 'Sau {time} {verbStart} {subject}',
      fogClearsAt: 'Đến {time} sương mù sẽ tan',
      fogContinues: 'Sương mù tiếp tục trong vài giờ tới',
      nightCooling: 'Đến sáng trời se lạnh xuống {temp}',
      dryUntilSunset: 'Không mưa đến khi mặt trời lặn',
      dryNextHours: 'Vài giờ tới không mưa',
      currentPrecipPerHour: 'Lượng mưa: {amount}/giờ',
      currentPrecipMins: 'Lượng mưa trong {mins} phút: {amount}',
      currentPrecipHours: 'Lượng mưa trong {hours} giờ: {amount}',
      currentPrecip: 'Lượng mưa: {amount}',
    },
  },

  // ===========================================================================
  // Thẻ ngày (desktop, xem chi tiết di động, cung mặt trời, popover)
  // ===========================================================================
  dayCard: {
    colTime: 'Giờ',
    colWeather: 'Thời tiết',
    colFeelsLike: 'Cảm giác',
    colWind: 'Gió, {unit}',
    colHumidity: 'Độ ẩm',
    colPressure: 'Áp suất, {unit}',
    colPrecip: 'Mưa',
    gustsTitle: 'Gió giật đến {value} {unit}',
    sideUv: 'Chỉ số UV',
    sideUvMax: 'Chỉ số UV (tối đa)',
    sideAqi: 'Không khí (AQI)',
    sideWaterTemp: 'Nhiệt độ nước',
    sideMoon: 'Mặt trăng',
    sideMoonPhase: 'Pha mặt trăng',
    waterShort: 'Nước {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'Ban ngày',
    sunrise: 'Bình minh',
    sunset: 'Hoàng hôn',

    // Màn hình chi tiết ngày trên di động
    mobileDateRailAria: 'Chọn ngày dự báo',
    mobileTempTitle: 'Nhiệt độ, {unit}',
    mobileFeelsNote: 'Bên dưới là cảm giác thực tế',
    mobilePrecipTitle: 'Khả năng mưa',
    mobileWindTitle: 'Gió, {unit}',
    mobileGustsNote: '↑ Gió giật',
    mobilePressureTitle: 'Áp suất, {unit}',
    mobileHumidityTitle: 'Độ ẩm',
    mobileUvTitle: 'Chỉ số UV',
  },

  // ===========================================================================
  // Mục «30 ngày»
  // ===========================================================================
  thirtyDay: {
    title: '30 ngày',
    legendForecastUntil: 'Dự báo đến {date} ({days})',
    legendForecastGeneric: 'Dự báo Open-Meteo',
    legendClimate: 'Trung bình 10 năm',
    archiveLoading: 'Đang tải dữ liệu trung bình 10 năm',
    archiveError: 'Dữ liệu lưu trữ tạm thời không khả dụng. {error}',
    climateDivider: 'Từ {date} — trung bình 10 năm',
    cellSourceClimate: 'trung bình 10 năm',
    cellSourceForecast: 'dự báo',
    cellSourcePast: 'ngày đã qua',
    cellAriaDay: '{todayPrefix}{date}, {source}, ban ngày {dayTemp}, ban đêm {nightTemp}',
    cellAriaEmpty: '{date}, không có dữ liệu',
    sheetTitleForecast: 'Dự báo trong ngày',
    sheetTitleClimate: 'Chỉ số trung bình',
    sheetTitlePast: 'Ngày đã qua',
    sheetClimateNote:
      'Giá trị trung bình khí hậu từ dữ liệu ERA5 trong {years} năm — đây là thống kê các năm trước, không phải dự báo chính xác.',
    sheetAction: 'Chi tiết',
  },

  // ===========================================================================
  // Mục «Chỉ số UV»
  // ===========================================================================
  uv: {
    title: 'Chỉ số UV',
    daySelectorAria: 'Chọn ngày xem chỉ số UV',
    noDataTitle: 'Không có dữ liệu chỉ số UV',
    noDataDesc: 'Dự báo chỉ số UV theo ngày cho thành phố này tạm thời không khả dụng.',
    dayNoDataTitle: 'Chỉ số UV · {day}',
    dayNoDataDesc: 'Không có dữ liệu chỉ số UV cho ngày đã chọn.',
    kickerCurrent: 'Hôm nay · Bây giờ ({time})',
    kickerDailyMax: '{day} · Cao nhất trong ngày',
    dailyMaxWithPeak: 'Cao nhất trong ngày {uv} · khoảng {time}',
    dailyMaxOnly: 'Cao nhất trong ngày {uv}',
    peakAround: 'Đỉnh điểm khoảng {time}',
    hourlyTitle: 'Theo giờ',
    hourlyUnavailable: 'Dữ liệu chỉ số UV theo giờ không khả dụng',
    hourlyPeakWithTier: 'Đỉnh điểm khoảng {peakTime} · «{level}» từ {tierTime}',
    hourlyLowAllDay: 'Thấp cả ngày (0)',
    hourlyNoData: 'Không có dữ liệu theo giờ cho ngày đã chọn.',
    legendNow: 'Bây giờ',
    legendPeak: 'Đỉnh',
    barStatusNow: 'bây giờ',
    barStatusPeak: 'đỉnh ngày',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'không có dữ liệu',
    scaleTitle: 'Thang chỉ số UV',
    modalLevelsAria: 'Các mức chỉ số UV',

    levels: {
      low: {
        label: 'Thấp',
        shortLabel: 'Thấp',
        advice: 'Không cần biện pháp bảo vệ — bạn có thể thoải mái ra ngoài.',
        protections: {
          glasses: 'Kính râm khi nắng gắt',
        },
      },
      moderate: {
        label: 'Trung bình',
        shortLabel: 'T.bình',
        advice: 'Ban ngày nên ở trong bóng râm và dùng kem chống nắng SPF 30+.',
        protections: {
          spf: 'SPF 30+',
          glasses: 'Kính râm',
          hat: 'Mũ nón',
        },
      },
      high: {
        label: 'Cao',
        shortLabel: 'Cao',
        advice:
          'Cần dùng SPF 50+, kính râm và mũ. Tránh nắng trực tiếp từ 11:00 đến 16:00.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Mũ nón',
          glasses: 'Kính râm',
          shade: 'Tránh nắng trưa',
        },
      },
      'very-high': {
        label: 'Rất cao',
        shortLabel: 'Rất cao',
        advice: 'Nguy cơ cháy nắng cao sau 15–25 phút. Cần bảo vệ tối đa và ở nơi râm mát.',
        protections: {
          spf: 'SPF 50+',
          hat: 'Mũ nón',
          glasses: 'Kính râm',
          clothes: 'Áo dài tay',
          shade: 'Trong nhà / bóng râm',
        },
      },
      extreme: {
        label: 'Cực cao',
        shortLabel: 'Cực cao',
        advice: 'Nắng trực tiếp rất nguy hiểm — ban ngày tốt nhất nên ở trong nhà.',
        protections: {
          shade: 'Ở trong nhà',
          spf: 'SPF 50+',
          clothes: 'Áo dài tay',
          hat: 'Mũ nón',
          glasses: 'Kính râm',
        },
      },
    },
  },

  // ===========================================================================
  // Bản đồ thời tiết
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'Lượng mưa',
      temperature: 'Nhiệt độ',
      wind: 'Gió',
      pressure: 'Áp suất',
      snow_depth: 'Độ dày tuyết',
      air_quality: 'Không khí (PM2.5)',
    },
    layersAria: 'Các lớp bản đồ',
    controlsAria: 'Điều khiển bản đồ',
    zoomIn: 'Phóng to',
    zoomOut: 'Thu nhỏ',
    recenterCity: 'Về vị trí hiện tại',
    pause: 'Tạm dừng',
    play: 'Phát',
    prevStep: 'Bước trước',
    nextStep: 'Bước sau',
    timelineAria: 'Thời gian trên bản đồ',
    closeProbeAria: 'Đóng thông tin',
    mobileScaleAria: 'Thang đo: {layer}, {unit}',
    allLayersDisabled: 'Tất cả lớp bản đồ đang tắt — hãy bật các lớp cần dùng trong «Cài đặt»',
    layerUnsupported: 'Lớp đã chọn không được mô hình hỗ trợ',
    loadingLayer: 'Đang tải lớp…',
    loadingLayerShown: ' (đang hiện {layer}, {time})',
    loadingLayers: 'Đang tải các lớp…',
    modelPrefix: 'Mô hình: ',
    unavailableTitle: 'Bản đồ không khả dụng',
    unavailableFallbackNote: 'Các mục khác của ứng dụng vẫn hoạt động bình thường.',
    webglError: 'Bản đồ không khả dụng (WebGL2): {message}',
    webglGenericError: 'Không thể khởi tạo bản đồ WebGL2',
    basemapError: 'Không thể tải bản đồ nền',
    layerAttachError: 'Không thể gắn lớp bản đồ',
    layerLoadError: 'Lỗi tải lớp thời tiết',
    layerUpdateError: 'Lỗi cập nhật lớp thời tiết',
    manifestError: 'Không thể tải dữ liệu cấu hình bản đồ Open-Meteo',
    invalidManifestError: 'Dữ liệu cấu hình không hợp lệ ({modelId})',
  },

  // ===========================================================================
  // Tìm kiếm thành phố và yêu thích (hộp thoại)
  // ===========================================================================
  search: {
    modalTitle: 'Thành phố',
    inputPlaceholder: 'Tìm thành phố',
    inputAria: 'Tìm thành phố',
    clearAria: 'Xóa từ khóa',
    searching: 'Đang tìm thành phố…',
    searchingShort: 'Đang tìm…',
    empty: 'Không tìm thấy kết quả',
    emptyFavorites: 'Chưa có thành phố yêu thích',
    favoritesLabel: 'Yêu thích',
    resultsAria: 'Kết quả tìm kiếm',
    removeCityFavoriteAria: 'Bỏ {city} khỏi yêu thích',
    addCityFavoriteAria: 'Thêm {city} vào yêu thích',
    removeFavoriteTitle: 'Bỏ khỏi yêu thích',
    addFavoriteTitle: 'Thêm vào yêu thích',
  },

  // ===========================================================================
  // Khởi chạy lần đầu (chọn thành phố)
  // ===========================================================================
  onboarding: {
    themeLight: 'Sáng',
    themeDark: 'Tối',
    languageAria: 'Ngôn ngữ giao diện',
    title: 'Chọn địa điểm của bạn',
    subtitle: 'Chọn địa điểm để xem dự báo thời tiết. Bạn có thể thay đổi sau.',
    placeholder: 'Ví dụ: Hà Nội, Tokyo, London…',
    locateButton: 'Xác định vị trí của tôi',
    locatingButton: 'Đang xác định vị trí…',
    geoError: 'Không lấy được tọa độ — vui lòng chọn địa điểm từ tìm kiếm',
    popularLabel: 'Thành phố phổ biến',
  },

  // ===========================================================================
  // Cài đặt
  // ===========================================================================
  settings: {
    title: 'Cài đặt',
    reset: 'Đặt lại',
    appearanceTitle: 'Giao diện & dữ liệu',
    languageLabel: 'Ngôn ngữ',
    themeSystem: 'Hệ thống',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    refreshLabel: 'Cập nhật dự báo',
    refreshButton: 'Cập nhật',
    refreshingButton: 'Đang cập nhật…',
    updatedAt: 'Cập nhật lần cuối: {time}',
    updatedLoaded: 'Đã tải dữ liệu',
    updatedNever: 'Chưa từng cập nhật',
    cachedCopyAt: 'Bản lưu lúc {time}',
    cachedCopy: 'Đang hiển thị bản đã lưu',
    refreshErrorWithCache:
      'Không thể cập nhật dự báo. {error} Đang hiển thị dữ liệu đã tải trước đó.',
    refreshErrorNoCache: 'Không thể tải dự báo. {error}',
    offlineCachedBanner:
      'Không có kết nối với dịch vụ thời tiết. Đang hiển thị dữ liệu đã lưu{atTime}.',
    offlineCachedAt: ' lúc {time}',

    unitsTitle: 'Đơn vị đo',
    unitTemp: 'Nhiệt độ',
    unitWind: 'Tốc độ gió',
    unitPressure: 'Áp suất',

    groupTabsTitle: 'Mục điều hướng',
    groupTabsSub: 'Bạn có thể ẩn các tab không cần thiết khỏi menu',
    groupMapLayersTitle: 'Lớp bản đồ',
    groupMapLayersSub: 'Chọn các lớp thời tiết muốn hiển thị trong mục «Bản đồ»',
    groupMapControlsTitle: 'Tùy chọn bản đồ',
    groupMapControlsSub: 'Tùy chỉnh bản đồ theo thói quen của bạn',
    groupHomeTitle: 'Trên trang chủ',
    groupHomeSub: 'Tự sắp xếp các khối trên trang chủ',
    groupMetricsTitle: 'Chỉ số hiển thị',
    groupMetricsSub: 'Áp dụng ngay cho mọi nơi: bảng, thẻ và gợi ý',
    groupExtraTitle: 'Bổ sung',

    miniMapPlacementLabel: 'Vị trí bản đồ thu nhỏ',
    miniMapBelowHourly: 'Dưới mục «Theo giờ»',
    miniMapBelowHero: 'Dưới tóm tắt hiện tại',
    miniMapAuto: 'Tự động',
    miniMapAutoDesc:
      'Nếu dự kiến có mưa trong 2 giờ tới, bản đồ sẽ hiện ngay dưới thời tiết hiện tại. Lúc khác sẽ nằm dưới dự báo theo giờ.',

    resetModalTitle: 'Đặt lại cài đặt?',
    resetModalText:
      'Giao diện, đơn vị đo và tiện ích sẽ trở về mặc định. Danh sách thành phố yêu thích vẫn được giữ nguyên.',

    toggles: {
      tabMap: {
        label: 'Tab «Bản đồ»',
        desc: 'Bản đồ thời tiết tương tác Open-Meteo',
      },
      tabThirtyDay: {
        label: 'Tab «30 ngày»',
        desc: 'Lịch dự báo cho phép chọn từng ngày cụ thể',
      },
      tabUv: {
        label: 'Tab «Chỉ số UV»',
        desc: 'Minh họa hướng dẫn, biểu đồ theo giờ và thang UV',
      },
      mapLayerPrecipitation: {
        label: 'Lượng mưa',
        desc: 'Cường độ mưa và tuyết (mm/h)',
      },
      mapLayerTemperature: {
        label: 'Nhiệt độ',
        desc: 'Nhiệt độ không khí ở độ cao 2 m',
      },
      mapLayerWind: {
        label: 'Gió',
        desc: 'Tốc độ gió và hiệu ứng luồng gió',
      },
      mapLayerPressure: {
        label: 'Áp suất',
        desc: 'Áp suất khí quyển và đường đẳng áp',
      },
      mapLayerSnowDepth: {
        label: 'Độ dày tuyết',
        desc: 'Độ dày lớp tuyết phủ (cm)',
      },
      mapLayerAirQuality: {
        label: 'Không khí (PM2.5)',
        desc: 'Mức độ bụi mịn trong không khí',
      },
      mapZoomButtons: {
        label: 'Nút thu phóng trên bản đồ',
        desc: 'Nút + và − trên bản đồ; thao tác chụm và cuộn chuột luôn hoạt động',
      },
      mapLeftHand: {
        label: 'Chế độ thuận tay trái',
        desc: 'Đổi vị trí các nút trong mục «Bản đồ» sang đối xứng',
      },
      homeHourly: {
        label: 'Theo giờ',
        desc: 'Dự báo trong 24 giờ tới',
      },
      homeMiniMap: {
        label: 'Bản đồ mưa',
        desc: 'Lớp mưa trực tiếp tại thành phố hiện tại',
      },
      homeWellness: {
        label: 'Thời tiết & cảm nhận',
        desc: 'Các thẻ thông số thời tiết chính',
      },
      homeTenDayChart: {
        label: 'Biểu đồ 10 ngày',
        desc: 'Xu hướng thay đổi nhiệt độ trong 10 ngày',
      },
      homeDayCards: {
        label: 'Dự báo chi tiết theo ngày',
        desc: 'Danh sách thẻ với dữ liệu chi tiết từng ngày',
      },
      showDescription: {
        label: 'Mô tả thời tiết bằng chữ',
        desc: 'Ví dụ: «Nhiều mây», «Mưa nhẹ»',
      },
      showFeelsLike: {
        label: 'Cảm giác như',
        desc: 'Nhiệt độ cảm nhận thực tế',
      },
      showWind: {
        label: 'Gió và hướng gió',
        desc: 'Hiển thị tốc độ và hướng gió',
      },
      showWindGusts: {
        label: 'Gió giật',
        desc: 'Chỉ hiện khi gió giật mạnh hơn đáng kể so với tốc độ trung bình',
      },
      showHumidity: {
        label: 'Độ ẩm',
        desc: 'Độ ẩm tương đối của không khí',
      },
      showPressure: {
        label: 'Áp suất',
        desc: 'Theo đơn vị đã chọn (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'Lượng mưa (mm / %)',
        desc: 'Lượng mưa và khả năng xảy ra mưa',
      },
      showDaylight: {
        label: 'Ban ngày',
        desc: 'Giờ bình minh, hoàng hôn và thời lượng ban ngày',
      },
      showUvIndex: {
        label: 'Chỉ số UV',
        desc: 'Mức độ bức xạ tia cực tím',
      },
      showAirQuality: {
        label: 'Chất lượng không khí (AQI)',
        desc: 'Chỉ số ô nhiễm bụi mịn trong không khí',
      },
      showWaterTemp: {
        label: 'Nhiệt độ nước',
        desc: 'Không hiển thị với thành phố không giáp biển',
      },
      showMoonPhase: {
        label: 'Pha mặt trăng',
        desc: 'Hình dạng mặt trăng vào từng ngày',
      },
      hideUvOnHomeWhenLow: {
        label: 'Ẩn khi UV ≤ 2',
        desc: 'Thẻ sẽ tự hiện lại khi chỉ số UV cao hơn',
      },
      enableGeolocation: {
        label: 'Hiện nút «Định vị»',
        desc: 'Chỉ yêu cầu tọa độ khi bạn nhấn nút',
      },
      weatherAnimations: {
        label: 'Hiệu ứng thời tiết',
        desc: 'Ánh nước và chuyển động mưa tuyết ở nền thẻ chính',
      },
    },
  },

  // ===========================================================================
  // Thông báo, biểu ngữ và màn hình tải
  // ===========================================================================
  notices: {
    storageSettingsFull: 'Không thể lưu cài đặt — bộ nhớ cục bộ đã đầy.',
    storageFavoritesFull: 'Không thể lưu thành phố yêu thích — bộ nhớ cục bộ đã đầy.',
    storageActiveCityFull: 'Không thể lưu thành phố đã chọn — bộ nhớ cục bộ đã đầy.',
    geoUnavailable: 'Định vị không khả dụng',
    geoPermissionDenied: 'Chưa cấp quyền truy cập vị trí',
    geoTimeout: 'Không thể xác định tọa độ kịp thời',
    geoFailed: 'Không thể xác định vị trí',
    forecastLoadErrorTitle: 'Không thể tải dự báo: {city}',
    forecastLoading: 'Đang tải dự báo: {city}…',
  },

  // ===========================================================================
  // Lỗi mạng và dịch vụ
  // ===========================================================================
  errors: {
    rateLimited: 'Quá nhiều yêu cầu. Vui lòng thử lại sau một phút.',
    server5xxSearch: 'Dịch vụ tìm kiếm tạm thời không khả dụng (lỗi {code}).',
    server5xxArchive: 'Dịch vụ dữ liệu lưu trữ tạm thời không khả dụng (lỗi {code}).',
    server5xxForecast: 'Dịch vụ thời tiết tạm thời không khả dụng (lỗi {code}).',
    httpGeneric: 'Dịch vụ trả về lỗi ({code}).',
    offline: 'Không có kết nối internet.',
    networkSearch: 'Không thể kết nối dịch vụ tìm kiếm. Hãy kiểm tra kết nối internet.',
    networkArchive: 'Không thể kết nối dịch vụ dữ liệu lưu trữ.',
    networkMap: 'Không thể kết nối dịch vụ bản đồ.',
    networkForecast: 'Không thể kết nối dịch vụ thời tiết. Hãy kiểm tra kết nối internet.',
    timeout: 'Dịch vụ phản hồi quá lâu. Vui lòng thử lại.',
    parseError: 'Nhận được dữ liệu không hợp lệ.',
    genericSearch: 'Không thể thực hiện tìm kiếm. Vui lòng thử lại.',
    genericArchive: 'Không thể tải dữ liệu lưu trữ.',
    genericMap: 'Không thể tải dữ liệu bản đồ.',
    genericForecast: 'Không thể tải dự báo. Vui lòng thử lại.',
  },
};
