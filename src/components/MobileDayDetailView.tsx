import React, { useEffect, useMemo, useRef } from 'react';
import { fmt, t } from '../i18n';
import { AppSettings, DayPartSummary, UnifiedDay } from '../types/weather';
import {
  aqiLabel,
  convertPressure,
  formatDayMonthFull,
  formatPercent,
  formatPrecip,
  formatPressureShort,
  formatRelativeDayLabel,
  formatTemp,
  formatWindNumber,
  pressureUnitLabel,
  windDirectionLabel,
  windUnitLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo } from '../utils/wmo';
import {
  WindArrowIcon,
  aqiGradeIndex,
  resolvePartAvgTemp,
  shouldShowGust,
  uvGradeIndex,
} from './DayPartCard';
import { DaylightArc } from './DaylightArc';
import { MoonPhaseIcon } from './MoonPhaseIcon';
import { WeatherIcon } from './WeatherIcon';

interface MobileDayDetailViewProps {
  days: UnifiedDay[];
  activeDate: string;
  todayIso: string;
  nowTimeIso: string;
  settings: AppSettings;
  onSelectDate: (date: string) => void;
}

function buildDaySummaryText(day: UnifiedDay): string {
  const validParts = day.parts.filter((p) => p.weatherCode != null);
  if (validParts.length === 0) {
    return describeWmo(day.weatherCode).label;
  }
  const firstLabel = describeWmo(validParts[0].weatherCode).label;
  const changed = validParts.find((p) => describeWmo(p.weatherCode).label !== firstLabel);
  if (!changed) return firstLabel;
  const changedLabel = describeWmo(changed.weatherCode).label.toLowerCase();
  return `${firstLabel}, ${changed.label.toLowerCase()} — ${changedLabel}`;
}

export const MobileDayDetailView: React.FC<MobileDayDetailViewProps> = ({
  days,
  activeDate,
  todayIso,
  nowTimeIso,
  settings,
  onSelectDate,
}) => {
  const { toggles, tempUnit, windUnit, pressureUnit } = settings;
  const dateRailRef = useRef<HTMLDivElement>(null);

  const day = useMemo(
    () => days.find((d) => d.date === activeDate) ?? null,
    [days, activeDate]
  );

  // Keep active date pill centered inside horizontal rail
  useEffect(() => {
    const rail = dateRailRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!activeBtn) return;
    const reduced =
      !toggles.weatherAnimations ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    activeBtn.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeDate, toggles.weatherAnimations]);

  const parts: DayPartSummary[] = day?.parts ?? [];
  const hasParts = parts.length > 0;
  const hasPartUv = parts.some((p) => p.uvIndexMax != null);

  // Pressure sparkline geometry over available part values
  const pressurePoints = useMemo(() => {
    if (!hasParts || !toggles.showPressure) return [];
    const converted = parts.map((p) =>
      p.pressureMsl != null && Number.isFinite(p.pressureMsl)
        ? convertPressure(p.pressureMsl, pressureUnit)
        : null
    );
    const valid = converted.filter((v): v is number => v != null);
    if (valid.length === 0) return [];
    const min = Math.min(...valid);
    const max = Math.max(...valid);
    const span = Math.max(1, max - min);
    const colWidth = 320 / parts.length;
    return converted
      .map((val, idx) => {
        if (val == null) return null;
        const x = colWidth * idx + colWidth / 2;
        const y = valid.length === 1 ? 23 : 38 - (30 * (val - min)) / span;
        return { x, y };
      })
      .filter((pt): pt is { x: number; y: number } => pt != null);
  }, [hasParts, parts, pressureUnit, toggles.showPressure]);

  if (!day) return null;

  const uv = toggles.showUvIndex && day.uvIndexMax != null ? getUvLevel(day.uvIndexMax) : null;
  const aqi = toggles.showAirQuality && day.aqiMax != null ? aqiLabel(day.aqiMax) : null;
  const moon = toggles.showMoonPhase ? getMoonPhase(day.date) : null;
  const hasWater = toggles.showWaterTemp && day.waterTemp != null;
  const hasEndCard = toggles.showDaylight || uv != null || aqi != null || hasWater || moon != null;

  return (
    <div className="view-stack mobile-day-view">
      {/* Horizontal date switcher rail (all available forecast days up to 16) */}
      <div
        ref={dateRailRef}
        className="date-rail"
        role="tablist"
        aria-label={t.dayCard.mobileDateRailAria}
      >
        {days.map((d) => {
          const active = d.date === day.date;
          return (
            <button
              key={d.date}
              type="button"
              role="tab"
              aria-selected={active}
              aria-pressed={active}
              className={`date-rail-btn ${active ? 'is-active' : ''}`}
              onClick={() => onSelectDate(d.date)}
            >
              {formatRelativeDayLabel(d.date, todayIso)}
            </button>
          );
        })}
      </div>

      {/* Day summary header */}
      <section className="card day-intro-card">
        <div className="day-intro-row">
          <WeatherIcon code={day.weatherCode} isDay size={44} />
          <div className="day-intro-text">
            <h1 className="day-intro-title tabular">
              {formatDayMonthFull(day.date)} · {formatTemp(day.nightTemp, tempUnit)}…
              {formatTemp(day.dayTemp, tempUnit)}
            </h1>
            {toggles.showDescription && (
              <p className="day-intro-desc">{buildDaySummaryText(day)}</p>
            )}
          </div>
        </div>
      </section>

      {/* Sticky 4-column period labels */}
      {hasParts && (
        <div className="period-names-sticky">
          <div className="four-cols">
            {parts.map((p) => (
              <div key={p.key} className="period-name-cell">
                {p.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Temperature & feels-like */}
      {hasParts && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>
              {fmt(t.dayCard.mobileTempTitle, {
                unit: tempUnit === 'f' ? t.units.tempF : t.units.tempC,
              })}
            </h2>
            {toggles.showFeelsLike && <small className="muted">{t.dayCard.mobileFeelsNote}</small>}
          </div>
          <div className="four-cols">
            {parts.map((p) => {
              const avgTemp = resolvePartAvgTemp(p);
              return (
                <div key={p.key} className="four-col-cell">
                  <WeatherIcon code={p.weatherCode} isDay={p.isDay} size={28} />
                  <b className="tabular">{formatTemp(avgTemp, tempUnit)}</b>
                  {toggles.showFeelsLike && (
                    <small className="muted tabular">{formatTemp(p.apparentAvg, tempUnit)}</small>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Precipitation probability & amount */}
      {hasParts && toggles.showPrecipitation && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>{t.dayCard.mobilePrecipTitle}</h2>
          </div>
          <div className="four-cols">
            {parts.map((p) => (
              <div key={p.key} className="four-col-cell tabular">
                <b>
                  {p.precipitationProbability != null &&
                  Number.isFinite(p.precipitationProbability)
                    ? `${Math.round(p.precipitationProbability)}%`
                    : '—'}
                </b>
                {p.precipitation != null && p.precipitation >= 0.1 && (
                  <small className="day-precip-mm">{formatPrecip(p.precipitation)}</small>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Wind & gusts */}
      {hasParts && toggles.showWind && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>{fmt(t.dayCard.mobileWindTitle, { unit: windUnitLabel(windUnit) })}</h2>
            {toggles.showWindGusts && <small className="muted">{t.dayCard.mobileGustsNote}</small>}
          </div>
          <div className="four-cols">
            {parts.map((p) => {
              const showGust =
                toggles.showWindGusts && shouldShowGust(p.windSpeed, p.windGusts, windUnit);
              const gustLabel = showGust ? formatWindNumber(p.windGusts, windUnit) : null;
              return (
                <div key={p.key} className="four-col-cell">
                  <div className="four-breeze tabular">
                    <b>{formatWindNumber(p.windSpeed, windUnit)}</b>
                    {p.windDirection != null ? (
                      <span className="four-breeze-dir">
                        <WindArrowIcon direction={p.windDirection} />
                        <span>{windDirectionLabel(p.windDirection)}</span>
                      </span>
                    ) : (
                      <span className="four-breeze-dir muted">—</span>
                    )}
                    {gustLabel && (
                      <small
                        className="gust-tag"
                        title={fmt(t.dayCard.gustsTitle, {
                          value: gustLabel,
                          unit: windUnitLabel(windUnit),
                        })}
                      >
                        ↑{gustLabel}
                      </small>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Pressure with polyline sparkline */}
      {hasParts && toggles.showPressure && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>{fmt(t.dayCard.mobilePressureTitle, { unit: pressureUnitLabel(pressureUnit) })}</h2>
          </div>
          {pressurePoints.length > 0 && (
            <svg
              className="pressure-line"
              viewBox="0 0 320 46"
              aria-hidden="true"
            >
              {pressurePoints.length >= 2 && (
                <polyline
                  points={pressurePoints.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {pressurePoints.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={pt.x.toFixed(1)}
                  cy={pt.y.toFixed(1)}
                  r="4"
                  fill="currentColor"
                />
              ))}
            </svg>
          )}
          <div className="four-cols">
            {parts.map((p) => (
              <div key={p.key} className="four-col-cell tabular">
                <b>{formatPressureShort(p.pressureMsl, pressureUnit)}</b>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Humidity */}
      {hasParts && toggles.showHumidity && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>{t.dayCard.mobileHumidityTitle}</h2>
          </div>
          <div className="four-cols">
            {parts.map((p) => (
              <div key={p.key} className="four-col-cell tabular">
                <b>{formatPercent(p.humidity)}</b>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Per-period UV index strictly from real hourly values */}
      {hasParts && toggles.showUvIndex && hasPartUv && (
        <section className="card day-metric-card">
          <div className="day-metric-head">
            <h2>{t.dayCard.mobileUvTitle}</h2>
          </div>
          <div className="four-cols">
            {parts.map((p) => (
              <div key={p.key} className="four-col-cell tabular">
                <b
                  className={
                    p.uvIndexMax != null ? `grade grade-${uvGradeIndex(p.uvIndexMax)}` : undefined
                  }
                >
                  {p.uvIndexMax != null ? roundUvIndex(p.uvIndexMax) : '—'}
                </b>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Daylight arc + available daily indices (UV, AQI, water, moon) */}
      {hasEndCard && (
        <section className="card day-end-card">
          {toggles.showDaylight && (
            <DaylightArc
              sunrise={day.sunrise}
              sunset={day.sunset}
              durationSeconds={day.daylightDuration}
              nowTimeIso={day.isToday ? nowTimeIso : undefined}
            />
          )}

          <div className="day-end-rows">
            {uv && day.uvIndexMax != null && (
              <div className="side-metric-row">
                <span>{t.dayCard.sideUvMax}</span>
                <strong className={`grade grade-${uvGradeIndex(day.uvIndexMax)}`}>
                  {roundUvIndex(day.uvIndexMax)} · {uv.label}
                </strong>
              </div>
            )}
            {aqi && day.aqiMax != null && (
              <div className="side-metric-row">
                <span>{t.dayCard.sideAqi}</span>
                <strong className={`grade grade-${aqiGradeIndex(day.aqiMax)}`}>
                  {Math.round(day.aqiMax)} · {aqi.label}
                </strong>
              </div>
            )}
            {hasWater && day.waterTemp != null && (
              <div className="side-metric-row">
                <span>{t.dayCard.sideWaterTemp}</span>
                <strong className="tabular">{formatTemp(day.waterTemp, tempUnit)}</strong>
              </div>
            )}
            {moon && (
              <div className="side-metric-row">
                <span>{t.dayCard.sideMoonPhase}</span>
                <strong className="side-moon-val">
                  <MoonPhaseIcon phase={moon.phase} size={16} />
                  <span>
                    {moon.illumination}% · {moon.label}
                  </span>
                </strong>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
