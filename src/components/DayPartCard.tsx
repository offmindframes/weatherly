import React from 'react';
import { ChevronRight, Droplets, Gauge } from 'lucide-react';
import { fmt, t } from '../i18n';
import { AppSettings, DayPartSummary, UnifiedDay } from '../types/weather';
import {
  aqiLabel,
  convertTemp,
  formatDayMonthFull,
  formatPercent,
  formatPrecip,
  formatPressure,
  formatPressureShort,
  formatRelativeDayLabel,
  formatTemp,
  formatWeekdayFull,
  formatWeekdayShort,
  formatWindNumber,
  pressureUnitLabel,
  windDirectionLabel,
  windUnitLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo } from '../utils/wmo';
import { DaylightArc } from './DaylightArc';
import { MoonPhaseIcon } from './MoonPhaseIcon';
import { WeatherIcon } from './WeatherIcon';

interface DayPartCardProps {
  day: UnifiedDay;
  todayIso: string;
  settings: AppSettings;
  nowTimeIso?: string;
  highlighted?: boolean;
  domId?: string;
  isMobile?: boolean;
  onOpenDetails?: (date: string) => void;
}

export function uvGradeIndex(uv: number): number {
  const rounded = roundUvIndex(uv);
  if (rounded <= 2) return 0;
  if (rounded <= 5) return 1;
  if (rounded <= 7) return 2;
  if (rounded <= 10) return 3;
  return 4;
}

export function aqiGradeIndex(aqi: number): number {
  if (aqi <= 40) return 0;
  if (aqi <= 60) return 1;
  if (aqi <= 80) return 2;
  if (aqi <= 100) return 3;
  return 4;
}

export const WindArrowIcon: React.FC<{ direction: number }> = ({ direction }) => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    className="breeze-arrow"
    style={{ transform: `rotate(${direction}deg)` }}
    aria-hidden="true"
  >
    <path
      d="M2 2 8 15 14 2 8 5Z"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

export function resolvePartAvgTemp(part: DayPartSummary): number | null {
  if (part.tempAvg != null && Number.isFinite(part.tempAvg)) return part.tempAvg;
  if (part.tempMin != null && part.tempMax != null) return (part.tempMin + part.tempMax) / 2;
  return part.tempMax ?? part.tempMin ?? null;
}

export function shouldShowGust(
  speedMs: number | null,
  gustsMs: number | null,
  windUnit: AppSettings['windUnit']
): boolean {
  if (gustsMs == null || !Number.isFinite(gustsMs)) return false;
  if (speedMs == null || !Number.isFinite(speedMs)) return false;
  if (gustsMs < speedMs + 1.5) return false;
  return formatWindNumber(gustsMs, windUnit) !== formatWindNumber(speedMs, windUnit);
}

function formatDayHeadingPrefix(date: string, todayIso: string): string | null {
  const rel = formatRelativeDayLabel(date, todayIso);
  if (rel === t.common.today || rel === t.common.tomorrow || rel === t.common.yesterday) return rel;
  return null;
}

export const DayPartCard: React.FC<DayPartCardProps> = ({
  day,
  todayIso,
  settings,
  nowTimeIso,
  highlighted = false,
  domId,
  isMobile = false,
  onOpenDetails,
}) => {
  const { toggles, tempUnit, windUnit, pressureUnit } = settings;
  const relPrefix = formatDayHeadingPrefix(day.date, todayIso);

  if (isMobile) {
    const mobileTitle = relPrefix
      ? `${relPrefix}, ${formatDayMonthFull(day.date)}`
      : `${formatWeekdayShort(day.date)}, ${formatDayMonthFull(day.date)}`;

    const hasFooter =
      (toggles.showHumidity && day.humidity != null) ||
      (toggles.showPressure && day.pressureMsl != null) ||
      toggles.showWind;

    return (
      <button
        type="button"
        id={domId}
        className={`card day-compact-card ${highlighted ? 'is-highlighted' : ''}`}
        onClick={() => onOpenDetails?.(day.date)}
      >
        <span className="day-compact-head">
          <strong className={day.isWeekend ? 'is-weekend' : undefined}>{mobileTitle}</strong>
          <ChevronRight size={18} className="day-compact-chevron" aria-hidden="true" />
        </span>

        {day.parts.length > 0 ? (
          <span className="day-compact-rows">
            {day.parts.map((part) => {
              const avgTemp = resolvePartAvgTemp(part);
              const showGust = toggles.showWindGusts && shouldShowGust(part.windSpeed, part.windGusts, windUnit);
              const gustLabel = showGust ? formatWindNumber(part.windGusts, windUnit) : null;

              return (
                <span key={part.key} className="brief-row">
                  <span className="brief-part-label">{part.label}</span>
                  <span className="brief-temp-group">
                    <WeatherIcon code={part.weatherCode} isDay={part.isDay} size={24} />
                    <b className="tabular">{formatTemp(avgTemp, tempUnit)}</b>
                    {toggles.showFeelsLike && part.apparentAvg != null && (
                      <small
                        className="brief-feels tabular"
                        aria-label={fmt(t.home.feelsLike, {
                          temp: formatTemp(part.apparentAvg, tempUnit),
                        })}
                      >
                        {formatTemp(part.apparentAvg, tempUnit)}
                      </small>
                    )}
                  </span>
                  {toggles.showWind && (
                    <span className="breeze tabular">
                      <span>{formatWindNumber(part.windSpeed, windUnit)}</span>
                      {part.windDirection != null && (
                        <>
                          <WindArrowIcon direction={part.windDirection} />
                          <span className="breeze-dir">{windDirectionLabel(part.windDirection)}</span>
                        </>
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
                    </span>
                  )}
                </span>
              );
            })}
          </span>
        ) : (
          <span className="brief-row">
            <span className="brief-part-label">{t.common.day}</span>
            <span className="brief-temp-group">
              <WeatherIcon code={day.weatherCode} isDay size={24} />
              <b className="tabular">
                {formatTemp(day.nightTemp, tempUnit)}…{formatTemp(day.dayTemp, tempUnit)}
              </b>
            </span>
          </span>
        )}

        {hasFooter && (
          <span className="brief-foot tabular">
            {toggles.showHumidity && day.humidity != null && (
              <span className="brief-foot-item">
                <Droplets size={14} aria-hidden="true" />
                {formatPercent(day.humidity)}
              </span>
            )}
            {toggles.showPressure && day.pressureMsl != null && (
              <span className="brief-foot-item">
                <Gauge size={14} aria-hidden="true" />
                {formatPressure(day.pressureMsl, pressureUnit)}
              </span>
            )}
            {toggles.showWind && (
              <span className="brief-foot-wind">
                {fmt(t.dayCard.colWind, { unit: windUnitLabel(windUnit) })}
              </span>
            )}
          </span>
        )}
      </button>
    );
  }

  const moon = toggles.showMoonPhase ? getMoonPhase(day.date) : null;
  const uv = toggles.showUvIndex && day.uvIndexMax != null ? getUvLevel(day.uvIndexMax) : null;
  const aqi = toggles.showAirQuality && day.aqiMax != null ? aqiLabel(day.aqiMax) : null;

  const hasRightPanel =
    toggles.showDaylight ||
    (toggles.showWaterTemp && day.waterTemp != null) ||
    moon != null ||
    uv != null ||
    aqi != null;

  const desktopTitle = relPrefix
    ? `${relPrefix}, ${formatDayMonthFull(day.date)}`
    : formatDayMonthFull(day.date);

  return (
    <article
      id={domId}
      tabIndex={-1}
      className={`card day-detail-card ${highlighted ? 'is-highlighted' : ''}`}
    >
      <div className="day-detail-header">
        <div className="day-detail-heading-row">
          <h3 className={`day-detail-title ${day.isWeekend ? 'is-weekend' : ''}`}>
            {desktopTitle}
          </h3>
          <span className={`day-detail-weekday ${day.isWeekend ? 'is-weekend' : ''}`}>
            {formatWeekdayFull(day.date)}
          </span>
        </div>
        {day.source === 'past' && (
          <span className="badge badge-muted">{t.common.pastDayBadge}</span>
        )}
      </div>

      <div className={`day-detail-body ${hasRightPanel ? 'has-side' : ''}`}>
        <div className="day-part-table-wrap">
          <table className="day-part-table">
            <thead>
              <tr>
                <th>{t.dayCard.colTime}</th>
                <th>{tempUnit === 'f' ? t.units.tempF : t.units.tempC}</th>
                {toggles.showDescription && <th className="col-desc">{t.dayCard.colWeather}</th>}
                {toggles.showFeelsLike && <th>{t.dayCard.colFeelsLike}</th>}
                {toggles.showWind && (
                  <th>{fmt(t.dayCard.colWind, { unit: windUnitLabel(windUnit) })}</th>
                )}
                {toggles.showHumidity && <th>{t.dayCard.colHumidity}</th>}
                {toggles.showPressure && (
                  <th>{fmt(t.dayCard.colPressure, { unit: pressureUnitLabel(pressureUnit) })}</th>
                )}
                {toggles.showPrecipitation && <th>{t.dayCard.colPrecip}</th>}
              </tr>
            </thead>
            <tbody>
              {day.parts.map((part) => {
                const wmo = describeWmo(part.weatherCode);
                let tempRange = '—';
                if (part.tempMin != null && part.tempMax != null) {
                  const tMin = Math.round(convertTemp(part.tempMin, tempUnit));
                  const tMax = Math.round(convertTemp(part.tempMax, tempUnit));
                  tempRange =
                    tMin === tMax
                      ? formatTemp(part.tempAvg ?? part.tempMin, tempUnit)
                      : `${formatTemp(part.tempMin, tempUnit)}…${formatTemp(part.tempMax, tempUnit)}`;
                } else if (part.tempAvg != null) {
                  tempRange = formatTemp(part.tempAvg, tempUnit);
                }

                const showGust =
                  toggles.showWindGusts && shouldShowGust(part.windSpeed, part.windGusts, windUnit);
                const gustLabel = showGust ? formatWindNumber(part.windGusts, windUnit) : null;

                return (
                  <tr key={part.key}>
                    <td className="part-label-cell">{part.label}</td>
                    <td className="part-temp-cell">
                      <div className="part-temp-inner">
                        <WeatherIcon code={part.weatherCode} isDay={part.isDay} size={27} />
                        <span>{tempRange}</span>
                      </div>
                    </td>
                    {toggles.showDescription && <td className="col-desc muted">{wmo.label}</td>}
                    {toggles.showFeelsLike && (
                      <td className="tabular">{formatTemp(part.apparentAvg, tempUnit)}</td>
                    )}
                    {toggles.showWind && (
                      <td className="tabular part-wind-cell">
                        <div className="breeze">
                          <span>{formatWindNumber(part.windSpeed, windUnit)}</span>
                          {part.windDirection != null && (
                            <>
                              <WindArrowIcon direction={part.windDirection} />
                              <span className="breeze-dir">
                                {windDirectionLabel(part.windDirection)}
                              </span>
                            </>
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
                      </td>
                    )}
                    {toggles.showHumidity && (
                      <td className="tabular">{formatPercent(part.humidity)}</td>
                    )}
                    {toggles.showPressure && (
                      <td className="tabular">
                        {formatPressureShort(part.pressureMsl, pressureUnit)}
                      </td>
                    )}
                    {toggles.showPrecipitation && (
                      <td className="tabular part-precip-cell">
                        {part.precipitation != null && part.precipitation >= 0.1
                          ? formatPrecip(part.precipitation)
                          : part.precipitationProbability != null &&
                              Number.isFinite(part.precipitationProbability)
                            ? `${Math.round(part.precipitationProbability)}%`
                            : '—'}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {hasRightPanel && (
          <div className="day-detail-side">
            {toggles.showDaylight && (
              <DaylightArc
                sunrise={day.sunrise}
                sunset={day.sunset}
                durationSeconds={day.daylightDuration}
                nowTimeIso={day.isToday ? nowTimeIso : undefined}
              />
            )}

            <div className="day-side-metrics">
              {uv && day.uvIndexMax != null && (
                <div className="side-metric-row">
                  <span>{t.dayCard.sideUv}</span>
                  <strong className={`grade grade-${uvGradeIndex(day.uvIndexMax)}`}>
                    {roundUvIndex(day.uvIndexMax)} · {uv.shortLabel}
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
              {toggles.showWaterTemp && day.waterTemp != null && (
                <div className="side-metric-row">
                  <span>{t.dayCard.sideWaterTemp}</span>
                  <strong>{formatTemp(day.waterTemp, tempUnit)}</strong>
                </div>
              )}
              {moon && (
                <div className="side-metric-row">
                  <span>{t.dayCard.sideMoon}</span>
                  <strong className="side-moon-val">
                    <MoonPhaseIcon phase={moon.phase} size={15} />
                    <span>{moon.label}</span>
                  </strong>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
