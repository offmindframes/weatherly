import React, { useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Droplets,
  Gauge,
  Navigation,
  Sun,
  Sunrise,
  Waves,
  Wind,
} from 'lucide-react';
import { DayPartCard } from '../components/DayPartCard';
import { HeroSky } from '../components/HeroSky';
import { MiniMapCard } from '../components/MiniMapCard';
import { TenDayChart } from '../components/TenDayChart';
import { WeatherIcon } from '../components/WeatherIcon';
import {
  AirQualityData,
  AppSettings,
  City,
  ForecastData,
  HourlyPoint,
  MarineData,
  TempUnit,
  UnifiedDay,
  ViewId,
} from '../types/weather';
import {
  aqiLabel,
  formatCurrentPrecipLabel,
  formatDayMonthFull,
  formatDuration,
  formatHourFromIso,
  formatPercent,
  formatPressure,
  formatTemp,
  formatWind,
  windDirectionLabel,
} from '../utils/format';
import { getMoonPhase } from '../utils/moon';
import { getUvLevel, roundUvIndex } from '../utils/uv';
import { describeWmo, isPrecipWmoCode } from '../utils/wmo';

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

function isWetPoint(code: number | null | undefined, precipMm: number | null | undefined): boolean {
  if (precipMm != null && Number.isFinite(precipMm) && precipMm > 0) return true;
  return isPrecipWmoCode(code);
}

/**
 * Determines whether precipitation is occurring now or expected within the next 2 hours.
 * Relies strictly on non-zero precipitation amount or precipitation WMO codes (never probability alone).
 */
function isWetNowOrNextTwoHours(forecast: ForecastData, nextHours: HourlyPoint[]): boolean {
  const cur = forecast.current;
  if (isWetPoint(cur.weatherCode, cur.precipitation)) return true;
  const windowHours = nextHours.slice(0, 3);
  return windowHours.some((h) => isWetPoint(h.weatherCode, h.precipitation));
}

function precipNoun(code: number | null | undefined): {
  subject: string;
  verbStop: string;
  verbStart: string;
} {
  if (code === 95 || code === 96 || code === 99) {
    return { subject: 'гроза', verbStop: 'стихнет', verbStart: 'ожидается' };
  }
  if (code === 75 || code === 86) {
    return { subject: 'сильный снег', verbStop: 'ослабеет', verbStart: 'ожидается' };
  }
  if (code === 71 || code === 73 || code === 77 || code === 85) {
    return { subject: 'снег', verbStop: 'прекратится', verbStart: 'ожидается' };
  }
  if (code === 56 || code === 57 || code === 66 || code === 67) {
    return { subject: 'ледяной дождь', verbStop: 'прекратится', verbStart: 'ожидается' };
  }
  if (code === 51 || code === 53 || code === 55) {
    return { subject: 'морось', verbStop: 'закончится', verbStart: 'ожидается' };
  }
  if (code === 65 || code === 81 || code === 82) {
    return { subject: 'ливень', verbStop: 'ослабеет', verbStart: 'ожидается' };
  }
  if (code === 61 || code === 63 || code === 80) {
    return { subject: 'дождь', verbStop: 'прекратится', verbStart: 'ожидается' };
  }
  return { subject: 'осадки', verbStop: 'прекратятся', verbStart: 'ожидаются' };
}

function capitalize(str: string): string {
  return str.length > 0 ? str[0].toUpperCase() + str.slice(1) : str;
}

/**
 * Builds an honest weather hint strictly from real current + hourly Open-Meteo data
 * without fabricated minute-level precision.
 */
function buildWeatherHint(
  forecast: ForecastData,
  nextHours: HourlyPoint[],
  today: UnifiedDay | undefined,
  tempUnit: TempUnit
): string | null {
  const cur = forecast.current;
  const horizon = nextHours.slice(0, 12);

  if (horizon.length === 0) {
    return formatCurrentPrecipLabel(cur.precipitation, cur.intervalSeconds);
  }

  const wetNow = isWetPoint(cur.weatherCode, cur.precipitation);

  if (wetNow) {
    const noun = precipNoun(cur.weatherCode);
    const dryIdx = horizon.findIndex((h, idx) => idx >= 1 && !isWetPoint(h.weatherCode, h.precipitation));
    if (dryIdx >= 1) {
      const stopTime = formatHourFromIso(horizon[dryIdx].time);
      return `К ${stopTime} ${noun.subject} ${noun.verbStop}`;
    }
    return `${capitalize(noun.subject)} сохранится ближайшие часы`;
  }

  // Check for upcoming precipitation within next 12 hours
  const wetIdx = horizon.findIndex((h, idx) => idx >= 1 && isWetPoint(h.weatherCode, h.precipitation));
  if (wetIdx >= 1) {
    const noun = precipNoun(horizon[wetIdx].weatherCode);
    const startTime = formatHourFromIso(horizon[wetIdx].time);
    if (wetIdx === 1) {
      return `В ближайший час ${noun.verbStart} ${noun.subject}`;
    }
    if (wetIdx === 2) {
      return `Около ${startTime} ${noun.verbStart} ${noun.subject}`;
    }
    return `После ${startTime} ${noun.verbStart} ${noun.subject}`;
  }

  // Fog clearing hint
  if (cur.weatherCode === 45 || cur.weatherCode === 48) {
    const clearIdx = horizon.findIndex(
      (h, idx) => idx >= 1 && h.weatherCode != null && h.weatherCode !== 45 && h.weatherCode !== 48
    );
    if (clearIdx >= 1) {
      return `К ${formatHourFromIso(horizon[clearIdx].time)} туман рассеется`;
    }
    return 'Туман сохранится ближайшие часы';
  }

  // Night cooling hint when clear/dry and temperature drops noticeably
  if (!cur.isDay && cur.temperature != null) {
    const temps = horizon
      .slice(1, 9)
      .map((h) => h.temperature)
      .filter((t): t is number => t != null && Number.isFinite(t));
    if (temps.length > 0) {
      const minT = Math.min(...temps);
      if (cur.temperature - minT >= 3) {
        return `К утру похолодает до ${formatTemp(minT, tempUnit)}`;
      }
    }
  }

  // Daytime dry hint up to sunset if sunset is still ahead
  if (cur.isDay && today?.sunset && today.sunset > cur.time) {
    return 'До заката без осадков';
  }

  return 'Ближайшие часы без осадков';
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
  const { toggles, tempUnit, windUnit, pressureUnit, miniMapPosition } = settings;
  const cur = forecast.current;
  const todayIso = cur.time.slice(0, 10);
  const wmo = describeWmo(cur.weatherCode);
  const tenDays = upcomingDays.slice(0, 10);
  const hourlyScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusedDate) return;
    const el = document.getElementById(`day-card-${focusedDate}`);
    if (el) {
      const reduced =
        !toggles.weatherAnimations ||
        (typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
    const timer = window.setTimeout(onClearFocus, 1800);
    return () => {
      window.clearTimeout(timer);
    };
  }, [focusedDate, focusSeq, onClearFocus, toggles.weatherAnimations]);

  const currentHourIso = cur.time.slice(0, 13);
  const nextHours = useMemo(() => {
    const foundStartIdx = forecast.hourly.findIndex((h) => h.time.slice(0, 13) >= currentHourIso);
    return foundStartIdx >= 0 ? forecast.hourly.slice(foundStartIdx, foundStartIdx + 24) : [];
  }, [forecast.hourly, currentHourIso]);

  const weatherHint = useMemo(
    () => buildWeatherHint(forecast, nextHours, today, tempUnit),
    [forecast, nextHours, today, tempUnit]
  );

  const showMiniMap = toggles.homeMiniMap && toggles.tabMap;
  const showHourly = toggles.homeHourly && nextHours.length > 0;
  const miniMapAboveHourly =
    !showHourly ||
    miniMapPosition === 'below-hero' ||
    (miniMapPosition === 'auto' && isWetNowOrNextTwoHours(forecast, nextHours));

  const scrollHourly = (direction: -1 | 1) => {
    const el = hourlyScrollRef.current;
    if (!el) return;
    const reduced =
      !toggles.weatherAnimations ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    el.scrollBy({
      left: direction * Math.max(220, el.clientWidth * 0.8),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const todayUvMax = today?.uvIndexMax ?? null;
  const uvKnownValue = cur.uvIndex ?? todayUvMax;
  const uvForLowCheck = todayUvMax ?? cur.uvIndex;
  const hideUvCard =
    toggles.hideUvOnHomeWhenLow && uvForLowCheck != null && roundUvIndex(uvForLowCheck) <= 2;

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

  const miniMapNode = showMiniMap ? (
    <MiniMapCard city={city} theme={settings.theme} onOpenMap={onOpenMap} />
  ) : null;

  return (
    <div className="view-stack home-grid">
      {/* Hero Canvas 2D Landscape */}
      <HeroSky
        weatherCode={cur.weatherCode}
        isDay={cur.isDay}
        animationsEnabled={toggles.weatherAnimations}
      >
        <div className="hero-place">
          <h1>{city.name}</h1>
          <small>
            {formatDayMonthFull(todayIso)} · {formatHourFromIso(cur.time)}
          </small>
        </div>

        <div className="hero-temp tabular">{formatTemp(cur.temperature, tempUnit)}</div>

        <div className="hero-summary">
          {toggles.showDescription && <strong className="hero-cond">{wmo.label}</strong>}
          {toggles.showFeelsLike && cur.apparentTemperature != null && (
            <span className="hero-feels">
              Ощущается как {formatTemp(cur.apparentTemperature, tempUnit)}
            </span>
          )}
        </div>

        {weatherHint && (
          <div className="hero-hint">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 10q5 14 10 0 5 14 10-1M2 5q5 14 10 0 5 14 10-1" />
            </svg>
            <span>{weatherHint}</span>
          </div>
        )}
      </HeroSky>

      {/* Mini-Map above hourly when configured or Auto triggers on precipitation */}
      {miniMapAboveHourly && miniMapNode}

      {/* Hourly Strip Card (up to 24 hours, non-interactive tiles) */}
      {showHourly && (
        <section className="card hourly-card" aria-label="Почасовой прогноз">
          <div className="card-heading">
            <h2>По часам</h2>
            <div className="hourly-arrows">
              <button
                type="button"
                className="heading-icon-btn"
                onClick={() => scrollHourly(-1)}
                aria-label="Раньше"
                title="Раньше"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="heading-icon-btn"
                onClick={() => scrollHourly(1)}
                aria-label="Позже"
                title="Позже"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={hourlyScrollRef} className="hourly-scroll">
            <div className="hourly-strip" role="list">
              {nextHours.map((h, i) => {
                const isNow = i === 0;
                const hourCode = isNow && cur.weatherCode != null ? cur.weatherCode : h.weatherCode;
                const hourIsDay = isNow ? cur.isDay : (h.isDay ?? true);
                const hourTemp = isNow && cur.temperature != null ? cur.temperature : h.temperature;
                const precipProb = h.precipitationProbability;

                return (
                  <div
                    key={h.time}
                    className={`hourly-item ${isNow ? 'is-now' : ''}`}
                    role="listitem"
                    aria-current={isNow ? 'time' : undefined}
                  >
                    <small className="hourly-time">
                      {isNow ? 'Сейчас' : formatHourFromIso(h.time)}
                    </small>
                    <WeatherIcon code={hourCode} isDay={hourIsDay} size={39} />
                    <b className="hourly-temp tabular">{formatTemp(hourTemp, tempUnit)}</b>
                    {toggles.showPrecipitation && (
                      <small className="hourly-precip tabular">
                        {precipProb != null && Number.isFinite(precipProb)
                          ? `${Math.round(precipProb)}%`
                          : '—'}
                      </small>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Mini-Map below hourly (default position) */}
      {!miniMapAboveHourly && miniMapNode}

      {/* Погода и самочувствие — Stage 2 will restyle cards in detail */}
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
