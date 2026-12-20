import React from 'react';
import { Navigation } from 'lucide-react';
import { AppSettings, UnifiedDay } from '../types/weather';
import {
  aqiLabel,
  convertTemp,
  formatDayMonthFull,
  formatPercent,
  formatPrecip,
  formatPressureShort,
  formatTemp,
  formatWeekdayFull,
  formatWindNumber,
  pressureUnitLabel,
  windDirectionLabel,
  windUnitLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo } from '../utils/wmo';
import { DaylightArc } from './DaylightArc';
import { WeatherIcon } from './WeatherIcon';

interface DayPartCardProps {
  day: UnifiedDay;
  settings: AppSettings;
  nowTimeIso?: string;
  highlighted?: boolean;
  domId?: string;
}

export const DayPartCard: React.FC<DayPartCardProps> = ({
  day,
  settings,
  nowTimeIso,
  highlighted = false,
  domId,
}) => {
  const { toggles, tempUnit, windUnit, pressureUnit } = settings;
  const moon = toggles.showMoonPhase ? getMoonPhase(day.date) : null;
  const uv = toggles.showUvIndex && day.uvIndexMax != null ? getUvLevel(day.uvIndexMax) : null;
  const aqi = toggles.showAirQuality && day.aqiMax != null ? aqiLabel(day.aqiMax) : null;

  const hasRightPanel =
    toggles.showDaylight ||
    (toggles.showWaterTemp && day.waterTemp != null) ||
    moon != null ||
    uv != null ||
    aqi != null;

  return (
    <article
      id={domId}
      className={`card day-detail-card ${highlighted ? 'is-highlighted' : ''}`}
    >
      <div className="day-detail-header">
        <div>
          <span className={`day-detail-title ${day.isWeekend ? 'is-weekend' : ''}`}>
            {day.isToday ? 'Сегодня, ' : ''}
            {formatDayMonthFull(day.date)}
          </span>
          <span className={`day-detail-weekday ${day.isWeekend ? 'is-weekend' : ''}`}>
            {formatWeekdayFull(day.date)}
          </span>
        </div>
        {day.source === 'past' && <span className="badge badge-muted">прошедший день</span>}
      </div>

      <div className={`day-detail-body ${hasRightPanel ? 'has-side' : ''}`}>
        <div className="day-part-table-wrap">
          <table className="day-part-table">
            <thead>
              <tr>
                <th>Время</th>
                <th>t°</th>
                {toggles.showDescription && <th className="col-desc">Погода</th>}
                {toggles.showFeelsLike && <th>Ощущ.</th>}
                {toggles.showWind && <th>Ветер, {windUnitLabel(windUnit)}</th>}
                {toggles.showHumidity && <th>Влажн.</th>}
                {toggles.showPressure && <th>Давл., {pressureUnitLabel(pressureUnit)}</th>}
                {toggles.showPrecipitation && <th>Осадки</th>}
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

                return (
                  <tr key={part.key}>
                    <td className="part-label-cell">{part.label}</td>
                    <td className="part-temp-cell">
                      <div className="part-temp-inner">
                        <WeatherIcon code={part.weatherCode} isDay={part.isDay} size={24} />
                        <span>{tempRange}</span>
                      </div>
                    </td>
                    {toggles.showDescription && <td className="col-desc muted">{wmo.label}</td>}
                    {toggles.showFeelsLike && (
                      <td className="tabular">{formatTemp(part.apparentAvg, tempUnit)}</td>
                    )}
                    {toggles.showWind && (
                      <td className="tabular part-wind-cell">
                        <div className="part-wind-inner">
                          <span>{formatWindNumber(part.windSpeed, windUnit)}</span>
                          {part.windDirection != null && (
                            <>
                              <Navigation
                                size={12}
                                className="wind-arrow"
                                style={{ transform: `rotate(${part.windDirection + 135}deg)` }}
                              />
                              <span className="muted">{windDirectionLabel(part.windDirection)}</span>
                            </>
                          )}
                          {toggles.showWindGusts &&
                            part.windGusts != null &&
                            part.windSpeed != null &&
                            part.windGusts >= part.windSpeed + 3 && (
                              <span className="gust-tag" title="Порывы">
                                ↑{formatWindNumber(part.windGusts, windUnit)}
                              </span>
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
                      <td className="tabular accent-col">
                        {part.precipitation != null && part.precipitation >= 0.1
                          ? formatPrecip(part.precipitation)
                          : part.precipitationProbability != null &&
                              part.precipitationProbability >= 20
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
                  <span>УФ-индекс</span>
                  <strong style={{ color: uv.color }}>
                    {roundUvIndex(day.uvIndexMax)} · {uv.shortLabel}
                  </strong>
                </div>
              )}
              {aqi && day.aqiMax != null && (
                <div className="side-metric-row">
                  <span>Воздух (AQI)</span>
                  <strong style={{ color: aqi.color }}>
                    {Math.round(day.aqiMax)} · {aqi.label}
                  </strong>
                </div>
              )}
              {toggles.showWaterTemp && day.waterTemp != null && (
                <div className="side-metric-row">
                  <span>t° воды</span>
                  <strong>{formatTemp(day.waterTemp, tempUnit)}</strong>
                </div>
              )}
              {moon && (
                <div className="side-metric-row">
                  <span>Луна</span>
                  <strong>
                    {moon.emoji} {moon.label}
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
