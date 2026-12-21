import React, { useEffect } from 'react';
import {
  Droplets,
  Gauge,
  Navigation,
  Sun,
  Sunrise,
  Waves,
  Wind,
} from 'lucide-react';
import { DayPartCard } from '../components/DayPartCard';
import { MiniMapCard } from '../components/MiniMapCard';
import { TenDayChart } from '../components/TenDayChart';
import { WeatherIcon } from '../components/WeatherIcon';
import {
  AirQualityData,
  AppSettings,
  City,
  ForecastData,
  MarineData,
  UnifiedDay,
  ViewId,
} from '../types/weather';
import {
  aqiLabel,
  formatCurrentPrecipLabel,
  formatDuration,
  formatHourFromIso,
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

interface HomeViewProps {
  city: City;
  forecast: ForecastData;
  airQuality: AirQualityData | null;
  marine: MarineData | null;
  upcomingDays: UnifiedDay[];
  today: UnifiedDay | undefined;
  settings: AppSettings;
  focusedDate: string | null;
  focusSeq: number;
  onClearFocus: () => void;
  onOpenMap: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectDay: (date: string) => void;
  onHoverDay: (day: UnifiedDay | null, rect: DOMRect | null) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  city,
  forecast,
  airQuality,
  marine,
  upcomingDays,
  today,
  settings,
  focusedDate,
  focusSeq,
  onClearFocus,
  onOpenMap,
  onNavigate,
  onSelectDay,
  onHoverDay,
}) => {
  const { toggles, tempUnit, windUnit, pressureUnit } = settings;
  const cur = forecast.current;
  const todayIso = cur.time.slice(0, 10);
  const wmo = describeWmo(cur.weatherCode);
  const tenDays = upcomingDays.slice(0, 10);

  useEffect(() => {
    if (!focusedDate) return;
    const el = document.getElementById(`day-card-${focusedDate}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const timer = window.setTimeout(onClearFocus, 1800);
    return () => {
      window.clearTimeout(timer);
    };
  }, [focusedDate, focusSeq, onClearFocus]);

  const currentHourIso = cur.time.slice(0, 13);
  const foundStartIdx = forecast.hourly.findIndex((h) => h.time.slice(0, 13) >= currentHourIso);
  const nextHours = foundStartIdx >= 0 ? forecast.hourly.slice(foundStartIdx, foundStartIdx + 24) : [];

  const todayUvMax = today?.uvIndexMax ?? null;
  const uvKnownValue = cur.uvIndex ?? todayUvMax;
  const uvForLowCheck = todayUvMax ?? cur.uvIndex;
  const hideUvCard =
    toggles.hideUvOnHomeWhenLow && uvForLowCheck != null && roundUvIndex(uvForLowCheck) <= 2;

  const currentPrecipLabel = formatCurrentPrecipLabel(cur.precipitation, cur.intervalSeconds);

  const wellnessCards: Array<{ key: string; node: React.ReactNode }> = [];

  if (toggles.showUvIndex && !hideUvCard) {
    const level = uvKnownValue != null ? getUvLevel(uvKnownValue) : null;
    wellnessCards.push({
      key: 'uv',
      node: (
        <button
          type="button"
          className={`wellness-card ${toggles.tabUv ? 'is-clickable' : ''}`}
          onClick={() => toggles.tabUv && onNavigate('uv')}
        >
          <div className="wellness-label">
            <Sun size={15} style={{ color: level?.color ?? 'var(--text-muted)' }} />
            <span>УФ-индекс</span>
          </div>
          <div className="wellness-value" style={level ? { color: level.color } : undefined}>
            {cur.uvIndex != null ? roundUvIndex(cur.uvIndex) : '—'}{' '}
            {todayUvMax != null && (
              <span className="wellness-sub">· макс. {roundUvIndex(todayUvMax)}</span>
            )}
          </div>
          <div className="wellness-foot">{level ? level.label : 'Нет данных'}</div>
        </button>
      ),
    });
  }

  if (toggles.showAirQuality && airQuality?.currentAqi != null) {
    const info = aqiLabel(airQuality.currentAqi);
    wellnessCards.push({
      key: 'aqi',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <span className="dot" style={{ background: info.color }} />
            <span>Качество воздуха</span>
          </div>
          <div className="wellness-value" style={{ color: info.color }}>
            {Math.round(airQuality.currentAqi)}{' '}
            <span className="wellness-sub">AQI</span>
          </div>
          <div className="wellness-foot">
            {info.label}
            {airQuality.pm25 != null ? ` · PM2.5 ${Math.round(airQuality.pm25)}` : ''}
          </div>
        </div>
      ),
    });
  }

  if (toggles.showWind) {
    wellnessCards.push({
      key: 'wind',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <Wind size={15} />
            <span>Ветер</span>
          </div>
          <div className="wellness-value">
            {formatWind(cur.windSpeed, windUnit)}{' '}
            {cur.windDirection != null && (
              <Navigation
                size={14}
                className="wind-arrow"
                style={{ transform: `rotate(${cur.windDirection + 135}deg)` }}
              />
            )}
          </div>
          <div className="wellness-foot">
            {cur.windDirection != null ? windDirectionLabel(cur.windDirection) : 'Направление —'}
            {toggles.showWindGusts &&
            cur.windGusts != null &&
            cur.windSpeed != null &&
            cur.windGusts > cur.windSpeed
              ? ` · порывы ${formatWind(cur.windGusts, windUnit)}`
              : ''}
          </div>
        </div>
      ),
    });
  }

  if (toggles.showPressure) {
    wellnessCards.push({
      key: 'pressure',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <Gauge size={15} />
            <span>Давление</span>
          </div>
          <div className="wellness-value">{formatPressure(cur.pressureMsl, pressureUnit)}</div>
          <div className="wellness-foot">
            {cur.pressureMsl == null
              ? 'Нет данных'
              : cur.pressureMsl < 1005
                ? 'Пониженное'
                : cur.pressureMsl > 1022
                  ? 'Повышенное'
                  : 'В норме'}
          </div>
        </div>
      ),
    });
  }

  if (toggles.showHumidity) {
    wellnessCards.push({
      key: 'humidity',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <Droplets size={15} className="accent-blue" />
            <span>Влажность</span>
          </div>
          <div className="wellness-value">{formatPercent(cur.humidity)}</div>
          <div className="wellness-foot">
            {cur.cloudCover != null ? `Облачность ${formatPercent(cur.cloudCover)}` : 'Облачность —'}
          </div>
        </div>
      ),
    });
  }

  if (toggles.showDaylight && today) {
    wellnessCards.push({
      key: 'daylight',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <Sunrise size={15} style={{ color: '#f5b82e' }} />
            <span>Световой день</span>
          </div>
          <div className="wellness-value">{formatDuration(today.daylightDuration)}</div>
          <div className="wellness-foot">
            {formatHourFromIso(today.sunrise)} — {formatHourFromIso(today.sunset)}
          </div>
        </div>
      ),
    });
  }

  if (toggles.showWaterTemp && marine?.available && marine.currentWaterTemp != null) {
    wellnessCards.push({
      key: 'water',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <Waves size={15} className="accent-blue" />
            <span>Температура воды</span>
          </div>
          <div className="wellness-value">{formatTemp(marine.currentWaterTemp, tempUnit)}</div>
          <div className="wellness-foot">Поверхность водоёма</div>
        </div>
      ),
    });
  }

  if (toggles.showMoonPhase && (today?.date || todayIso)) {
    const moon = getMoonPhase(today?.date ?? todayIso);
    wellnessCards.push({
      key: 'moon',
      node: (
        <div className="wellness-card">
          <div className="wellness-label">
            <span>{moon.emoji}</span>
            <span>Фаза луны</span>
          </div>
          <div className="wellness-value">{moon.illumination}%</div>
          <div className="wellness-foot">{moon.label}</div>
        </div>
      ),
    });
  }

  return (
    <div className="view-stack">
      {/* Live Mini-Map Header */}
      {toggles.homeMiniMap && toggles.tabMap && (
        <MiniMapCard city={city} theme={settings.theme} onOpenMap={onOpenMap} />
      )}

      {/* Hero current weather */}
      <section className="card hero-card">
        <div className="hero-top">
          <div className="hero-left">
            <div className="hero-city">
              <h1>{city.name}</h1>
              {city.region && city.region !== city.name && (
                <span className="hero-region">{city.region}</span>
              )}
            </div>
            <div className="hero-temp-row">
              <span className="hero-temp">{formatTemp(cur.temperature, tempUnit)}</span>
              <WeatherIcon code={cur.weatherCode} isDay={cur.isDay} size={68} />
            </div>
            <div className="hero-summary">
              {toggles.showDescription && <span className="hero-desc">{wmo.label}</span>}
              {toggles.showFeelsLike && cur.apparentTemperature != null && (
                <span className="hero-feels">
                  Ощущается как {formatTemp(cur.apparentTemperature, tempUnit)}
                </span>
              )}
              {toggles.showPrecipitation && currentPrecipLabel && (
                <span className="hero-precip">{currentPrecipLabel}</span>
              )}
            </div>
          </div>

          <div className="hero-quick-stats">
            {toggles.showWind && (
              <div className="hero-stat">
                <Wind size={16} />
                <span>{formatWind(cur.windSpeed, windUnit)}</span>
                {cur.windDirection != null && (
                  <span className="muted">{windDirectionLabel(cur.windDirection)}</span>
                )}
              </div>
            )}
            {toggles.showHumidity && (
              <div className="hero-stat">
                <Droplets size={16} />
                <span>{formatPercent(cur.humidity)}</span>
              </div>
            )}
            {toggles.showPressure && (
              <div className="hero-stat">
                <Gauge size={16} />
                <span>{formatPressure(cur.pressureMsl, pressureUnit)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Hourly strip */}
        {toggles.homeHourly && nextHours.length > 0 && (
          <div className="hourly-strip" role="list" aria-label="Почасовой прогноз">
            {nextHours.map((h, i) => (
              <div key={h.time} className={`hourly-item ${i === 0 ? 'is-now' : ''}`} role="listitem">
                <span className="hourly-time">
                  {i === 0 ? 'Сейчас' : formatHourFromIso(h.time)}
                </span>
                <WeatherIcon code={h.weatherCode} isDay={h.isDay ?? true} size={28} />
                <span className="hourly-temp">{formatTemp(h.temperature, tempUnit)}</span>
                {toggles.showPrecipitation && (
                  <span className="hourly-precip">
                    {h.precipitation != null && h.precipitation >= 0.1
                      ? formatPrecip(h.precipitation)
                      : h.precipitationProbability != null && h.precipitationProbability >= 20
                        ? `${Math.round(h.precipitationProbability)}%`
                        : ''}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Погода и самочувствие — strictly wrapping grid, NO horizontal scroll */}
      {toggles.homeWellness && wellnessCards.length > 0 && (
        <section className="section-block">
          <div className="section-header">
            <h2>Погода и самочувствие</h2>
            {toggles.tabUv && toggles.showUvIndex && hideUvCard && uvForLowCheck != null && (
              <button type="button" className="text-link" onClick={() => onNavigate('uv')}>
                УФ сейчас низкий ({roundUvIndex(uvForLowCheck)}) →
              </button>
            )}
          </div>
          <div className="wellness-grid">
            {wellnessCards.map((c) => (
              <React.Fragment key={c.key}>{c.node}</React.Fragment>
            ))}
          </div>
        </section>
      )}

      {/* 10-day spline chart preview */}
      {toggles.homeTenDayChart && tenDays.length > 0 && (
        <section className="card section-card">
          <div className="section-header">
            <div>
              <h2>Прогноз на 10 дней</h2>
              {toggles.homeDayCards && (
                <p className="section-sub">Нажми на день на графике, чтобы перейти к его карточке</p>
              )}
            </div>
          </div>
          <TenDayChart
            days={tenDays}
            settings={settings}
            compact
            onSelectDay={onSelectDay}
            onHoverDay={onHoverDay}
          />
        </section>
      )}

      {/* 10-day detailed cards feed */}
      {toggles.homeDayCards && tenDays.length > 0 && (
        <div className="day-cards-list">
          {tenDays.map((day) => (
            <DayPartCard
              key={day.date}
              domId={`day-card-${day.date}`}
              day={day}
              settings={settings}
              nowTimeIso={cur.time}
              highlighted={focusedDate === day.date}
            />
          ))}
        </div>
      )}
    </div>
  );
};
