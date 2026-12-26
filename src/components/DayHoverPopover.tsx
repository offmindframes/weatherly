import React, { useLayoutEffect, useRef, useState } from 'react';
import { Droplets, Eye, Gauge, Navigation, Waves, Wind } from 'lucide-react';
import { fmt, t } from '../i18n';
import { AppSettings, UnifiedDay } from '../types/weather';
import {
  aqiLabel,
  formatDayWithWeekday,
  formatPercent,
  formatPrecip,
  formatPressure,
  formatTemp,
  formatWind,
  windDirectionLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo } from '../utils/wmo';
import { MoonPhaseIcon } from './MoonPhaseIcon';
import { WeatherIcon } from './WeatherIcon';

interface DayHoverPopoverProps {
  day: UnifiedDay | null;
  anchorRect: DOMRect | null;
  settings: AppSettings;
}

export const DayHoverPopover: React.FC<DayHoverPopoverProps> = ({
  day,
  anchorRect,
  settings,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; ready: boolean }>({
    left: 0,
    top: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    if (!day || !anchorRect || !ref.current) {
      setPos((p) => ({ ...p, ready: false }));
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;

    let left = anchorRect.left + anchorRect.width / 2 - rect.width / 2;
    left = Math.max(margin, Math.min(vw - rect.width - margin, left));

    let top = anchorRect.top - rect.height - 10;
    if (top < margin) {
      top = Math.max(margin, Math.min(vh - rect.height - margin, anchorRect.bottom + 10));
    }

    setPos({ left, top, ready: true });
  }, [day, anchorRect]);

  if (!day || !anchorRect) return null;

  const { toggles, tempUnit, windUnit, pressureUnit } = settings;
  const wmo = describeWmo(day.weatherCode);
  const moon = toggles.showMoonPhase ? getMoonPhase(day.date) : null;
  const uv = toggles.showUvIndex && day.uvIndexMax != null ? getUvLevel(day.uvIndexMax) : null;
  const aqi = toggles.showAirQuality && day.aqiMax != null ? aqiLabel(day.aqiMax) : null;

  return (
    <div
      ref={ref}
      className="day-popover"
      style={{
        left: `${pos.left}px`,
        top: `${pos.top}px`,
        opacity: pos.ready ? 1 : 0,
      }}
      role="tooltip"
    >
      <div className="day-popover-header">
        <span className={day.isWeekend || day.isToday ? 'is-weekend' : undefined}>
          {formatDayWithWeekday(day.date)}
        </span>
        {day.source === 'climate-avg' && (
          <span className="badge badge-muted">
            {fmt(t.common.avgForYearsLower, { years: day.yearsSampled ?? 10 })}
          </span>
        )}
        {day.source === 'past' && <span className="badge badge-muted">{t.common.factBadgeLower}</span>}
      </div>

      <div className="day-popover-main">
        <WeatherIcon code={day.weatherCode} isDay size={38} />
        <div className="day-popover-temps">
          <div className="day-popover-temp-row">
            <span className="day-temp">{formatTemp(day.dayTemp, tempUnit)}</span>
            <span className="night-temp">{formatTemp(day.nightTemp, tempUnit)}</span>
          </div>
          {toggles.showDescription && <div className="day-popover-desc">{wmo.label}</div>}
          {toggles.showFeelsLike && day.source !== 'climate-avg' && day.apparentDay != null && (
            <div className="day-popover-feels">
              {fmt(t.home.feelsLike, { temp: formatTemp(day.apparentDay, tempUnit) })}
            </div>
          )}
        </div>
      </div>

      <div className="day-popover-metrics">
        {toggles.showPressure && day.pressureMsl != null && (
          <div className="popover-metric">
            <Gauge size={14} />
            <span>{formatPressure(day.pressureMsl, pressureUnit)}</span>
          </div>
        )}
        {toggles.showHumidity && day.humidity != null && (
          <div className="popover-metric">
            <Droplets size={14} />
            <span>{formatPercent(day.humidity)}</span>
          </div>
        )}
        {toggles.showWind && day.windSpeed != null && (
          <div className="popover-metric">
            <Wind size={14} />
            <span>
              {formatWind(day.windSpeed, windUnit)}
              {day.windDirection != null && (
                <>
                  {' '}
                  <Navigation
                    size={11}
                    style={{
                      display: 'inline',
                      transform: `rotate(${day.windDirection + 135}deg)`,
                      verticalAlign: '-1px',
                    }}
                  />{' '}
                  {windDirectionLabel(day.windDirection)}
                </>
              )}
            </span>
          </div>
        )}
        {toggles.showPrecipitation && day.precipitationSum != null && (
          <div className="popover-metric">
            <Droplets size={14} className="accent-blue" />
            <span>
              {formatPrecip(day.precipitationSum)}
              {day.precipitationProbability != null && day.precipitationProbability > 0
                ? ` · ${Math.round(day.precipitationProbability)}%`
                : ''}
            </span>
          </div>
        )}
        {toggles.showWaterTemp && day.waterTemp != null && (
          <div className="popover-metric">
            <Waves size={14} className="accent-blue" />
            <span>{fmt(t.dayCard.waterShort, { temp: formatTemp(day.waterTemp, tempUnit) })}</span>
          </div>
        )}
        {uv && day.uvIndexMax != null && (
          <div className="popover-metric">
            <Eye size={14} style={{ color: uv.color }} />
            <span>
              {fmt(t.dayCard.uvShort, { value: roundUvIndex(day.uvIndexMax), level: uv.shortLabel })}
            </span>
          </div>
        )}
        {aqi && day.aqiMax != null && (
          <div className="popover-metric">
            <span className="dot" style={{ background: aqi.color }} />
            <span>AQI {Math.round(day.aqiMax)}</span>
          </div>
        )}
        {moon && (
          <div className="popover-metric">
            <MoonPhaseIcon phase={moon.phase} size={14} />
            <span>{moon.label}</span>
          </div>
        )}
      </div>
    </div>
  );
};
