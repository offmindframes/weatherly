import React, { useMemo, useState } from 'react';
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
  compact?: boolean;
  onSelectDay: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

const MIN_PILL_GAP = 22;

export const TenDayChart: React.FC<TenDayChartProps> = ({
  days,
  settings,
  compact = false,
  onSelectDay,
  onHoverDay,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const items = useMemo(() => days.slice(0, 10), [days]);

  const width = 920;
  const height = compact ? 104 : 118;
  const padX = width / Math.max(1, items.length) / 2;
  const padTop = 26;
  const padBottom = 26;

  const { dayPoints, nightPoints, dayPath, nightPath, dayPillY, nightPillY } = useMemo(() => {
    if (items.length === 0) {
      return {
        dayPoints: [],
        nightPoints: [],
        dayPath: '',
        nightPath: '',
        dayPillY: 20,
        nightPillY: 80,
      };
    }
    const allTemps = items.flatMap((d) => [
      convertTemp(d.dayTemp, settings.tempUnit),
      convertTemp(d.nightTemp, settings.tempUnit),
    ]);
    const rawMin = Math.min(...allTemps);
    const rawMax = Math.max(...allTemps);
    const span = Math.max(4, rawMax - rawMin);
    const min = rawMin - span * 0.12;
    const max = rawMax + span * 0.12;

    const xStep = items.length > 1 ? (width - padX * 2) / (items.length - 1) : 0;
    const yFor = (t: number) =>
      padTop + (1 - (t - min) / Math.max(1e-6, max - min)) * (height - padTop - padBottom);

    const dp = items.map((d, i) => ({
      x: padX + i * xStep,
      y: yFor(convertTemp(d.dayTemp, settings.tempUnit)),
    }));
    const np = items.map((d, i) => ({
      x: padX + i * xStep,
      y: yFor(convertTemp(d.nightTemp, settings.tempUnit)),
    }));

    // Separate "День" and "Ночь" gutter pills by at least MIN_PILL_GAP so they never collide (M14)
    const minPillY = 12;
    const maxPillY = height - 12;
    const rawDayY = Math.max(minPillY, Math.min(maxPillY, dp[0]?.y ?? 20));
    const rawNightY = Math.max(minPillY, Math.min(maxPillY, np[0]?.y ?? 80));
    let resolvedDayY = rawDayY;
    let resolvedNightY = rawNightY;
    if (Math.abs(resolvedNightY - resolvedDayY) < MIN_PILL_GAP) {
      const mid = (resolvedDayY + resolvedNightY) / 2;
      const dayAbove = rawDayY <= rawNightY;
      const topY = Math.max(minPillY, Math.min(maxPillY - MIN_PILL_GAP, mid - MIN_PILL_GAP / 2));
      const botY = topY + MIN_PILL_GAP;
      resolvedDayY = dayAbove ? topY : botY;
      resolvedNightY = dayAbove ? botY : topY;
    }

    return {
      dayPoints: dp,
      nightPoints: np,
      dayPath: buildMonotoneSplinePath(dp),
      nightPath: buildMonotoneSplinePath(np),
      dayPillY: resolvedDayY,
      nightPillY: resolvedNightY,
    };
  }, [items, settings.tempUnit, height, padX]);

  if (items.length === 0) return null;

  return (
    <div className={compact ? 'ten-day-chart-scroll is-compact' : 'ten-day-chart-scroll'}>
      <div className="ten-day-chart-inner">
        {/* Column headers & alternating backdrop */}
        <div
          className="ten-day-grid"
          style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        >
          {items.map((day, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <button
                key={day.date}
                type="button"
                className={[
                  'ten-day-col',
                  idx % 2 === 1 ? 'is-alt' : '',
                  day.isToday ? 'is-today' : '',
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
                    {day.isToday ? 'Сегодня' : formatWeekdayShort(day.date)}
                  </span>
                  <span className="ten-day-date">{formatDayMonthShort(day.date)}</span>
                  <WeatherIcon code={day.weatherCode} isDay size={compact ? 26 : 30} />
                </div>

                <div className="ten-day-spacer" style={{ height: `${height}px` }} />

                {settings.toggles.showPrecipitation && (
                  <div className="ten-day-precip">
                    {day.precipitationSum != null && day.precipitationSum >= 0.1
                      ? formatPrecip(day.precipitationSum)
                      : day.precipitationProbability != null && day.precipitationProbability >= 20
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
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          style={{ top: compact ? '66px' : '72px', height: `${height}px` }}
          aria-hidden="true"
        >
          <path d={nightPath} fill="none" stroke="var(--curve-night)" strokeWidth="2.4" />
          <path d={dayPath} fill="none" stroke="var(--curve-day)" strokeWidth="2.8" />
        </svg>

        {/* Crisp non-stretched dots + labels positioned via percentages */}
        <div
          className="ten-day-labels-overlay"
          style={{ top: compact ? '66px' : '72px', height: `${height}px` }}
          aria-hidden="true"
        >
          <span
            className="curve-pill curve-pill-day"
            style={{ top: `${dayPillY}px` }}
          >
            День
          </span>
          <span
            className="curve-pill curve-pill-night"
            style={{ top: `${nightPillY}px` }}
          >
            Ночь
          </span>

          {items.map((day, idx) => {
            const xPct = (dayPoints[idx].x / width) * 100;
            const dayYPct = (dayPoints[idx].y / height) * 100;
            const nightYPct = (nightPoints[idx].y / height) * 100;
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
