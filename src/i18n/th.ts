import type { TranslationDict } from './types';

/**
 * พจนานุกรมภาษาไทยสำหรับอินเทอร์เฟซ Weatherly
 */

export const th: TranslationDict = {
  locale: 'th-TH',
  decimalSep: '.',

  // ===========================================================================
  // ปุ่มทั่วไปและป้ายกำกับสั้น
  // ===========================================================================
  common: {
    appName: 'Weatherly',
    close: 'ปิด',
    cancel: 'ยกเลิก',
    retry: 'ลองอีกครั้ง',
    hide: 'ซ่อน',
    add: 'เพิ่ม',
    moreDetails: 'ดูเพิ่มเติม',
    myLocation: 'ตำแหน่งของฉัน',
    noData: 'ไม่มีข้อมูล',
    now: 'ตอนนี้',
    today: 'วันนี้',
    tomorrow: 'พรุ่งนี้',
    yesterday: 'เมื่อวาน',
    day: 'กลางวัน',
    night: 'กลางคืน',
    pastDay: 'วันที่ผ่านมา',
    pastDayBadge: 'วันที่ผ่านมา',
    factBadge: 'ค่าจริง',
    factBadgeLower: 'ค่าจริง',
    avgShort: 'เฉลี่ย',
    avgForYears: 'เฉลี่ย {years} ปี',
    avgForYearsLower: 'เฉลี่ย {years} ปี',
  },

  // ===========================================================================
  // การนำทางและแถบด้านบน
  // ===========================================================================
  nav: {
    navigationAria: 'การนำทาง',
    sectionsAria: 'หมวดหมู่',
    mobileNavigationAria: 'การนำทางบนมือถือ',
    brandToHomeAria: 'Weatherly — กลับหน้าหลัก',
    toHomeAria: 'กลับหน้าหลัก',
    home: 'หน้าหลัก',
    map: 'แผนที่',
    thirtyDay: '30 วัน',
    uv: 'ดัชนี UV',
    settings: 'ตั้งค่า',
    favorites: 'รายการโปรด',
    searchCityAria: 'ค้นหาเมือง · {city}',
    locateMe: 'ระบุตำแหน่ง',
    locating: 'กำลังค้นหา…',
    locatingShort: 'กำลังระบุ…',
    refreshForecastAria: 'อัปเดตพยากรณ์อากาศ',
    lightThemeTitle: 'ธีมสว่าง',
    darkThemeTitle: 'ธีมมืด',
    enableLightThemeAria: 'เปิดธีมสว่าง',
    enableDarkThemeAria: 'เปิดธีมมืด',
    toggleThemeTitle: 'สลับธีม',
    removeFavoriteAria: 'ลบออกจากรายการโปรด · {city}',
    addFavoriteAria: 'เพิ่มในรายการโปรด · {city}',
  },

  // ===========================================================================
  // หน่วยวัดและทิศทาง
  // ===========================================================================
  units: {
    tempC: '°C',
    tempF: '°F',
    windMs: 'ม./วิ.',
    windKmh: 'กม./ชม.',
    pressureMmhg: 'mmHg',
    pressureHpa: 'hPa',
    precipMm: 'มม.',
    precipMmPerHour: 'มม./ชม.',
    snowCm: 'ซม.',
    airPmUnit: 'µg/m³',
    compass: ['เหนือ', 'ตอ.น.', 'ตอ.', 'ตอ.ต.', 'ใต้', 'ตต.ต.', 'ตต.', 'ตต.น.'],
  },

  // ===========================================================================
  // วันที่ วันในสัปดาห์ และช่วงเวลากลางวัน
  // ===========================================================================
  dates: {
    weekdaysShort: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
    weekdaysFull: [
      'วันอาทิตย์',
      'วันจันทร์',
      'วันอังคาร',
      'วันพุธ',
      'วันพฤหัสบดี',
      'วันศุกร์',
      'วันเสาร์',
    ],
    weekdaysCalendar: ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'],
    monthsGenitive: [
      'มกราคม',
      'กุมภาพันธ์',
      'มีนาคม',
      'เมษายน',
      'พฤษภาคม',
      'มิถุนายน',
      'กรกฎาคม',
      'สิงหาคม',
      'กันยายน',
      'ตุลาคม',
      'พฤศจิกายน',
      'ธันวาคม',
    ],
    monthsShort: [
      'ม.ค.',
      'ก.พ.',
      'มี.ค.',
      'เม.ย.',
      'พ.ค.',
      'มิ.ย.',
      'ก.ค.',
      'ส.ค.',
      'ก.ย.',
      'ต.ค.',
      'พ.ย.',
      'ธ.ค.',
    ],
    dayMonthShort: '{day} {month}',
    dayMonthFull: '{day} {month}',
    dayWithWeekday: '{dayMonth} ({wd})',
    relativeDay: '{wd} {day}',
    durationHoursMin: '{h} ชม. {m} นาที',
    polarNight: 'กลางคืนขั้วโลก',
    polarDay: 'กลางวันขั้วโลก',
    sunNeverRises: 'ดวงอาทิตย์ไม่ขึ้น',
    sunNeverSets: 'ดวงอาทิตย์ไม่ตก',
    daysPlural: {
      one: '{n} วัน',
      few: '{n} วัน',
      many: '{n} วัน',
    },
  },

  // ===========================================================================
  // ช่วงเวลาของวัน
  // ===========================================================================
  dayParts: {
    morning: 'เช้า',
    day: 'กลางวัน',
    evening: 'เย็น',
    night: 'กลางคืน',
  },

  // ===========================================================================
  // คำอธิบายสภาพอากาศ (รหัส WMO)
  // ===========================================================================
  wmo: {
    0: { label: 'ท้องฟ้าแจ่มใส', shortLabel: 'แจ่มใส' },
    1: { label: 'แจ่มใสเป็นส่วนใหญ่', shortLabel: 'เมฆน้อย' },
    2: { label: 'มีเมฆบางส่วน', shortLabel: 'มีเมฆ' },
    3: { label: 'มีเมฆมาก', shortLabel: 'ครึ้ม' },
    45: { label: 'หมอก', shortLabel: 'หมอก' },
    48: { label: 'หมอกเยือกแข็ง', shortLabel: 'หมอก' },
    51: { label: 'ฝนปรอยเบา', shortLabel: 'ฝนปรอย' },
    53: { label: 'ฝนปรอย', shortLabel: 'ฝนปรอย' },
    55: { label: 'ฝนปรอยหนาแน่น', shortLabel: 'ฝนปรอย' },
    56: { label: 'ฝนปรอยเยือกแข็ง', shortLabel: 'ฝนน้ำแข็ง' },
    57: { label: 'ฝนปรอยเยือกแข็งหนัก', shortLabel: 'ฝนน้ำแข็ง' },
    61: { label: 'ฝนตกเล็กน้อย', shortLabel: 'ฝนเบา' },
    63: { label: 'ฝนตก', shortLabel: 'ฝนตก' },
    65: { label: 'ฝนตกหนัก', shortLabel: 'ฝนหนัก' },
    66: { label: 'ฝนเยือกแข็ง', shortLabel: 'ฝนน้ำแข็ง' },
    67: { label: 'ฝนเยือกแข็งหนัก', shortLabel: 'ฝนน้ำแข็ง' },
    71: { label: 'หิมะตกเล็กน้อย', shortLabel: 'หิมะ' },
    73: { label: 'หิมะตก', shortLabel: 'หิมะ' },
    75: { label: 'หิมะตกหนัก', shortLabel: 'หิมะหนัก' },
    77: { label: 'เกล็ดหิมะ', shortLabel: 'หิมะ' },
    80: { label: 'ฝนฟ้าคะนองเล็กน้อย', shortLabel: 'ฝนโปรย' },
    81: { label: 'ฝนตกเป็นช่วง', shortLabel: 'ฝนซู่' },
    82: { label: 'ฝนตกหนักเป็นช่วง', shortLabel: 'ฝนหนัก' },
    85: { label: 'หิมะตกเป็นช่วง', shortLabel: 'หิมะ' },
    86: { label: 'หิมะตกหนักเป็นช่วง', shortLabel: 'หิมะหนัก' },
    95: { label: 'พายุฝนฟ้าคะนอง', shortLabel: 'พายุฝน' },
    96: { label: 'พายุฝนฟ้าคะนองกับลูกเห็บ', shortLabel: 'ลูกเห็บ' },
    99: { label: 'พายุฝนฟ้าคะนองรุนแรงกับลูกเห็บ', shortLabel: 'ลูกเห็บ' },
    fallback: { label: 'มีเมฆบางส่วน', shortLabel: 'มีเมฆ' },
    noData: { label: 'ไม่มีข้อมูล', shortLabel: '—' },
  },

  // ===========================================================================
  // คุณภาพอากาศ (AQI และ PM2.5)
  // ===========================================================================
  aqi: {
    excellent: 'ดีมาก',
    good: 'ดี',
    moderate: 'ปานกลาง',
    poor: 'แย่',
    veryPoor: 'แย่มาก',
    hazardous: 'อันตราย',
  },

  pm25Quality: {
    excellent: 'ดีมาก',
    good: 'ดี',
    moderate: 'ปานกลาง',
    poor: 'แย่',
    veryPoor: 'แย่มาก',
    hazardous: 'อันตราย',
  },

  // ===========================================================================
  // ข้างขึ้นข้างแรม
  // ===========================================================================
  moon: {
    newMoon: 'จันทร์ดับ',
    waxingCrescent: 'ข้างขึ้นเสี้ยว',
    firstQuarter: 'ขึ้น 8 ค่ำ',
    waxingGibbous: 'ข้างขึ้นค่อนดวง',
    fullMoon: 'จันทร์เพ็ญ',
    waningGibbous: 'ข้างแรมค่อนดวง',
    lastQuarter: 'แรม 8 ค่ำ',
    waningCrescent: 'ข้างแรมเสี้ยว',
  },

  // ===========================================================================
  // หน้าหลัก
  // ===========================================================================
  home: {
    feelsLike: 'รู้สึกเหมือน {temp}',
    hourlyTitle: 'รายชั่วโมง',
    hourlyAria: 'พยากรณ์อากาศรายชั่วโมง',
    hourlyEarlier: 'ก่อนหน้า',
    hourlyLater: 'ถัดไป',
    wellnessTitle: 'อากาศและสุขภาพ',
    uvLowLink: 'ตอนนี้ UV ต่ำ ({uv}) →',
    tenDayTitle: '10 วันข้างหน้า',

    // การ์ด «อากาศและสุขภาพ»
    windTitle: 'ลม',
    windDirEmpty: 'ทิศลม —',
    windGustsUpTo: ' · ลมกระโชก {gust}',
    humidityTitle: 'ความชื้น',
    cloudCover: 'เมฆปกคลุม {value}',
    cloudCoverEmpty: 'เมฆปกคลุม —',
    pressureTitle: 'ความกดอากาศ',
    pressureLow: 'ต่ำ',
    pressureHigh: 'สูง',
    pressureNormal: 'ปกติ',
    daylightTitle: 'เวลากลางวัน',
    uvTitle: 'ดัชนี UV',
    uvMaxShort: '· สูงสุด {value}',
    airTitle: 'อากาศ',
    waterTitle: 'น้ำทะเล',
    waterSubtitle: 'อุณหภูมิผิวน้ำ',
    moonTitle: 'ข้างขึ้นข้างแรม',

    // แผนที่ขนาดเล็กในหน้าหลัก
    miniMapTitle: 'แผนที่ฝน',
    miniMapLayerUnavailable: ' · เลเยอร์ไม่พร้อมใช้งาน',
    miniMapOpen: 'เปิดดู',
    miniMapAria: 'แผนที่ฝนขนาดเล็ก · {city} เปิดแผนที่เต็มหน้าจอ',
    miniMapFallback: 'แผนที่ขนาดเล็กไม่พร้อมใช้งานชั่วคราว — กรุณาใช้แท็บ «แผนที่»',

    // คำแนะนำสั้นใต้อุณหภูมิ (Hero)
    hints: {
      precipNouns: {
        thunder: { subject: 'พายุฝนฟ้าคะนอง', verbStop: 'จะสงบลง', verbStart: 'คาดว่าจะมี' },
        heavySnow: { subject: 'หิมะตกหนัก', verbStop: 'จะเบาลง', verbStart: 'คาดว่าจะมี' },
        snow: { subject: 'หิมะ', verbStop: 'จะหยุดตก', verbStart: 'คาดว่าจะมี' },
        freezingRain: { subject: 'ฝนเยือกแข็ง', verbStop: 'จะหยุดตก', verbStart: 'คาดว่าจะมี' },
        drizzle: { subject: 'ฝนปรอย', verbStop: 'จะหยุดตก', verbStart: 'คาดว่าจะมี' },
        heavyRain: { subject: 'ฝนตกหนัก', verbStop: 'จะเบาลง', verbStart: 'คาดว่าจะมี' },
        rain: { subject: 'ฝน', verbStop: 'จะหยุดตก', verbStart: 'คาดว่าจะมี' },
        generic: { subject: 'ฝน', verbStop: 'จะหยุดตก', verbStart: 'คาดว่าจะมี' },
      },
      soonMinutes: 'อีกประมาณ {mins} นาที',
      soonOneHour: 'อีกประมาณ 1 ชม.',
      soonTwoHours: 'อีกประมาณ 2 ชม.',
      soonHoursMin: 'อีกประมาณ {h} ชม. {rem} นาที',
      stopSoon: '{when} {subject}{verbStop}',
      stopAt: 'ภายใน {time} {subject}{verbStop}',
      continuesHours: 'คาดว่าจะมี{subject}ต่อเนื่องอีกหลายชั่วโมง',
      startSoon: '{when} {verbStart}{subject}',
      startAfter: 'หลัง {time} {verbStart}{subject}',
      fogClearsAt: 'ภายใน {time} หมอกจะจางลง',
      fogContinues: 'หมอกจะยังคงอยู่ต่อเนื่องอีกหลายชั่วโมง',
      nightCooling: 'ช่วงเช้าอากาศจะเย็นลงถึง {temp}',
      dryUntilSunset: 'ไม่มีฝนจนถึงพระอาทิตย์ตก',
      dryNextHours: 'ไม่มีฝนในอีกหลายชั่วโมงข้างหน้า',
      currentPrecipPerHour: 'ปริมาณฝน: {amount}/ชม.',
      currentPrecipMins: 'ปริมาณฝนใน {mins} นาที: {amount}',
      currentPrecipHours: 'ปริมาณฝนใน {hours} ชม.: {amount}',
      currentPrecip: 'ปริมาณฝน: {amount}',
    },
  },

  // ===========================================================================
  // การ์ดรายวัน (เดสก์ท็อป, มือถือ, เส้นโค้งดวงอาทิตย์, ป๊อปโอเวอร์)
  // ===========================================================================
  dayCard: {
    colTime: 'เวลา',
    colWeather: 'สภาพอากาศ',
    colFeelsLike: 'รู้สึก',
    colWind: 'ลม, {unit}',
    colHumidity: 'ความชื้น',
    colPressure: 'ความกด, {unit}',
    colPrecip: 'ฝน',
    gustsTitle: 'ลมกระโชกสูงสุด {value} {unit}',
    sideUv: 'ดัชนี UV',
    sideUvMax: 'ดัชนี UV (สูงสุด)',
    sideAqi: 'อากาศ (AQI)',
    sideWaterTemp: 'อุณหภูมิน้ำ',
    sideMoon: 'ดวงจันทร์',
    sideMoonPhase: 'ข้างขึ้นข้างแรม',
    waterShort: 'น้ำ {temp}',
    uvShort: 'UV {value} · {level}',
    daylightLabel: 'เวลากลางวัน',
    sunrise: 'พระอาทิตย์ขึ้น',
    sunset: 'พระอาทิตย์ตก',

    // หน้าจอรายละเอียดรายวันบนมือถือ
    mobileDateRailAria: 'เลือกวันที่พยากรณ์',
    mobileTempTitle: 'อุณหภูมิ, {unit}',
    mobileFeelsNote: 'ด้านล่างคืออุณหภูมิที่รู้สึกได้',
    mobilePrecipTitle: 'โอกาสเกิดฝน',
    mobileWindTitle: 'ลม, {unit}',
    mobileGustsNote: '↑ ลมกระโชก',
    mobilePressureTitle: 'ความกดอากาศ, {unit}',
    mobileHumidityTitle: 'ความชื้น',
    mobileUvTitle: 'ดัชนี UV',
  },

  // ===========================================================================
  // หมวด «30 วัน»
  // ===========================================================================
  thirtyDay: {
    title: '30 วัน',
    legendForecastUntil: 'พยากรณ์ถึง {date} ({days})',
    legendForecastGeneric: 'พยากรณ์จาก Open-Meteo',
    legendClimate: 'ค่าเฉลี่ย 10 ปี',
    archiveLoading: 'กำลังโหลดข้อมูลเฉลี่ยย้อนหลัง 10 ปี',
    archiveError: 'ข้อมูลย้อนหลังไม่พร้อมใช้งานชั่วคราว {error}',
    climateDivider: 'ตั้งแต่ {date} — ค่าเฉลี่ย 10 ปี',
    cellSourceClimate: 'ค่าเฉลี่ย 10 ปี',
    cellSourceForecast: 'พยากรณ์',
    cellSourcePast: 'วันที่ผ่านมา',
    cellAriaDay: '{todayPrefix}{date}, {source}, กลางวัน {dayTemp}, กลางคืน {nightTemp}',
    cellAriaEmpty: '{date}, ไม่มีข้อมูล',
    sheetTitleForecast: 'พยากรณ์รายวัน',
    sheetTitleClimate: 'ค่าเฉลี่ยสภาพอากาศ',
    sheetTitlePast: 'วันที่ผ่านมา',
    sheetClimateNote:
      'ค่าเฉลี่ยสภาพภูมิอากาศจากคลังข้อมูล ERA5 ย้อนหลัง {years} ปี เป็นสถิติในอดีต ไม่ใช่การพยากรณ์ที่แม่นยำ',
    sheetAction: 'ดูเพิ่มเติม',
  },

  // ===========================================================================
  // หมวด «ดัชนี UV»
  // ===========================================================================
  uv: {
    title: 'ดัชนี UV',
    daySelectorAria: 'เลือกวันสำหรับดัชนี UV',
    noDataTitle: 'ไม่มีข้อมูลดัชนี UV',
    noDataDesc: 'พยากรณ์ดัชนี UV รายวันสำหรับเมืองนี้ไม่พร้อมใช้งานชั่วคราว',
    dayNoDataTitle: 'ดัชนี UV · {day}',
    dayNoDataDesc: 'ไม่มีข้อมูลดัชนี UV สำหรับวันที่เลือก',
    kickerCurrent: 'วันนี้ · ตอนนี้ ({time})',
    kickerDailyMax: '{day} · สูงสุดของวัน',
    dailyMaxWithPeak: 'สูงสุดของวัน {uv} · ราว {time}',
    dailyMaxOnly: 'สูงสุดของวัน {uv}',
    peakAround: 'สูงสุดราว {time}',
    hourlyTitle: 'รายชั่วโมง',
    hourlyUnavailable: 'ไม่มีข้อมูลดัชนี UV รายชั่วโมง',
    hourlyPeakWithTier: 'สูงสุดราว {peakTime} · «{level}» ตั้งแต่ {tierTime}',
    hourlyLowAllDay: 'ต่ำตลอดวัน (0)',
    hourlyNoData: 'ไม่มีข้อมูลรายชั่วโมงสำหรับวันที่เลือก',
    legendNow: 'ตอนนี้',
    legendPeak: 'สูงสุด',
    barStatusNow: 'ตอนนี้',
    barStatusPeak: 'สูงสุดของวัน',
    barStatusUv: 'UV {uv}',
    barStatusNoData: 'ไม่มีข้อมูล',
    scaleTitle: 'ระดับดัชนี UV',
    modalLevelsAria: 'ระดับดัชนี UV',

    levels: {
      low: {
        label: 'ต่ำ',
        shortLabel: 'ต่ำ',
        advice: 'ไม่จำเป็นต้องป้องกันเป็นพิเศษ สามารถทำกิจกรรมกลางแจ้งได้ตามปกติ',
        protections: {
          glasses: 'แว่นกันแดดเมื่อแดดจ้า',
        },
      },
      moderate: {
        label: 'ปานกลาง',
        shortLabel: 'ปานกลาง',
        advice: 'ช่วงกลางวันควรอยู่ในที่ร่มและทาครีมกันแดด SPF 30+',
        protections: {
          spf: 'SPF 30+',
          glasses: 'แว่นกันแดด',
          hat: 'หมวก',
        },
      },
      high: {
        label: 'สูง',
        shortLabel: 'สูง',
        advice: 'ควรทา SPF 50+ สวมแว่นกันแดดและหมวก หลีกเลี่ยงแดดจัดช่วง 11:00–16:00 น.',
        protections: {
          spf: 'SPF 50+',
          hat: 'หมวก',
          glasses: 'แว่นกันแดด',
          shade: 'หลบแดดช่วงกลางวัน',
        },
      },
      'very-high': {
        label: 'สูงมาก',
        shortLabel: 'สูงมาก',
        advice: 'เสี่ยงผิวไหม้ได้ใน 15–25 นาที ควรป้องกันเต็มที่และอยู่ในที่ร่ม',
        protections: {
          spf: 'SPF 50+',
          hat: 'หมวก',
          glasses: 'แว่นกันแดด',
          clothes: 'เสื้อผ้ามิดชิด',
          shade: 'ในอาคาร / ที่ร่ม',
        },
      },
      extreme: {
        label: 'อันตราย',
        shortLabel: 'อันตราย',
        advice: 'การอยู่กลางแดดโดยตรงเป็นอันตราย ช่วงกลางวันควรอยู่ในอาคาร',
        protections: {
          shade: 'อยู่ในอาคาร',
          spf: 'SPF 50+',
          clothes: 'เสื้อผ้ามิดชิด',
          hat: 'หมวก',
          glasses: 'แว่นกันแดด',
        },
      },
    },
  },

  // ===========================================================================
  // แผนที่อากาศ
  // ===========================================================================
  map: {
    layers: {
      precipitation: 'ปริมาณฝน',
      temperature: 'อุณหภูมิ',
      wind: 'ลม',
      pressure: 'ความกดอากาศ',
      snow_depth: 'ความหนาหิมะ',
      air_quality: 'อากาศ (PM2.5)',
    },
    layersAria: 'เลเยอร์แผนที่',
    controlsAria: 'ควบคุมแผนที่',
    zoomIn: 'ซูมเข้า',
    zoomOut: 'ซูมออก',
    recenterCity: 'กลับไปยังตำแหน่งปัจจุบัน',
    pause: 'หยุดชั่วคราว',
    play: 'เล่น',
    prevStep: 'ช่วงเวลาก่อนหน้า',
    nextStep: 'ช่วงเวลาถัดไป',
    timelineAria: 'เวลาบนแผนที่',
    closeProbeAria: 'ปิดคำอธิบาย',
    mobileScaleAria: 'แถบระดับ: {layer}, {unit}',
    allLayersDisabled: 'เลเยอร์แผนที่ทั้งหมดถูกปิดอยู่ — เปิดเลเยอร์ที่ต้องการใน «ตั้งค่า»',
    layerUnsupported: 'โมเดลปัจจุบันไม่รองรับเลเยอร์ที่เลือก',
    loadingLayer: 'กำลังโหลดเลเยอร์…',
    loadingLayerShown: ' (กำลังแสดง {layer}, {time})',
    loadingLayers: 'กำลังโหลดเลเยอร์…',
    modelPrefix: 'โมเดล: ',
    unavailableTitle: 'แผนที่ไม่พร้อมใช้งาน',
    unavailableFallbackNote: 'ส่วนอื่นของแอปยังคงใช้งานได้ตามปกติ',
    webglError: 'แผนที่ไม่พร้อมใช้งาน (WebGL2): {message}',
    webglGenericError: 'ไม่สามารถเริ่มต้นแผนที่ WebGL2 ได้',
    basemapError: 'ไม่สามารถโหลดแผนที่พื้นฐานได้',
    layerAttachError: 'ไม่สามารถเพิ่มเลเยอร์แผนที่ได้',
    layerLoadError: 'เกิดข้อผิดพลาดในการโหลดเลเยอร์อากาศ',
    layerUpdateError: 'เกิดข้อผิดพลาดในการอัปเดตเลเยอร์อากาศ',
    manifestError: 'ไม่สามารถโหลดข้อมูลแผนที่อากาศ Open-Meteo ได้',
    invalidManifestError: 'ข้อมูลแผนที่ไม่ถูกต้อง ({modelId})',
  },

  // ===========================================================================
  // ค้นหาเมืองและรายการโปรด (หน้าต่างป๊อปอัป)
  // ===========================================================================
  search: {
    modalTitle: 'เมือง',
    inputPlaceholder: 'ค้นหาเมือง',
    inputAria: 'ค้นหาเมือง',
    clearAria: 'ล้างคำค้นหา',
    searching: 'กำลังค้นหาเมือง…',
    searchingShort: 'กำลังค้นหา…',
    empty: 'ไม่พบผลลัพธ์',
    emptyFavorites: 'ยังไม่มีเมืองโปรด',
    favoritesLabel: 'รายการโปรด',
    resultsAria: 'ผลการค้นหา',
    removeCityFavoriteAria: 'ลบ {city} ออกจากรายการโปรด',
    addCityFavoriteAria: 'เพิ่ม {city} ในรายการโปรด',
    removeFavoriteTitle: 'ลบออกจากรายการโปรด',
    addFavoriteTitle: 'เพิ่มในรายการโปรด',
  },

  // ===========================================================================
  // เปิดใช้งานครั้งแรก (เลือกเมือง)
  // ===========================================================================
  onboarding: {
    themeLight: 'สว่าง',
    themeDark: 'มืด',
    languageAria: 'ภาษาของแอป',
    title: 'เลือกพื้นที่ของคุณ',
    subtitle: 'เลือกเมืองหรือพื้นที่เพื่อดูพยากรณ์อากาศ คุณสามารถเปลี่ยนได้ภายหลัง',
    placeholder: 'เช่น กรุงเทพฯ, โตเกียว, ลอนดอน…',
    locateButton: 'ระบุตำแหน่งของฉัน',
    locatingButton: 'กำลังระบุตำแหน่ง…',
    geoError: 'ไม่สามารถรับพิกัดได้ — กรุณาเลือกพื้นที่จากการค้นหา',
    popularLabel: 'เมืองยอดนิยม',
  },

  // ===========================================================================
  // ตั้งค่า
  // ===========================================================================
  settings: {
    title: 'ตั้งค่า',
    reset: 'รีเซ็ต',
    appearanceTitle: 'รูปลักษณ์และข้อมูล',
    languageLabel: 'ภาษา',
    themeSystem: 'ตามระบบ',
    themeLight: 'สว่าง',
    themeDark: 'มืด',
    refreshLabel: 'อัปเดตพยากรณ์อากาศ',
    refreshButton: 'อัปเดต',
    refreshingButton: 'กำลังอัปเดต…',
    updatedAt: 'อัปเดตล่าสุด: {time}',
    updatedLoaded: 'โหลดข้อมูลแล้ว',
    updatedNever: 'ยังไม่เคยอัปเดต',
    cachedCopyAt: 'ข้อมูลที่บันทึกไว้เมื่อ {time}',
    cachedCopy: 'กำลังแสดงข้อมูลที่บันทึกไว้',
    refreshErrorWithCache:
      'ไม่สามารถอัปเดตพยากรณ์อากาศได้ {error} กำลังแสดงข้อมูลที่โหลดไว้ก่อนหน้า',
    refreshErrorNoCache: 'ไม่สามารถโหลดพยากรณ์อากาศได้ {error}',
    offlineCachedBanner:
      'ไม่สามารถเชื่อมต่อบริการสภาพอากาศได้ กำลังแสดงข้อมูลที่บันทึกไว้{atTime}',
    offlineCachedAt: ' เมื่อ {time}',

    unitsTitle: 'หน่วยวัด',
    unitTemp: 'อุณหภูมิ',
    unitWind: 'ความเร็วลม',
    unitPressure: 'ความกดอากาศ',

    groupTabsTitle: 'แท็บการนำทาง',
    groupTabsSub: 'ซ่อนแท็บที่ไม่จำเป็นออกจากเมนูได้',
    groupMapLayersTitle: 'เลเยอร์แผนที่',
    groupMapLayersSub: 'เลือกเลเยอร์สภาพอากาศที่ต้องการแสดงในหน้า «แผนที่»',
    groupMapControlsTitle: 'ตัวเลือกแผนที่',
    groupMapControlsSub: 'ปรับแต่งการใช้งานแผนที่ให้เหมาะกับคุณ',
    groupHomeTitle: 'หน้าหลัก',
    groupHomeSub: 'จัดเรียงส่วนต่างๆ บนหน้าหลักได้ตามต้องการ',
    groupMetricsTitle: 'ค่าที่แสดง',
    groupMetricsSub: 'มีผลทันทีทุกจุด ทั้งตาราง การ์ด และคำแนะนำ',
    groupExtraTitle: 'เพิ่มเติม',

    miniMapPlacementLabel: 'ตำแหน่งแผนที่ขนาดเล็ก',
    miniMapBelowHourly: 'ใต้ส่วน «รายชั่วโมง»',
    miniMapBelowHero: 'ใต้สรุปอากาศปัจจุบัน',
    miniMapAuto: 'อัตโนมัติ',
    miniMapAutoDesc:
      'หากคาดว่าจะมีฝนหรือหิมะในอีก 2 ชั่วโมงข้างหน้า แผนที่จะแสดงใต้สภาพอากาศปัจจุบันทันที ส่วนเวลาอื่นจะอยู่ใต้พยากรณ์รายชั่วโมง',

    resetModalTitle: 'รีเซ็ตการตั้งค่า?',
    resetModalText:
      'ธีม หน่วยวัด และวิดเจ็ตจะกลับไปเป็นค่าเริ่มต้น เมืองโปรดของคุณจะยังคงอยู่',

    toggles: {
      tabMap: {
        label: 'แท็บ «แผนที่»',
        desc: 'แผนที่สภาพอากาศแบบโต้ตอบจาก Open-Meteo',
      },
      tabThirtyDay: {
        label: 'แท็บ «30 วัน»',
        desc: 'ปฏิทินที่เลือกดูรายละเอียดแต่ละวันได้',
      },
      tabUv: {
        label: 'แท็บ «ดัชนี UV»',
        desc: 'ภาพประกอบคำแนะนำ กราฟรายชั่วโมง และตารางระดับ',
      },
      mapLayerPrecipitation: {
        label: 'ปริมาณฝน',
        desc: 'ความแรงของฝนและหิมะ (มม./ชม.)',
      },
      mapLayerTemperature: {
        label: 'อุณหภูมิ',
        desc: 'อุณหภูมิอากาศที่ความสูง 2 เมตร',
      },
      mapLayerWind: {
        label: 'ลม',
        desc: 'ความเร็วลมและแอนิเมชันทิศทางลม',
      },
      mapLayerPressure: {
        label: 'ความกดอากาศ',
        desc: 'ความกดอากาศและเส้นความกดอากาศเท่า',
      },
      mapLayerSnowDepth: {
        label: 'ความหนาหิมะ',
        desc: 'ความลึกของหิมะที่ปกคลุมพื้นดิน (ซม.)',
      },
      mapLayerAirQuality: {
        label: 'อากาศ (PM2.5)',
        desc: 'ระดับฝุ่นละอองขนาดเล็กในอากาศ',
      },
      mapZoomButtons: {
        label: 'ปุ่มซูมบนแผนที่',
        desc: 'แสดงปุ่ม + และ − บนแผนที่ การซูมด้วยนิ้วและลูกกลิ้งใช้งานได้เสมอ',
      },
      mapLeftHand: {
        label: 'โหมดมือซ้าย',
        desc: 'สลับตำแหน่งปุ่มในหน้า «แผนที่» เป็นด้านตรงข้าม',
      },
      homeHourly: {
        label: 'รายชั่วโมง',
        desc: 'พยากรณ์อากาศ 24 ชั่วโมงข้างหน้า',
      },
      homeMiniMap: {
        label: 'แผนที่ฝน',
        desc: 'เลเยอร์ฝนแบบเรียลไทม์เหนือเมืองปัจจุบัน',
      },
      homeWellness: {
        label: 'อากาศและสุขภาพ',
        desc: 'การ์ดแสดงค่าสภาพอากาศสำคัญต่างๆ',
      },
      homeTenDayChart: {
        label: 'กราฟ 10 วัน',
        desc: 'แนวโน้มการเปลี่ยนแปลงอุณหภูมิใน 10 วัน',
      },
      homeDayCards: {
        label: 'พยากรณ์ละเอียดรายวัน',
        desc: 'รายการการ์ดพร้อมข้อมูลละเอียดของแต่ละวัน',
      },
      showDescription: {
        label: 'คำอธิบายสภาพอากาศ',
        desc: 'เช่น «มีเมฆมาก», «ฝนตกเล็กน้อย»',
      },
      showFeelsLike: {
        label: 'รู้สึกเหมือน',
        desc: 'อุณหภูมิที่ร่างกายรู้สึกจริง',
      },
      showWind: {
        label: 'ลมและทิศทาง',
        desc: 'แสดงความเร็วและทิศทางลม',
      },
      showWindGusts: {
        label: 'ลมกระโชก',
        desc: 'แสดงเมื่อลมกระโชกแรงกว่าความเร็วเฉลี่ยอย่างชัดเจน',
      },
      showHumidity: {
        label: 'ความชื้น',
        desc: 'ความชื้นสัมพัทธ์ในอากาศ',
      },
      showPressure: {
        label: 'ความกดอากาศ',
        desc: 'ตามหน่วยที่เลือก (mmHg / hPa)',
      },
      showPrecipitation: {
        label: 'ปริมาณฝน (มม. / %)',
        desc: 'ปริมาณและโอกาสเกิดฝนหรือหิมะ',
      },
      showDaylight: {
        label: 'เวลากลางวัน',
        desc: 'เวลาพระอาทิตย์ขึ้น ตก และระยะเวลากลางวัน',
      },
      showUvIndex: {
        label: 'ดัชนี UV',
        desc: 'ระดับรังสีอัลตราไวโอเลต',
      },
      showAirQuality: {
        label: 'คุณภาพอากาศ (AQI)',
        desc: 'ดัชนีมลพิษจากฝุ่นละอองขนาดเล็ก',
      },
      showWaterTemp: {
        label: 'อุณหภูมิน้ำ',
        desc: 'ไม่แสดงสำหรับเมืองที่ไม่ได้อยู่ติดทะเล',
      },
      showMoonPhase: {
        label: 'ข้างขึ้นข้างแรม',
        desc: 'ลักษณะดวงจันทร์ในแต่ละวัน',
      },
      hideUvOnHomeWhenLow: {
        label: 'ซ่อนเมื่อ UV ≤ 2',
        desc: 'การ์ดจะแสดงขึ้นมาเองเมื่อค่า UV สูงขึ้น',
      },
      enableGeolocation: {
        label: 'แสดงปุ่ม «ระบุตำแหน่ง»',
        desc: 'ขอพิกัดเฉพาะเมื่อคุณกดปุ่มเท่านั้น',
      },
      weatherAnimations: {
        label: 'แอนิเมชันสภาพอากาศ',
        desc: 'แสงสะท้อนผิวน้ำและการเคลื่อนไหวของฝนหิมะบนพื้นหลังการ์ดหลัก',
      },
    },
  },

  // ===========================================================================
  // การแจ้งเตือน แบนเนอร์ และหน้าจอโหลด
  // ===========================================================================
  notices: {
    storageSettingsFull: 'ไม่สามารถบันทึกการตั้งค่าได้ — พื้นที่จัดเก็บในเครื่องเต็ม',
    storageFavoritesFull: 'ไม่สามารถบันทึกเมืองโปรดได้ — พื้นที่จัดเก็บในเครื่องเต็ม',
    storageActiveCityFull: 'ไม่สามารถบันทึกเมืองที่เลือกได้ — พื้นที่จัดเก็บในเครื่องเต็ม',
    geoUnavailable: 'บริการระบุตำแหน่งไม่พร้อมใช้งาน',
    geoPermissionDenied: 'ไม่ได้รับอนุญาตให้เข้าถึงตำแหน่ง',
    geoTimeout: 'ไม่สามารถระบุพิกัดได้ทันเวลา',
    geoFailed: 'ไม่สามารถระบุตำแหน่งได้',
    forecastLoadErrorTitle: 'ไม่สามารถโหลดพยากรณ์อากาศ: {city}',
    forecastLoading: 'กำลังโหลดพยากรณ์อากาศ: {city}…',
  },

  // ===========================================================================
  // ข้อผิดพลาดของเครือข่ายและบริการ
  // ===========================================================================
  errors: {
    rateLimited: 'มีคำขอมากเกินไป กรุณาลองใหม่อีกครั้งในหนึ่งนาที',
    server5xxSearch: 'บริการค้นหาไม่พร้อมใช้งานชั่วคราว (ข้อผิดพลาด {code})',
    server5xxArchive: 'บริการข้อมูลย้อนหลังไม่พร้อมใช้งานชั่วคราว (ข้อผิดพลาด {code})',
    server5xxForecast: 'บริการสภาพอากาศไม่พร้อมใช้งานชั่วคราว (ข้อผิดพลาด {code})',
    httpGeneric: 'บริการส่งคืนข้อผิดพลาด ({code})',
    offline: 'ไม่มีการเชื่อมต่ออินเทอร์เน็ต',
    networkSearch: 'ไม่สามารถเชื่อมต่อบริการค้นหาได้ กรุณาตรวจสอบอินเทอร์เน็ต',
    networkArchive: 'ไม่สามารถเชื่อมต่อบริการข้อมูลย้อนหลังได้',
    networkMap: 'ไม่สามารถเชื่อมต่อบริการแผนที่ได้',
    networkForecast: 'ไม่สามารถเชื่อมต่อบริการสภาพอากาศได้ กรุณาตรวจสอบอินเทอร์เน็ต',
    timeout: 'บริการตอบสนองช้าเกินไป กรุณาลองใหม่อีกครั้ง',
    parseError: 'ได้รับข้อมูลไม่ถูกต้อง',
    genericSearch: 'ไม่สามารถค้นหาได้ กรุณาลองใหม่อีกครั้ง',
    genericArchive: 'ไม่สามารถโหลดข้อมูลย้อนหลังได้',
    genericMap: 'ไม่สามารถโหลดข้อมูลแผนที่ได้',
    genericForecast: 'ไม่สามารถโหลดพยากรณ์อากาศได้ กรุณาลองใหม่อีกครั้ง',
  },
};
