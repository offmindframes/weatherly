import React, { useMemo, useState } from 'react';
import { t } from '../i18n';
import { AppSettings, UnifiedDay } from '../types/weather';
import {
  convertTemp,
  formatDayMonthShort,
  formatPrecip,
  formatTemp,
  formatWeekdayShort,
} from '../utils/format';
import { buildMonotoneSplinePath } from '../utils/spline';
import { WeatherIcon } from './WeatherIcon';

interface TenDayChartProps {
  days: UnifiedDay[];
  settings: AppSettings;
  selectedDate?: string | null;
  onSelectDay: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

export const TenDayChart: React.FC<TenDayChartProps> = ({
  days,
  settings,
  selectedDate = null,
  onSelectDay,
  onHoverDay,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const items = useMemo(() => days.slice(0, 10), [days]);

  const width = 1000;
  const plotHeight = 96;
  const padX = width / Math.max(1, items.length) / 2;
  const padTop = 20;
  const padBottom = 20;

  const { dayPoints, nightPoints, dayPath, nightPath } = useMemo(() => {
    if (items.length === 0) {
      return {
        dayPoints: [],
        nightPoints: [],
        dayPath: '',
        nightPath: '',
      };
    }

    const allTemps = items.flatMap((d) => [
      convertTemp(d.dayTemp, settings.tempUnit),
      convertTemp(d.nightTemp, settings.tempUnit),
    ]);
    const rawMin = Math.min(...allTemps);
    const rawMax = Math.max(...allTemps);
    const span = Math.max(4, rawMax - rawMin);
    const min = rawMin - span * 0.1;
    const max = rawMax + span * 0.1;

    const xStep = items.length > 1 ? (width - padX * 2) / (items.length - 1) : 0;
    const yFor = (t: number) =>
      padTop + (1 - (t - min) / Math.max(1e-6, max - min)) * (plotHeight - padTop - padBottom);

    const dp = items.map((d, i) => ({
      x: padX + i * xStep,
      y: yFor(convertTemp(d.dayTemp, settings.tempUnit)),
    }));
    const np = items.map((d, i) => ({
      x: padX + i * xStep,
      y: yFor(convertTemp(d.nightTemp, settings.tempUnit)),
    }));

    return {
      dayPoints: dp,
      nightPoints: np,
      dayPath: buildMonotoneSplinePath(dp),
      nightPath: buildMonotoneSplinePath(np),
    };
  }, [items, settings.tempUnit, padX]);

  if (items.length === 0) return null;

  return (
    <div className="ten-day-chart-scroll">
      <div className="ten-day-chart-inner">
        <div
          className="ten-day-grid"
          style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        >
          {items.map((day, idx) => {
            const isHovered = hoveredIdx === idx;
            const isSelected = selectedDate ? selectedDate === day.date : day.isToday;
            return (
              <button
                key={day.date}
                type="button"
                aria-pressed={isSelected}
                className={[
                  'ten-day-col',
                  isSelected ? 'is-selected' : '',
                  isHovered ? 'is-hovered' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => onSelectDay(day.date)}
                onMouseEnter={(e) => {
                  setHoveredIdx(idx);
                  onHoverDay(day, e.currentTarget.getBoundingClientRect());
                }}
                onMouseLeave={() => {
                  setHoveredIdx(null);
                  onHoverDay(null, null);
                }}
                onFocus={(e) => {
                  setHoveredIdx(idx);
                  onHoverDay(day, e.currentTarget.getBoundingClientRect());
                }}
                onBlur={() => {
                  setHoveredIdx(null);
                  onHoverDay(null, null);
                }}
              >
                <div className="ten-day-col-top">
                  <span className={`ten-day-wd ${day.isWeekend ? 'is-weekend' : ''}`}>
                    {day.isToday ? t.common.today : formatWeekdayShort(day.date)}
                  </span>
                  <span className="ten-day-date">{formatDayMonthShort(day.date)}</span>
                  <WeatherIcon code={day.weatherCode} isDay size={32} />
                </div>

                <div className="ten-day-spacer" style={{ height: `${plotHeight + 34}px` }} />

                {settings.toggles.showPrecipitation && (
                  <div className="ten-day-precip">
                    {day.precipitationSum != null && day.precipitationSum >= 0.1
                      ? formatPrecip(day.precipitationSum)
                      : day.precipitationProbability != null && Number.isFinite(day.precipitationProbability)
                        ? `${Math.round(day.precipitationProbability)}%`
                        : '—'}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Monotone spline overlay */}
        <svg
          className="ten-day-svg"
          viewBox={`0 0 ${width} ${plotHeight}`}
          preserveAspectRatio="none"
          style={{ height: `${plotHeight}px` }}
          aria-hidden="true"
        >
          {nightPath && (
            <path
              d={nightPath}
              fill="none"
              stroke="var(--curve-night)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          )}
          {dayPath && (
            <path
              d={dayPath}
              fill="none"
              stroke="var(--curve-day)"
              strokeWidth="2.6"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>

        {/* Crisp non-stretched dots + labels positioned via percentages */}
        <div
          className="ten-day-labels-overlay"
          style={{ height: `${plotHeight}px` }}
          aria-hidden="true"
        >
          {items.map((day, idx) => {
            const xPct = (dayPoints[idx].x / width) * 100;
            const dayYPct = (dayPoints[idx].y / plotHeight) * 100;
            const nightYPct = (nightPoints[idx].y / plotHeight) * 100;
            return (
              <React.Fragment key={day.date}>
                <span
                  className="curve-dot curve-dot-day"
                  style={{ left: `${xPct}%`, top: `${dayYPct}%` }}
                />
                <span
                  className="curve-temp curve-temp-day"
                  style={{ left: `${xPct}%`, top: `${dayYPct}%` }}
                >
                  {formatTemp(day.dayTemp, settings.tempUnit)}
                </span>
                <span
                  className="curve-dot curve-dot-night"
                  style={{ left: `${xPct}%`, top: `${nightYPct}%` }}
                />
                <span
                  className="curve-temp curve-temp-night"
                  style={{ left: `${xPct}%`, top: `${nightYPct}%` }}
                >
                  {formatTemp(day.nightTemp, settings.tempUnit)}
                </span>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
