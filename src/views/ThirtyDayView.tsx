import React, { useMemo } from 'react';
import { WeatherIcon } from '../components/WeatherIcon';
import { AppSettings, UnifiedDay } from '../types/weather';
import {
  formatDayMonthShort,
  formatDaysCountRu,
  formatPrecip,
  formatTemp,
  parseIsoDate,
  toIsoDate,
} from '../utils/format';

interface ThirtyDayViewProps {
  allDays: UnifiedDay[];
  todayIso: string;
  settings: AppSettings;
  archiveLoading: boolean;
  archiveError: string | null;
  onSelectForecastDay: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

const WEEKDAY_HEADERS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export const ThirtyDayView: React.FC<ThirtyDayViewProps> = ({
  allDays,
  todayIso,
  settings,
  archiveLoading,
  archiveError,
  onSelectForecastDay,
  onHoverDay,
}) => {
  const dayMap = useMemo(() => {
    const m = new Map<string, UnifiedDay>();
    for (const d of allDays) m.set(d.date, d);
    return m;
  }, [allDays]);

  const { calendarWeeks, upcomingTenSet, firstClimateDate, forecastDaysCount } = useMemo(() => {
    const today = parseIsoDate(todayIso);
    // Start on Monday of the current week
    const dow = today.getDay(); // 0=Sun..6=Sat
    const offsetToMonday = dow === 0 ? -6 : 1 - dow;
    const start = new Date(today);
    start.setDate(today.getDate() + offsetToMonday);

    // End on Sunday covering at least 30 days ahead
    const end = new Date(today);
    end.setDate(today.getDate() + 29);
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

    const forecastDays = allDays.filter((d) => d.date >= todayIso && d.source === 'forecast');
    const upcoming = new Set(forecastDays.slice(0, 10).map((d) => d.date));

    return {
      calendarWeeks: weeks,
      upcomingTenSet: upcoming,
      firstClimateDate: firstClimate,
      forecastDaysCount: forecastDays.length,
    };
  }, [allDays, todayIso, dayMap]);

  return (
    <div className="view-stack">
      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Прогноз на 30 дней</h2>
            <p className="section-sub">
              {forecastDaysCount > 0
                ? `${formatDaysCountRu(forecastDaysCount)} — реальный прогноз Open-Meteo, далее — среднее за 10 лет (ERA5 Archive)`
                : 'Усреднённые данные за 10 лет (ERA5 Archive)'}
            </p>
          </div>
          <div className="calendar-legend">
            <span className="legend-chip">
              <span className="legend-swatch is-forecast" /> Прогноз
            </span>
            <span className="legend-chip">
              <span className="legend-swatch is-climate" /> Среднее за 10 лет
            </span>
          </div>
        </div>

        {archiveLoading && (
          <div className="info-banner">Загружаю усреднённые данные за 10 лет из архива ERA5…</div>
        )}
        {archiveError && (
          <div className="info-banner is-error">
            Архивные средние временно недоступны: {archiveError}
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
            const isMixedClimateWeek = hasClimateStart && climateStartIdx > 0;
            return (
              <React.Fragment key={wIdx}>
                {hasClimateStart && firstClimateDate && (
                  <div className="calendar-divider">
                    <span>
                      {isMixedClimateWeek
                        ? `С ${formatDayMonthShort(firstClimateDate)} — усреднённые данные за 10 лет`
                        : 'Усреднённые данные за 10 лет'}
                    </span>
                  </div>
                )}
                <div className="calendar-week">
                  {week.map(({ date, day }, dIdx) => {
                    const isPast = date < todayIso;
                    const isToday = date === todayIso;
                    const isClimate = day?.source === 'climate-avg';
                    const isClickable = upcomingTenSet.has(date) && settings.toggles.homeDayCards;
                    const isWeekend = dIdx >= 5;
                    const dateNum = Number(date.slice(8, 10));
                    const labelFull = dateNum === 1 ? formatDayMonthShort(date) : String(dateNum);
                    const labelShort = String(dateNum);
                    const showArchiveSkeleton = archiveLoading && !day && !isPast;
                    const precipText =
                      day && settings.toggles.showPrecipitation && day.precipitationSum != null && day.precipitationSum >= 0.2
                        ? formatPrecip(day.precipitationSum)
                        : null;
                    const precipNum = precipText ? precipText.replace(/\s*мм$/, '') : null;

                    return (
                      <button
                        key={date}
                        type="button"
                        disabled={!day}
                        className={[
                          'calendar-cell',
                          isPast ? 'is-past' : '',
                          isToday ? 'is-today' : '',
                          isClimate ? 'is-climate' : '',
                          isClickable ? 'is-clickable' : '',
                          showArchiveSkeleton ? 'is-skeleton' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={() => isClickable && onSelectForecastDay(date)}
                        onMouseEnter={(e) => day && onHoverDay(day, e.currentTarget.getBoundingClientRect())}
                        onMouseLeave={() => onHoverDay(null, null)}
                      >
                        <div className="cal-cell-top">
                          <span className={`cal-date ${isWeekend ? 'is-weekend' : ''}`}>
                            {isToday ? (
                              <>
                                <span className="cal-today-full">Сегодня</span>
                                <span className="cal-today-short">Сег.</span>
                              </>
                            ) : dateNum === 1 ? (
                              <>
                                <span className="cal-month-full">{labelFull}</span>
                                <span className="cal-month-short">{labelShort}</span>
                              </>
                            ) : (
                              labelFull
                            )}
                          </span>
                          {isClimate && <span className="cal-climate-tag">ср.</span>}
                        </div>
                        {day ? (
                          <div className="cal-cell-main">
                            <WeatherIcon code={day.weatherCode} isDay size={26} />
                            <div className="cal-temps">
                              <span className="day-temp">{formatTemp(day.dayTemp, settings.tempUnit)}</span>
                              <span className="night-temp">{formatTemp(day.nightTemp, settings.tempUnit)}</span>
                            </div>
                            {precipNum && (
                              <div className="cal-precip" title={precipText ?? undefined}>
                                {precipNum}
                                <span className="cal-precip-unit"> мм</span>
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
    </div>
  );
};
