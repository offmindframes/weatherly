import React, { useEffect, useMemo, useState } from 'react';
import { Glasses, Home, Shirt, SunMedium, Umbrella } from 'lucide-react';
import { UvCharacter } from '../components/UvCharacter';
import { ForecastData } from '../types/weather';
import { formatHourFromIso, formatRelativeDayLabel } from '../utils/format';
import { getUvLevel, roundUvIndex, UV_LEVELS, UvProtectionKey } from '../utils/uv';

interface UvIndexViewProps {
  forecast: ForecastData;
}

function ProtectionIcon({ id }: { id: UvProtectionKey['id'] }) {
  switch (id) {
    case 'spf':
      return <SunMedium size={18} />;
    case 'hat':
      return <Umbrella size={18} />;
    case 'glasses':
      return <Glasses size={18} />;
    case 'clothes':
      return <Shirt size={18} />;
    case 'shade':
      return <Home size={18} />;
  }
}

export const UvIndexView: React.FC<UvIndexViewProps> = ({ forecast }) => {
  const todayIso = forecast.current.time.slice(0, 10);

  // Include yesterday + upcoming days; never fall back to start of history when today is absent (H17)
  const availableDays = useMemo(() => {
    if (forecast.daily.length === 0) return [];
    const todayIdx = forecast.daily.findIndex((d) => d.date === todayIso);
    if (todayIdx >= 0) {
      const start = Math.max(0, todayIdx - 1);
      return forecast.daily.slice(start, start + 8);
    }
    const nextIdx = forecast.daily.findIndex((d) => d.date >= todayIso);
    if (nextIdx >= 0) {
      const start = Math.max(0, nextIdx - 1);
      return forecast.daily.slice(start, start + 8);
    }
    return forecast.daily.slice(Math.max(0, forecast.daily.length - 8));
  }, [forecast.daily, todayIso]);

  const [selectedDate, setSelectedDate] = useState<string>(todayIso);

  useEffect(() => {
    if (availableDays.length === 0) return;
    if (!availableDays.some((d) => d.date === selectedDate)) {
      const preferred = availableDays.find((d) => d.date === todayIso) ?? availableDays[0];
      if (preferred) setSelectedDate(preferred.date);
    }
  }, [availableDays, selectedDate, todayIso]);

  const activeDay =
    availableDays.find((d) => d.date === selectedDate) ??
    availableDays.find((d) => d.date === todayIso) ??
    availableDays[0];

  const hourlyBars = useMemo(() => {
    if (!activeDay) return [];
    const dayHours = forecast.hourly.filter((h) => h.time.slice(0, 10) === activeDay.date);
    // Prefer 08:00..20:00 window (covers summer peaks and winter daylight in Russia cleanly)
    return dayHours.filter((h) => {
      const hour = Number(h.time.slice(11, 13));
      return hour >= 8 && hour <= 20;
    });
  }, [activeDay, forecast.hourly]);

  const knownHourlyBars = useMemo(
    () => hourlyBars.filter((h) => h.uvIndex != null && Number.isFinite(h.uvIndex)),
    [hourlyBars]
  );
  const hasHourlyUv = knownHourlyBars.length > 0;

  const peakHour = useMemo(() => {
    if (knownHourlyBars.length === 0) return null;
    let best = knownHourlyBars[0];
    for (const h of knownHourlyBars) {
      if ((h.uvIndex ?? -1) > (best.uvIndex ?? -1)) best = h;
    }
    return (best.uvIndex ?? 0) > 0 ? best : null;
  }, [knownHourlyBars]);

  const hasDailyUv = activeDay?.uvIndexMax != null && Number.isFinite(activeDay.uvIndexMax);
  const peakUv = hasDailyUv ? Math.max(0, activeDay.uvIndexMax!) : null;
  const level = peakUv != null ? getUvLevel(peakUv) : null;

  // First hour where UV actually reaches the day's peak risk tier (never marks a 0-UV hour: M13)
  const calloutHour = useMemo(() => {
    if (peakUv == null || !level || !hasHourlyUv || peakUv < 1) return null;
    const match = knownHourlyBars.find((h) => {
      const val = h.uvIndex!;
      if (level.key === 'low') return val >= 1;
      return getUvLevel(val).key === level.key;
    });
    return match ?? (peakHour && (peakHour.uvIndex ?? 0) >= 1 ? peakHour : null);
  }, [peakUv, level, hasHourlyUv, knownHourlyBars, peakHour]);

  if (!activeDay) {
    return (
      <div className="view-stack">
        <div className="card state-card">
          <h2>Нет данных об УФ-индексе</h2>
          <p className="muted">Суточный прогноз УФ-индекса для этого города временно недоступен.</p>
        </div>
      </div>
    );
  }

  const isLowSeason = peakUv != null && peakUv <= 1;
  const maxBarScale =
    peakUv == null ? 8 : isLowSeason ? Math.max(1, peakUv) : Math.max(8, Math.ceil(peakUv) + 1);

  return (
    <div className="view-stack">
      {/* Day selector pills */}
      <div className="uv-day-pills" role="tablist" aria-label="Выбор дня для УФ-индекса">
        {availableDays.map((d) => {
          const dHasUv = d.uvIndexMax != null && Number.isFinite(d.uvIndexMax);
          const dLevel = dHasUv ? getUvLevel(d.uvIndexMax!) : null;
          const isActive = d.date === activeDay.date;
          return (
            <button
              key={d.date}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`uv-day-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => setSelectedDate(d.date)}
            >
              <span
                className="dot"
                style={{ background: dLevel ? dLevel.color : 'var(--text-muted)' }}
              />
              <span>{formatRelativeDayLabel(d.date, todayIso)}</span>
              <span className="uv-pill-val">
                {dHasUv ? roundUvIndex(d.uvIndexMax!) : '—'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hero gradient card with procedural SVG character (or explicit missing-data state: H14) */}
      {level && peakUv != null ? (
        <section
          className="card uv-hero-card"
          style={{
            background: `linear-gradient(135deg, ${level.gradientStart} 0%, ${level.gradientEnd} 100%)`,
            borderColor: `${level.color}44`,
          }}
        >
          <div className="uv-hero-content">
            <div className="uv-hero-kicker">
              Максимальный УФ-индекс · {formatRelativeDayLabel(activeDay.date, todayIso)}
            </div>
            <div className="uv-hero-title-row">
              <span className="uv-hero-number" style={{ color: level.color }}>
                {roundUvIndex(peakUv)}
              </span>
              <div>
                <div className="uv-hero-level">{level.label}</div>
                {peakHour && (
                  <div className="uv-hero-peak-time">
                    Пик около {formatHourFromIso(peakHour.time)}
                  </div>
                )}
              </div>
            </div>
            <p className="uv-hero-advice">{level.advice}</p>

            <div className="uv-protections">
              {level.protections.map((p) => (
                <div key={p.id} className="uv-protection-chip">
                  <ProtectionIcon id={p.id} />
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="uv-hero-character">
            <UvCharacter level={level.key} size={142} />
          </div>
        </section>
      ) : (
        <section className="card section-card">
          <div className="section-header">
            <div>
              <h2>УФ-индекс · {formatRelativeDayLabel(activeDay.date, todayIso)}</h2>
              <p className="section-sub">Данные об УФ-индексе для выбранного дня отсутствуют.</p>
            </div>
          </div>
        </section>
      )}

      {/* Hourly bar chart with jump callout */}
      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Почасовой УФ-индекс</h2>
            <p className="section-sub">
              {!hasHourlyUv
                ? 'Почасовые данные УФ-индекса недоступны'
                : calloutHour && level && peakUv != null && peakUv >= 1
                  ? `Уровень «${level.label}» начинается около ${formatHourFromIso(calloutHour.time)}`
                  : 'Ультрафиолет минимальный в течение всего дня'}
            </p>
          </div>
        </div>

        <div
          className={[
            'uv-bars-grid',
            isLowSeason ? 'is-low-season' : '',
            calloutHour ? 'has-callout' : 'no-callout',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {hourlyBars.map((h) => {
            const hasVal = h.uvIndex != null && Number.isFinite(h.uvIndex);
            const val = hasVal ? Math.max(0, h.uvIndex!) : null;
            const barLevel = val != null ? getUvLevel(val) : null;
            const isZero = val != null && val <= 0.1;
            const pct =
              val == null || isZero ? 0 : Math.max(36, Math.min(100, (val / maxBarScale) * 100));
            const isCallout = calloutHour?.time === h.time;
            return (
              <div key={h.time} className={`uv-bar-col ${isCallout ? 'is-callout' : ''}`}>
                {isCallout && barLevel && (
                  <div
                    className="uv-callout-badge"
                    style={{ borderColor: barLevel.color, color: barLevel.color }}
                  >
                    {formatHourFromIso(h.time)}
                  </div>
                )}
                <div className="uv-bar-track">
                  <div
                    className={`uv-bar-fill ${val == null ? 'is-zero is-missing' : isZero ? 'is-zero' : ''}`}
                    style={{
                      height: val == null || isZero ? '24px' : `${pct}%`,
                      background:
                        val == null || isZero || !barLevel
                          ? 'var(--surface-hover)'
                          : `linear-gradient(180deg, ${barLevel.barColor} 0%, ${barLevel.gradientStart} 100%)`,
                    }}
                  >
                    <span className="uv-bar-num">
                      {val == null
                        ? '—'
                        : val < 1 && val > 0
                          ? val.toFixed(1)
                          : String(roundUvIndex(val))}
                    </span>
                  </div>
                </div>
                <span className="uv-bar-hour">{h.time.slice(11, 13)}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reference scale */}
      <section className="card section-card">
        <div className="section-header">
          <h2>Какой бывает УФ-индекс</h2>
        </div>
        <div className="uv-scale-grid">
          {UV_LEVELS.map((lvl) => (
            <div
              key={lvl.key}
              className={`uv-scale-card ${level && lvl.key === level.key ? 'is-current' : ''}`}
              style={{ borderColor: level && lvl.key === level.key ? lvl.color : undefined }}
            >
              <div className="uv-scale-top">
                <span className="uv-scale-range" style={{ background: `${lvl.color}26`, color: lvl.color }}>
                  {lvl.range}
                </span>
                <UvCharacter level={lvl.key} size={46} />
              </div>
              <div className="uv-scale-title">{lvl.label}</div>
              <div className="uv-scale-desc">{lvl.advice}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
