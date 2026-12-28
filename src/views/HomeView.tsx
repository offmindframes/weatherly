import React, { useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Droplets,
  Gauge,
  Leaf,
  Sun,
  Sunrise,
  Waves,
  Wind,
} from 'lucide-react';
import { DayPartCard, WindArrowIcon, aqiGradeIndex } from '../components/DayPartCard';
import { HeroSky } from '../components/HeroSky';
import { MiniMapCard } from '../components/MiniMapCard';
import { MoonPhaseIcon } from '../components/MoonPhaseIcon';
import { TenDayChart } from '../components/TenDayChart';
import { WeatherIcon } from '../components/WeatherIcon';
import { fmt, t } from '../i18n';
import { isDistrictScriptCompatible } from '../services/reverseGeocode';
import {
  AirQualityData,
  AppSettings,
  City,
  ForecastData,
  HourlyPoint,
  MarineData,
  ResolvedTheme,
  TempUnit,
  UnifiedDay,
  ViewId,
} from '../types/weather';
import {
  aqiLabel,
  formatCurrentPrecipLabel,
  formatDayMonthFull,
  formatDaylightSubLabel,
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
  resolvedTheme: ResolvedTheme;
  isMobile: boolean;
  singleDayDate?: string | null;
  focusedDate: string | null;
  returnHighlightDate?: string | null;
  focusSeq: number;
  onClearFocus: () => void;
  onOpenMap: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectDay: (date: string) => void;
  onOpenMobileDayDetails: (date: string) => void;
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
  const n = t.home.hints.precipNouns;
  if (code === 95 || code === 96 || code === 99) return n.thunder;
  if (code === 75 || code === 86) return n.heavySnow;
  if (code === 71 || code === 73 || code === 77 || code === 85) return n.snow;
  if (code === 56 || code === 57 || code === 66 || code === 67) return n.freezingRain;
  if (code === 51 || code === 53 || code === 55) return n.drizzle;
  if (code === 65 || code === 81 || code === 82) return n.heavyRain;
  if (code === 61 || code === 63 || code === 80) return n.rain;
  return n.generic;
}

function capitalize(str: string): string {
  return str.length > 0 ? str[0].toUpperCase() + str.slice(1) : str;
}

/**
 * Computes the minute difference between two local-timezone ISO timestamps ("YYYY-MM-DDTHH:MM").
 */
function minutesBetweenLocalIso(fromIso: string, toIso: string): number | null {
  const m1 = fromIso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  const m2 = toIso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!m1 || !m2) return null;
  const t1 = Date.UTC(+m1[1], +m1[2] - 1, +m1[3], +m1[4], +m1[5]);
  const t2 = Date.UTC(+m2[1], +m2[2] - 1, +m2[3], +m2[4], +m2[5]);
  return Math.round((t2 - t1) / 60_000);
}

function formatSoonDurationRu(diffMin: number): string {
  const mins = Math.max(15, Math.round(diffMin / 5) * 5);
  if (mins < 60) return fmt(t.home.hints.soonMinutes, { mins });
  if (mins === 60) return t.home.hints.soonOneHour;
  if (mins === 120) return t.home.hints.soonTwoHours;
  const h = Math.floor(mins / 60);
  const rem = mins % 60;
  return fmt(t.home.hints.soonHoursMin, { h, rem });
}

/**
 * Builds an honest weather hint strictly from real current + hourly Open-Meteo data.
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
      const diffMin = minutesBetweenLocalIso(cur.time, horizon[dryIdx].time);
      if (diffMin != null && diffMin > 0 && diffMin <= 120) {
        return capitalize(
          fmt(t.home.hints.stopSoon, {
            when: formatSoonDurationRu(diffMin),
            subject: noun.subject,
            verbStop: noun.verbStop,
          })
        );
      }
      const stopTime = formatHourFromIso(horizon[dryIdx].time);
      return capitalize(
        fmt(t.home.hints.stopAt, {
          time: stopTime,
          subject: noun.subject,
          verbStop: noun.verbStop,
        })
      );
    }
    return capitalize(fmt(t.home.hints.continuesHours, { subject: noun.subject }));
  }

  // Check for upcoming precipitation within next 12 hours
  const wetIdx = horizon.findIndex((h, idx) => idx >= 1 && isWetPoint(h.weatherCode, h.precipitation));
  if (wetIdx >= 1) {
    const noun = precipNoun(horizon[wetIdx].weatherCode);
    const diffMin = minutesBetweenLocalIso(cur.time, horizon[wetIdx].time);
    if (diffMin != null && diffMin > 0 && diffMin <= 120) {
      return capitalize(
        fmt(t.home.hints.startSoon, {
          when: formatSoonDurationRu(diffMin),
          verbStart: noun.verbStart,
          subject: noun.subject,
        })
      );
    }
    const startTime = formatHourFromIso(horizon[wetIdx].time);
    return capitalize(
      fmt(t.home.hints.startAfter, {
        time: startTime,
        verbStart: noun.verbStart,
        subject: noun.subject,
      })
    );
  }

  // Fog clearing hint
  if (cur.weatherCode === 45 || cur.weatherCode === 48) {
    const clearIdx = horizon.findIndex(
      (h, idx) => idx >= 1 && h.weatherCode != null && h.weatherCode !== 45 && h.weatherCode !== 48
    );
    if (clearIdx >= 1) {
      return fmt(t.home.hints.fogClearsAt, { time: formatHourFromIso(horizon[clearIdx].time) });
    }
    return t.home.hints.fogContinues;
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
        return fmt(t.home.hints.nightCooling, { temp: formatTemp(minT, tempUnit) });
      }
    }
  }

  // Daytime dry hint up to sunset if sunset is still ahead
  if (cur.isDay && today?.sunset && today.sunset > cur.time) {
    return t.home.hints.dryUntilSunset;
  }

  return t.home.hints.dryNextHours;
}

export const HomeView: React.FC<HomeViewProps> = ({
  city,
  forecast,
  airQuality,
  marine,
  upcomingDays,
  today,
  settings,
  resolvedTheme,
  isMobile,
  singleDayDate = null,
  focusedDate,
  returnHighlightDate = null,
  focusSeq,
  onClearFocus,
  onOpenMap,
  onNavigate,
  onSelectDay,
  onOpenMobileDayDetails,
  onHoverDay,
}) => {
  const { toggles, tempUnit, windUnit, pressureUnit, miniMapPosition } = settings;
  const cur = forecast.current;
  const todayIso = cur.time.slice(0, 10);
  const wmo = describeWmo(cur.weatherCode);

  // Split 10-day temperature chart from 16-day forecast cards feed
  const chartDays = useMemo(() => upcomingDays.slice(0, 10), [upcomingDays]);
  const cardDays = useMemo(() => upcomingDays.slice(0, 16), [upcomingDays]);
  const visibleCardDays = useMemo(() => {
    if (toggles.homeDayCards) return cardDays;
    if (!singleDayDate) return [];
    const match = cardDays.find((d) => d.date === singleDayDate);
    return match ? [match] : [];
  }, [toggles.homeDayCards, cardDays, singleDayDate]);
  const hourlyScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusedDate) return;
    const el = document.getElementById(`day-card-${focusedDate}`);
    if (el) {
      const reduced =
        !toggles.weatherAnimations ||
        (typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches);

      const scrollContainer = el.closest('.content-scroll') as HTMLElement | null;
      const topBar = scrollContainer?.querySelector('.top-bar') as HTMLElement | null;

      if (scrollContainer) {
        const containerRect = scrollContainer.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        const headerOffset = topBar ? topBar.getBoundingClientRect().height : 78;
        const targetTop = Math.max(
          0,
          scrollContainer.scrollTop + (elRect.top - containerRect.top) - headerOffset - 10
        );
        scrollContainer.scrollTo({
          top: targetTop,
          behavior: reduced ? 'auto' : 'smooth',
        });
      } else {
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
      el.focus({ preventScroll: true });
    }
    const timer = window.setTimeout(onClearFocus, 2200);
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
    [forecast, nextHours, today, tempUnit, settings.language]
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

  // Semantic metric cards: color tone is bound to metric key (never shifts when sibling toggles off)
  const wellnessCards: Array<{ key: string; node: React.ReactNode }> = [];

  if (toggles.showWind) {
    wellnessCards.push({
      key: 'wind',
      node: (
        <article className="wellness-card metric-tone-lavender">
          <div className="wellness-label">
            <Wind size={17} aria-hidden="true" />
            <span>{t.home.windTitle}</span>
          </div>
          <div className="wellness-value tabular">
            <span>{formatWind(cur.windSpeed, windUnit)}</span>
            {cur.windDirection != null && <WindArrowIcon direction={cur.windDirection} />}
          </div>
          <div className="wellness-foot">
            {cur.windDirection != null ? windDirectionLabel(cur.windDirection) : t.home.windDirEmpty}
            {toggles.showWindGusts &&
            cur.windGusts != null &&
            cur.windSpeed != null &&
            cur.windGusts > cur.windSpeed
              ? fmt(t.home.windGustsUpTo, { gust: formatWind(cur.windGusts, windUnit) })
              : ''}
          </div>
        </article>
      ),
    });
  }

  if (toggles.showHumidity) {
    wellnessCards.push({
      key: 'humidity',
      node: (
        <article className="wellness-card metric-tone-surface">
          <div className="wellness-label">
            <Droplets size={17} aria-hidden="true" />
            <span>{t.home.humidityTitle}</span>
          </div>
          <div className="wellness-value tabular">{formatPercent(cur.humidity)}</div>
          <div className="wellness-foot">
            {cur.cloudCover != null
              ? fmt(t.home.cloudCover, { value: formatPercent(cur.cloudCover) })
              : t.home.cloudCoverEmpty}
          </div>
        </article>
      ),
    });
  }

  if (toggles.showPressure) {
    wellnessCards.push({
      key: 'pressure',
      node: (
        <article className="wellness-card metric-tone-lavender">
          <div className="wellness-label">
            <Gauge size={17} aria-hidden="true" />
            <span>{t.home.pressureTitle}</span>
          </div>
          <div className="wellness-value tabular">
            {formatPressure(cur.pressureMsl, pressureUnit)}
          </div>
          <div className="wellness-foot">
            {cur.pressureMsl == null
              ? t.common.noData
              : cur.pressureMsl < 1005
                ? t.home.pressureLow
                : cur.pressureMsl > 1022
                  ? t.home.pressureHigh
                  : t.home.pressureNormal}
          </div>
        </article>
      ),
    });
  }

  if (toggles.showDaylight && today) {
    wellnessCards.push({
      key: 'daylight',
      node: (
        <article className="wellness-card metric-tone-apricot">
          <div className="wellness-label">
            <Sunrise size={17} aria-hidden="true" />
            <span>{t.home.daylightTitle}</span>
          </div>
          <div className="wellness-value tabular">{formatDuration(today.daylightDuration)}</div>
          <div className="wellness-foot tabular">
            {formatDaylightSubLabel(today.sunrise, today.sunset, today.daylightDuration)}
          </div>
        </article>
      ),
    });
  }

  if (toggles.showUvIndex && !hideUvCard) {
    const level = uvKnownValue != null ? getUvLevel(uvKnownValue) : null;
    const uvInteractive = toggles.tabUv;
    const content = (
      <>
        <div className="wellness-label">
          <Sun size={17} aria-hidden="true" />
          <span>{t.home.uvTitle}</span>
        </div>
        <div className="wellness-value tabular">
          <span>{cur.uvIndex != null ? roundUvIndex(cur.uvIndex) : '—'}</span>
          {todayUvMax != null && (
            <span className="wellness-sub">
              {fmt(t.home.uvMaxShort, { value: roundUvIndex(todayUvMax) })}
            </span>
          )}
        </div>
        <div className="wellness-foot">{level ? level.label : t.common.noData}</div>
        {uvInteractive && (
          <span className="wellness-chevron" aria-hidden="true">
            <ChevronRight size={17} />
          </span>
        )}
      </>
    );

    wellnessCards.push({
      key: 'uv',
      node: uvInteractive ? (
        <button
          type="button"
          className="wellness-card metric-tone-mint is-clickable"
          onClick={() => onNavigate('uv')}
        >
          {content}
        </button>
      ) : (
        <article className="wellness-card metric-tone-mint">{content}</article>
      ),
    });
  }

  if (toggles.showAirQuality && airQuality?.currentAqi != null) {
    const info = aqiLabel(airQuality.currentAqi);
    const grade = aqiGradeIndex(airQuality.currentAqi);
    wellnessCards.push({
      key: 'aqi',
      node: (
        <article className="wellness-card metric-tone-surface">
          <div className="wellness-label">
            <Leaf size={17} aria-hidden="true" />
            <span>{t.home.airTitle}</span>
          </div>
          <div className="wellness-value tabular">
            <span className={`grade grade-${grade}`}>{Math.round(airQuality.currentAqi)}</span>
            <span className="wellness-sub">AQI</span>
          </div>
          <div className="wellness-foot">
            {info.label}
            {airQuality.pm25 != null ? ` · PM2.5 ${Math.round(airQuality.pm25)}` : ''}
          </div>
        </article>
      ),
    });
  }

  if (toggles.showWaterTemp && marine?.available && marine.currentWaterTemp != null) {
    wellnessCards.push({
      key: 'water',
      node: (
        <article className="wellness-card metric-tone-lavender">
          <div className="wellness-label">
            <Waves size={17} aria-hidden="true" />
            <span>{t.home.waterTitle}</span>
          </div>
          <div className="wellness-value tabular">
            {formatTemp(marine.currentWaterTemp, tempUnit)}
          </div>
          <div className="wellness-foot">{t.home.waterSubtitle}</div>
        </article>
      ),
    });
  }

  if (toggles.showMoonPhase && (today?.date || todayIso)) {
    const moon = getMoonPhase(today?.date ?? todayIso);
    wellnessCards.push({
      key: 'moon',
      node: (
        <article className="wellness-card metric-tone-peach">
          <div className="wellness-label">
            <MoonPhaseIcon phase={moon.phase} size={17} />
            <span>{t.home.moonTitle}</span>
          </div>
          <div className="wellness-value tabular">{moon.illumination}%</div>
          <div className="wellness-foot">{moon.label}</div>
        </article>
      ),
    });
  }

  const miniMapNode = showMiniMap ? (
    <MiniMapCard
      city={city}
      theme={resolvedTheme}
      language={settings.language}
      onOpenMap={onOpenMap}
    />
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
            {city.district && isDistrictScriptCompatible(city.name, city.district)
              ? `${city.district} · `
              : ''}
            {formatDayMonthFull(todayIso)} · {formatHourFromIso(cur.time)}
          </small>
        </div>

        <div className="hero-temp tabular">{formatTemp(cur.temperature, tempUnit)}</div>

        <div className="hero-summary">
          {toggles.showDescription && <strong className="hero-cond">{wmo.label}</strong>}
          {toggles.showFeelsLike && cur.apparentTemperature != null && (
            <span className="hero-feels">
              {fmt(t.home.feelsLike, { temp: formatTemp(cur.apparentTemperature, tempUnit) })}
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
        <section className="card hourly-card" aria-label={t.home.hourlyAria}>
          <div className="card-heading">
            <h2>{t.home.hourlyTitle}</h2>
            <div className="hourly-arrows">
              <button
                type="button"
                className="heading-icon-btn"
                onClick={() => scrollHourly(-1)}
                aria-label={t.home.hourlyEarlier}
                title={t.home.hourlyEarlier}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="heading-icon-btn"
                onClick={() => scrollHourly(1)}
                aria-label={t.home.hourlyLater}
                title={t.home.hourlyLater}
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
                      {isNow ? t.common.now : formatHourFromIso(h.time)}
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

      {/* Погода и самочувствие */}
      {toggles.homeWellness && wellnessCards.length > 0 && (
        <section className="section-block">
          <div className="section-header">
            <h2>{t.home.wellnessTitle}</h2>
            {toggles.tabUv && toggles.showUvIndex && hideUvCard && uvForLowCheck != null && (
              <button type="button" className="text-link" onClick={() => onNavigate('uv')}>
                {fmt(t.home.uvLowLink, { uv: roundUvIndex(uvForLowCheck) })}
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
      {toggles.homeTenDayChart && chartDays.length > 0 && (
        <section className="card section-card ten-day-card">
          <div className="section-header ten-day-header">
            <h2>{t.home.tenDayTitle}</h2>
            <div className="ten-day-legend" aria-hidden="true">
              <span className="ten-day-legend-item is-day">{t.common.day}</span>
              <span className="ten-day-legend-item is-night">{t.common.night}</span>
            </div>
          </div>
          <TenDayChart
            days={chartDays}
            settings={settings}
            selectedDate={focusedDate}
            onSelectDay={onSelectDay}
            onHoverDay={onHoverDay}
          />
        </section>
      )}

      {/* 16-day detailed cards feed (or single selected card when feed is off) */}
      {visibleCardDays.length > 0 && (
        <div className="day-cards-list">
          {visibleCardDays.map((day) => (
            <DayPartCard
              key={day.date}
              domId={`day-card-${day.date}`}
              day={day}
              todayIso={todayIso}
              settings={settings}
              nowTimeIso={cur.time}
              highlighted={focusedDate === day.date || returnHighlightDate === day.date}
              isMobile={isMobile}
              onOpenDetails={onOpenMobileDayDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
};
