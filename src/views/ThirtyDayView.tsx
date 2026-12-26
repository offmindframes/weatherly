import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Droplets,
  Gauge,
  Leaf,
  Sun,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import { aqiGradeIndex, WindArrowIcon } from '../components/DayPartCard';
import { MoonPhaseIcon } from '../components/MoonPhaseIcon';
import { WeatherIcon } from '../components/WeatherIcon';
import { fmt, t } from '../i18n';
import { AppSettings, UnifiedDay } from '../types/weather';
import {
  aqiLabel,
  formatDayMonthFull,
  formatDayMonthShort,
  formatDaysCountRu,
  formatDayWithWeekday,
  formatPercent,
  formatPrecip,
  formatPressure,
  formatTemp,
  formatWind,
  parseIsoDate,
  toIsoDate,
  windDirectionLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo } from '../utils/wmo';

interface ThirtyDayViewProps {
  allDays: UnifiedDay[];
  todayIso: string;
  settings: AppSettings;
  isMobile: boolean;
  archiveLoading: boolean;
  archiveError: string | null;
  onSelectForecastDay: (date: string) => void;
  onOpenMobileDayDetails?: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

const WEEKDAY_HEADERS = t.dates.weekdaysCalendar;

function uvGradeIndex(uv: number): number {
  const rounded = roundUvIndex(uv);
  if (rounded <= 2) return 0;
  if (rounded <= 5) return 1;
  if (rounded <= 7) return 2;
  if (rounded <= 10) return 3;
  return 4;
}

export const ThirtyDayView: React.FC<ThirtyDayViewProps> = ({
  allDays,
  todayIso,
  settings,
  isMobile,
  archiveLoading,
  archiveError,
  onSelectForecastDay,
  onOpenMobileDayDetails,
  onHoverDay,
}) => {
  const [sheetDate, setSheetDate] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');
  const sheetDialogRef = useRef<HTMLElement>(null);
  const sheetTriggerRef = useRef<HTMLElement | null>(null);
  const skipSheetRestoreFocusRef = useRef(false);

  const dayMap = useMemo(() => {
    const m = new Map<string, UnifiedDay>();
    for (const d of allDays) m.set(d.date, d);
    return m;
  }, [allDays]);

  const {
    calendarWeeks,
    forecastDateSet,
    firstClimateDate,
    forecastDaysCount,
    forecastLastDate,
    rangeEndIso,
  } = useMemo(() => {
    const today = parseIsoDate(todayIso);
    // Start on Monday of the current week
    const dow = today.getDay(); // 0=Sun..6=Sat
    const offsetToMonday = dow === 0 ? -6 : 1 - dow;
    const start = new Date(today);
    start.setDate(today.getDate() + offsetToMonday);

    // End on Sunday covering 30 days ahead (today + 29)
    const thirtyEnd = new Date(today);
    thirtyEnd.setDate(today.getDate() + 29);
    const endIso = toIsoDate(thirtyEnd);

    const end = new Date(thirtyEnd);
    const endDow = end.getDay();
    const daysToSunday = endDow === 0 ? 0 : 7 - endDow;
    end.setDate(end.getDate() + daysToSunday);

    const weeks: Array<Array<{ date: string; day: UnifiedDay | undefined }>> = [];
    const cursor = new Date(start);
    let week: Array<{ date: string; day: UnifiedDay | undefined }> = [];
    let firstClimate: string | null = null;

    while (cursor <= end) {
      const iso = toIsoDate(cursor);
      const day = dayMap.get(iso);
      if (!firstClimate && day?.source === 'climate-avg') {
        firstClimate = iso;
      }
      week.push({ date: iso, day });
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    // Match the exact same 16-day forecast window available on Home
    const forecastDays = allDays
      .filter((d) => d.date >= todayIso && d.source === 'forecast')
      .slice(0, 16);
    const forecastSet = new Set(forecastDays.map((d) => d.date));
    const lastForecast =
      forecastDays.length > 0 ? forecastDays[forecastDays.length - 1].date : null;

    return {
      calendarWeeks: weeks,
      forecastDateSet: forecastSet,
      firstClimateDate: firstClimate,
      forecastDaysCount: forecastDays.length,
      forecastLastDate: lastForecast,
      rangeEndIso: endIso,
    };
  }, [allDays, todayIso, dayMap]);

  const sheetDay = sheetDate ? (dayMap.get(sheetDate) ?? null) : null;

  // Close sheet if city/data changed and date is no longer available
  useEffect(() => {
    if (sheetDate && !sheetDay) {
      setSheetDate(null);
    }
  }, [sheetDate, sheetDay]);

  useModalFocusTrap(Boolean(sheetDay), sheetDialogRef, {
    returnFocusRef: sheetTriggerRef,
    skipRestoreFocusRef: skipSheetRestoreFocusRef,
    onEscape: () => setSheetDate(null),
  });

  const handleCellClick = (date: string, day: UnifiedDay | undefined, triggerEl: HTMLElement) => {
    if (!day) return;
    onHoverDay(null, null);
    const isForecast = forecastDateSet.has(date);
    if (isMobile || lastPointerTypeRef.current === 'touch' || !isForecast) {
      sheetTriggerRef.current = triggerEl;
      skipSheetRestoreFocusRef.current = false;
      setSheetDate(date);
      return;
    }
    onSelectForecastDay(date);
  };

  const handleCellHover = (day: UnifiedDay | undefined, el: HTMLElement) => {
    if (!day || isMobile || sheetDate || lastPointerTypeRef.current === 'touch') return;
    onHoverDay(day, el.getBoundingClientRect());
  };

  const handleCellFocus = (day: UnifiedDay | undefined, el: HTMLElement) => {
    if (!day || isMobile || sheetDate || lastPointerTypeRef.current === 'touch') return;
    try {
      if (!el.matches(':focus-visible')) return;
    } catch {
      // Fallback for engines without :focus-visible
    }
    onHoverDay(day, el.getBoundingClientRect());
  };

  const { toggles, tempUnit, windUnit, pressureUnit } = settings;

  const sheetIsForecast = sheetDay ? forecastDateSet.has(sheetDay.date) : false;
  const sheetIsClimate = sheetDay?.source === 'climate-avg';
  const sheetWmo = sheetDay ? describeWmo(sheetDay.weatherCode) : null;
  const sheetMoon = sheetDay && toggles.showMoonPhase ? getMoonPhase(sheetDay.date) : null;
  const sheetUv =
    sheetDay && toggles.showUvIndex && sheetDay.uvIndexMax != null
      ? getUvLevel(sheetDay.uvIndexMax)
      : null;
  const sheetAqi =
    sheetDay && toggles.showAirQuality && sheetDay.aqiMax != null
      ? aqiLabel(sheetDay.aqiMax)
      : null;

  return (
    <div
      className="view-stack"
      onPointerDownCapture={(e) => {
        lastPointerTypeRef.current = e.pointerType || 'mouse';
      }}
    >
      <div className="page-head-row">
        <h1>{t.thirtyDay.title}</h1>
        <span className="page-head-sub">
          {formatDayMonthShort(todayIso)} — {formatDayMonthShort(rangeEndIso)}
        </span>
      </div>

      <section className="card section-card calendar-card">
        <div className="section-header calendar-header">
          <div className="calendar-legend">
            <span className="legend-chip">
              <span className="legend-swatch is-forecast" />
              {forecastLastDate
                ? fmt(t.thirtyDay.legendForecastUntil, {
                    date: formatDayMonthShort(forecastLastDate),
                    days: formatDaysCountRu(forecastDaysCount),
                  })
                : t.thirtyDay.legendForecastGeneric}
            </span>
            <span className="legend-chip">
              <span className="legend-swatch is-climate" /> {t.thirtyDay.legendClimate}
            </span>
          </div>
        </div>

        {archiveLoading && (
          <div className="info-banner">{t.thirtyDay.archiveLoading}</div>
        )}
        {archiveError && (
          <div className="info-banner is-error">
            {fmt(t.thirtyDay.archiveError, { error: archiveError })}
          </div>
        )}

        <div className="calendar-weekdays">
          {WEEKDAY_HEADERS.map((wd, i) => (
            <div key={wd} className={`calendar-wd ${i >= 5 ? 'is-weekend' : ''}`}>
              {wd}
            </div>
          ))}
        </div>

        <div className="calendar-body">
          {calendarWeeks.map((week, wIdx) => {
            const climateStartIdx = week.findIndex((c) => c.date === firstClimateDate);
            const hasClimateStart = climateStartIdx >= 0;
            return (
              <React.Fragment key={wIdx}>
                {hasClimateStart && firstClimateDate && (
                  <div className="calendar-divider">
                    <span>
                      {fmt(t.thirtyDay.climateDivider, {
                        date: formatDayMonthShort(firstClimateDate),
                      })}
                    </span>
                  </div>
                )}
                <div className="calendar-week">
                  {week.map(({ date, day }, dIdx) => {
                    const isPast = date < todayIso;
                    const isToday = date === todayIso;
                    const isClimate = day?.source === 'climate-avg';
                    const isBoundary = Boolean(firstClimateDate && date === firstClimateDate);
                    const isForecast = forecastDateSet.has(date);
                    const isSelected = sheetDate === date;
                    const isWeekend = dIdx >= 5;
                    const dateNum = Number(date.slice(8, 10));
                    const dateLabel =
                      dateNum === 1 ? formatDayMonthShort(date) : String(dateNum);
                    const showArchiveSkeleton = archiveLoading && !day && !isPast;

                    // Desktop precipitation hint inside cell (hidden on mobile via both render & CSS)
                    let desktopPrecipLabel: string | null = null;
                    if (!isMobile && day && toggles.showPrecipitation) {
                      if (isClimate) {
                        if (day.precipitationSum != null && day.precipitationSum >= 0.2) {
                          desktopPrecipLabel = formatPrecip(day.precipitationSum);
                        }
                      } else if (
                        day.precipitationProbability != null &&
                        Number.isFinite(day.precipitationProbability) &&
                        day.precipitationProbability > 0
                      ) {
                        desktopPrecipLabel = `${Math.round(day.precipitationProbability)}%`;
                      } else if (day.precipitationSum != null && day.precipitationSum >= 0.2) {
                        desktopPrecipLabel = formatPrecip(day.precipitationSum);
                      }
                    }

                    const sourceLabel = isClimate
                      ? t.thirtyDay.cellSourceClimate
                      : isForecast
                        ? t.thirtyDay.cellSourceForecast
                        : t.thirtyDay.cellSourcePast;
                    const cellAriaLabel = day
                      ? fmt(t.thirtyDay.cellAriaDay, {
                          todayPrefix: isToday ? `${t.common.today}, ` : '',
                          date: formatDayMonthFull(date),
                          source: sourceLabel,
                          dayTemp: formatTemp(day.dayTemp, tempUnit),
                          nightTemp: formatTemp(day.nightTemp, tempUnit),
                        })
                      : fmt(t.thirtyDay.cellAriaEmpty, { date: formatDayMonthFull(date) });

                    return (
                      <button
                        key={date}
                        type="button"
                        disabled={!day}
                        aria-label={cellAriaLabel}
                        aria-current={isToday ? 'date' : undefined}
                        aria-pressed={isSelected}
                        className={[
                          'calendar-cell',
                          isPast ? 'is-past' : '',
                          isToday ? 'is-today' : '',
                          isClimate ? 'is-climate' : '',
                          isBoundary ? 'is-boundary' : '',
                          isForecast ? 'is-forecast' : '',
                          day ? 'is-clickable' : '',
                          isSelected ? 'is-selected' : '',
                          showArchiveSkeleton ? 'is-skeleton' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={(e) => handleCellClick(date, day, e.currentTarget)}
                        onMouseEnter={(e) => handleCellHover(day, e.currentTarget)}
                        onMouseLeave={() => onHoverDay(null, null)}
                        onFocus={(e) => handleCellFocus(day, e.currentTarget)}
                        onBlur={() => onHoverDay(null, null)}
                      >
                        <div className="cal-cell-top">
                          <span className={`cal-date ${isWeekend && !isToday ? 'is-weekend' : ''}`}>
                            {dateLabel}
                          </span>
                          {!isMobile && day && (
                            <WeatherIcon code={day.weatherCode} isDay size={26} />
                          )}
                        </div>

                        {day ? (
                          <div className="cal-cell-main">
                            {isMobile && <WeatherIcon code={day.weatherCode} isDay size={22} />}
                            <div className="cal-temps tabular">
                              <span className="day-temp">
                                {formatTemp(day.dayTemp, tempUnit)}
                              </span>
                              <span className="night-temp">
                                {formatTemp(day.nightTemp, tempUnit)}
                              </span>
                            </div>
                            {!isMobile && (desktopPrecipLabel || isClimate) && (
                              <div className="cal-cell-foot">
                                {desktopPrecipLabel ? (
                                  <span className="cal-precip">{desktopPrecipLabel}</span>
                                ) : (
                                  <span />
                                )}
                                {isClimate && (
                                  <span className="cal-climate-tag">{t.common.avgShort}</span>
                                )}
                              </div>
                            )}
                          </div>
                        ) : showArchiveSkeleton ? (
                          <div className="cal-cell-skeleton" aria-hidden="true">
                            <span className="cal-skel-bar is-icon" />
                            <span className="cal-skel-bar is-temp" />
                          </div>
                        ) : (
                          <div className="cal-cell-empty">—</div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* Bottom Summary Sheet (mobile tap on any day, desktop click on archive/past day) */}
      {sheetDay && (
        <div
          className="modal-shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSheetDate(null);
          }}
        >
          <section
            ref={sheetDialogRef}
            tabIndex={-1}
            className="modal-sheet cal-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cal-sheet-title"
          >
            <div className="modal-header">
              <h2 id="cal-sheet-title">
                {sheetIsForecast
                  ? t.thirtyDay.sheetTitleForecast
                  : sheetIsClimate
                    ? t.thirtyDay.sheetTitleClimate
                    : t.thirtyDay.sheetTitlePast}
              </h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSheetDate(null)}
                aria-label={t.common.close}
                title={t.common.close}
              >
                <X size={19} />
              </button>
            </div>

            <div className="cal-sheet-date-row">
              <strong className={sheetDay.isWeekend || sheetDay.isToday ? 'is-weekend' : undefined}>
                {sheetDay.isToday ? `${t.common.today}, ` : ''}
                {formatDayWithWeekday(sheetDay.date)}
              </strong>
              {sheetIsClimate && (
                <span className="cal-sheet-badge">
                  {fmt(t.common.avgForYears, { years: sheetDay.yearsSampled ?? 10 })}
                </span>
              )}
              {sheetDay.source === 'past' && (
                <span className="cal-sheet-badge">{t.common.factBadge}</span>
              )}
            </div>

            {sheetIsClimate && (
              <p className="cal-sheet-note">
                {fmt(t.thirtyDay.sheetClimateNote, { years: sheetDay.yearsSampled ?? 10 })}
              </p>
            )}

            <div className="cal-sheet-brief">
              <WeatherIcon code={sheetDay.weatherCode} isDay size={46} />
              <div className="cal-sheet-brief-info">
                <div className="cal-sheet-temps tabular">
                  <strong className="cal-sheet-day-temp">
                    {formatTemp(sheetDay.dayTemp, tempUnit)}
                  </strong>
                  <span className="cal-sheet-night-temp">
                    {formatTemp(sheetDay.nightTemp, tempUnit)}
                  </span>
                </div>
                {toggles.showDescription && sheetWmo && (
                  <div className="cal-sheet-desc">{sheetWmo.label}</div>
                )}
                {toggles.showFeelsLike && !sheetIsClimate && sheetDay.apparentDay != null && (
                  <div className="cal-sheet-feels">
                    {fmt(t.home.feelsLike, { temp: formatTemp(sheetDay.apparentDay, tempUnit) })}
                  </div>
                )}
              </div>
            </div>

            <div className="cal-sheet-stats">
              {toggles.showPressure && sheetDay.pressureMsl != null && (
                <div className="cal-sheet-stat">
                  <Gauge size={16} aria-hidden="true" />
                  <span className="tabular">
                    {formatPressure(sheetDay.pressureMsl, pressureUnit)}
                  </span>
                </div>
              )}

              {toggles.showHumidity && sheetDay.humidity != null && (
                <div className="cal-sheet-stat">
                  <Droplets size={16} aria-hidden="true" />
                  <span className="tabular">{formatPercent(sheetDay.humidity)}</span>
                </div>
              )}

              {toggles.showWind && sheetDay.windSpeed != null && (
                <div className="cal-sheet-stat">
                  <Wind size={16} aria-hidden="true" />
                  <span className="cal-sheet-wind tabular">
                    {formatWind(sheetDay.windSpeed, windUnit)}
                    {sheetDay.windDirection != null && (
                      <>
                        <WindArrowIcon direction={sheetDay.windDirection} />
                        <span>{windDirectionLabel(sheetDay.windDirection)}</span>
                      </>
                    )}
                    {toggles.showWindGusts &&
                    sheetDay.windGusts != null &&
                    sheetDay.windGusts > sheetDay.windSpeed
                      ? ` · ↑${formatWind(sheetDay.windGusts, windUnit)}`
                      : ''}
                  </span>
                </div>
              )}

              {toggles.showPrecipitation &&
                (sheetDay.precipitationSum != null ||
                  sheetDay.precipitationProbability != null) && (
                  <div className="cal-sheet-stat">
                    <Droplets size={16} className="accent-blue" aria-hidden="true" />
                    <span className="tabular">
                      {sheetDay.precipitationSum != null
                        ? formatPrecip(sheetDay.precipitationSum)
                        : '—'}
                      {!sheetIsClimate &&
                      sheetDay.precipitationProbability != null &&
                      sheetDay.precipitationProbability > 0
                        ? ` · ${Math.round(sheetDay.precipitationProbability)}%`
                        : ''}
                    </span>
                  </div>
                )}

              {toggles.showWaterTemp && sheetDay.waterTemp != null && (
                <div className="cal-sheet-stat">
                  <Waves size={16} className="accent-blue" aria-hidden="true" />
                  <span className="tabular">
                    {fmt(t.dayCard.waterShort, { temp: formatTemp(sheetDay.waterTemp, tempUnit) })}
                  </span>
                </div>
              )}

              {sheetUv && sheetDay.uvIndexMax != null && (
                <div className="cal-sheet-stat">
                  <Sun size={16} aria-hidden="true" />
                  <span className="tabular">
                    {t.dayCard.uvShort.split('{value}')[0]}
                    <b className={`grade grade-${uvGradeIndex(sheetDay.uvIndexMax)}`}>
                      {roundUvIndex(sheetDay.uvIndexMax)} · {sheetUv.shortLabel}
                    </b>
                  </span>
                </div>
              )}

              {sheetAqi && sheetDay.aqiMax != null && (
                <div className="cal-sheet-stat">
                  <Leaf size={16} aria-hidden="true" />
                  <span className="tabular">
                    AQI{' '}
                    <b className={`grade grade-${aqiGradeIndex(sheetDay.aqiMax)}`}>
                      {Math.round(sheetDay.aqiMax)} · {sheetAqi.label}
                    </b>
                  </span>
                </div>
              )}

              {sheetMoon && (
                <div className="cal-sheet-stat">
                  <MoonPhaseIcon phase={sheetMoon.phase} size={15} />
                  <span>{sheetMoon.label}</span>
                </div>
              )}
            </div>

            {sheetIsForecast && (
              <button
                type="button"
                className="modal-primary-btn cal-sheet-action"
                onClick={() => {
                  const targetDate = sheetDay.date;
                  skipSheetRestoreFocusRef.current = true;
                  setSheetDate(null);
                  if (isMobile && onOpenMobileDayDetails) {
                    onOpenMobileDayDetails(targetDate);
                  } else {
                    onSelectForecastDay(targetDate);
                  }
                }}
              >
                <span>{t.thirtyDay.sheetAction}</span>
                <ChevronRight size={18} />
              </button>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
