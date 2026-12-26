import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Glasses, Home, Shirt, SunMedium, Umbrella, X } from 'lucide-react';
import { UvCharacter } from '../components/UvCharacter';
import { fmt, t } from '../i18n';
import { ForecastData, HourlyPoint } from '../types/weather';
import { formatDayMonthShort, formatHourFromIso, formatRelativeDayLabel } from '../utils/format';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';
import {
  getUvLevel,
  getUvLevels,
  roundUvIndex,
  UvLevelKey,
  UvProtectionKey,
} from '../utils/uv';

interface UvIndexViewProps {
  forecast: ForecastData;
}

interface DisplayedUvBar {
  point: HourlyPoint;
  hour: number;
  rounded: number | null;
  detachedBefore?: boolean;
  detachedAfter?: boolean;
}

function ProtectionIcon({ id }: { id: UvProtectionKey['id'] }) {
  switch (id) {
    case 'spf':
      return <SunMedium size={16} aria-hidden="true" />;
    case 'hat':
      return <Umbrella size={16} aria-hidden="true" />;
    case 'glasses':
      return <Glasses size={16} aria-hidden="true" />;
    case 'clothes':
      return <Shirt size={16} aria-hidden="true" />;
    case 'shade':
      return <Home size={16} aria-hidden="true" />;
  }
}

export const UvIndexView: React.FC<UvIndexViewProps> = ({ forecast }) => {
  const todayIso = forecast.current.time.slice(0, 10);
  const parsedCurrentHour = Number(forecast.current.time.slice(11, 13));
  const currentCityHour = Number.isFinite(parsedCurrentHour) ? parsedCurrentHour : null;

  // Include yesterday + upcoming days (up to 8 days total); never fall back to start of history when today is absent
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
  const [modalLevelKey, setModalLevelKey] = useState<UvLevelKey | null>(null);
  const prevTodayIsoRef = useRef<string>(todayIso);
  const uvModalDialogRef = useRef<HTMLElement>(null);
  const uvModalTriggerRef = useRef<HTMLElement | null>(null);

  // Sync selected date on midnight rollover, timezone change, or when selected date leaves range
  useEffect(() => {
    if (availableDays.length === 0) return;
    const todayChanged = prevTodayIsoRef.current !== todayIso;
    prevTodayIsoRef.current = todayIso;

    if (todayChanged || !availableDays.some((d) => d.date === selectedDate)) {
      const preferred = availableDays.find((d) => d.date === todayIso) ?? availableDays[0];
      if (preferred) setSelectedDate(preferred.date);
    }
  }, [availableDays, selectedDate, todayIso]);

  useModalFocusTrap(modalLevelKey !== null, uvModalDialogRef, {
    returnFocusRef: uvModalTriggerRef,
    onEscape: () => setModalLevelKey(null),
  });

  const activeDay =
    availableDays.find((d) => d.date === selectedDate) ??
    availableDays.find((d) => d.date === todayIso) ??
    availableDays[0];

  const isToday = activeDay?.date === todayIso;

  const dayHours = useMemo(() => {
    if (!activeDay) return [];
    return forecast.hourly
      .filter((h) => h.time.slice(0, 10) === activeDay.date)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [activeDay, forecast.hourly]);

  // Build compact hourly bar window (13–15 bars max, zero horizontal scroll)
  // Always covers 08..20, extends for non-zero UV hours or adjacent current hour,
  // and pins deep-night current hour (00..05 or 23) cleanly without bloating the chart.
  const displayedBars = useMemo<DisplayedUvBar[]>(() => {
    if (dayHours.length === 0) return [];
    const byHour = new Map<number, HourlyPoint>();
    for (const h of dayHours) {
      const hr = Number(h.time.slice(11, 13));
      if (Number.isFinite(hr)) byHour.set(hr, h);
    }

    let startHour = 8;
    let endHour = 20;

    // Expand slightly if non-zero rounded UV occurs just outside 08..20 (e.g. bright summer morning/evening)
    for (const [hr, pt] of byHour.entries()) {
      if (pt.uvIndex != null && Number.isFinite(pt.uvIndex) && roundUvIndex(pt.uvIndex) >= 1) {
        if (hr < startHour && hr >= 6) startHour = hr;
        if (hr > endHour && hr <= 22) endHour = hr;
      }
    }

    let prependHour: number | null = null;
    let appendHour: number | null = null;

    if (isToday && currentCityHour != null && byHour.has(currentCityHour)) {
      if (currentCityHour >= 6 && currentCityHour < startHour) {
        startHour = currentCityHour;
      } else if (currentCityHour > endHour && currentCityHour <= 22) {
        endHour = currentCityHour;
      } else if (currentCityHour < 6) {
        prependHour = currentCityHour;
      } else if (currentCityHour > 22) {
        appendHour = currentCityHour;
      }
    }

    const toBar = (
      hr: number,
      extra?: { detachedBefore?: boolean; detachedAfter?: boolean }
    ): DisplayedUvBar | null => {
      const pt = byHour.get(hr);
      if (!pt) return null;
      const hasVal = pt.uvIndex != null && Number.isFinite(pt.uvIndex);
      return {
        point: pt,
        hour: hr,
        rounded: hasVal ? roundUvIndex(pt.uvIndex!) : null,
        ...extra,
      };
    };

    const result: DisplayedUvBar[] = [];
    if (prependHour != null) {
      const bar = toBar(prependHour, { detachedAfter: true });
      if (bar) result.push(bar);
    }
    for (let hr = startHour; hr <= endHour; hr++) {
      const bar = toBar(hr);
      if (bar) result.push(bar);
    }
    if (appendHour != null) {
      const bar = toBar(appendHour, { detachedBefore: true });
      if (bar) result.push(bar);
    }
    return result;
  }, [dayHours, isToday, currentCityHour]);

  const knownDayHours = useMemo(
    () => dayHours.filter((h) => h.uvIndex != null && Number.isFinite(h.uvIndex)),
    [dayHours]
  );
  const hasHourlyUv = knownDayHours.length > 0;

  // Peak hour across the day's hours (only when rounded UV >= 1; preserves 0 days cleanly)
  const peakHour = useMemo(() => {
    if (knownDayHours.length === 0) return null;
    let best = knownDayHours[0];
    for (const h of knownDayHours) {
      if ((h.uvIndex ?? -1) > (best.uvIndex ?? -1)) best = h;
    }
    return best.uvIndex != null && roundUvIndex(best.uvIndex) >= 1 ? best : null;
  }, [knownDayHours]);

  const hasDailyUv = activeDay?.uvIndexMax != null && Number.isFinite(activeDay.uvIndexMax);
  const peakUvRounded = hasDailyUv ? roundUvIndex(activeDay.uvIndexMax!) : null;

  const currentUvRounded =
    forecast.current.uvIndex != null && Number.isFinite(forecast.current.uvIndex)
      ? roundUvIndex(forecast.current.uvIndex)
      : null;

  // On "Сегодня", show the live current UV index in the hero card; on other days, show the daily max
  const showingCurrentHero = isToday && currentUvRounded != null;
  const heroUvRounded = showingCurrentHero ? currentUvRounded : peakUvRounded;
  const heroLevel = heroUvRounded != null ? getUvLevel(heroUvRounded) : null;
  const peakLevel = peakUvRounded != null ? getUvLevel(peakUvRounded) : null;

  // First hour where rounded UV reaches the day's risk tier (for moderate+ guidance)
  const tierStartHour = useMemo(() => {
    if (peakUvRounded == null || !peakLevel || !hasHourlyUv || peakUvRounded < 3) return null;
    const match = knownDayHours.find((h) => getUvLevel(h.uvIndex!).key === peakLevel.key);
    return match ?? null;
  }, [peakUvRounded, peakLevel, hasHourlyUv, knownDayHours]);

  if (!activeDay) {
    return (
      <div className="view-stack">
        <div className="card state-card">
          <h2>{t.uv.noDataTitle}</h2>
          <p className="muted">{t.uv.noDataDesc}</p>
        </div>
      </div>
    );
  }

  // Distinct linear bar scale: 0 -> 6px, 1 -> 17px, 2 -> 28px, 3 -> 39px ... up to ~116px
  const maxDisplayedRounded = displayedBars.reduce(
    (acc, b) => (b.rounded != null && b.rounded > acc ? b.rounded : acc),
    0
  );
  const pxPerUnit =
    maxDisplayedRounded <= 10 ? 11 : Math.max(7, Math.floor(110 / maxDisplayedRounded));
  const maxBarPx = maxDisplayedRounded === 0 ? 12 : 6 + maxDisplayedRounded * pxPerUnit;

  const uvLevels = getUvLevels();
  const modalLevel = modalLevelKey
    ? (uvLevels.find((l) => l.key === modalLevelKey) ?? null)
    : null;

  const hasCurrentBar =
    isToday && currentCityHour != null && displayedBars.some((b) => b.hour === currentCityHour);

  return (
    <div className="view-stack">
      <div className="page-head-row">
        <h1>{t.uv.title}</h1>
      </div>

      {/* Day selector grid (zero horizontal scroll on desktop & mobile) */}
      <div
        className="uv-day-pills"
        role="tablist"
        aria-label={t.uv.daySelectorAria}
        style={{ '--uv-day-count': availableDays.length } as React.CSSProperties}
      >
        {availableDays.map((d) => {
          const isDayToday = d.date === todayIso;
          const dHasUv = d.uvIndexMax != null && Number.isFinite(d.uvIndexMax);
          const dRounded =
            isDayToday && currentUvRounded != null
              ? currentUvRounded
              : dHasUv
                ? roundUvIndex(d.uvIndexMax!)
                : null;
          const dLevel = dRounded != null ? getUvLevel(dRounded) : null;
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
              <span className="uv-pill-label">{formatRelativeDayLabel(d.date, todayIso)}</span>
              <span
                className="uv-pill-val tabular"
                style={dLevel ? { background: dLevel.tone, color: '#262142' } : undefined}
              >
                {dRounded != null ? dRounded : '—'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hero card in Neva style with wavy bottom cutout + existing UvCharacter */}
      {heroLevel && heroUvRounded != null ? (
        <section
          className="uv-hero-card"
          style={{ '--uv-tone': heroLevel.tone } as React.CSSProperties}
        >
          <div className="uv-hero-content">
            <div className="uv-hero-kicker">
              {showingCurrentHero
                ? fmt(t.uv.kickerCurrent, { time: formatHourFromIso(forecast.current.time) })
                : fmt(t.uv.kickerDailyMax, {
                    day: isToday ? t.common.today : formatDayMonthShort(activeDay.date),
                  })}
            </div>
            <div className="uv-hero-title-row">
              <strong className="uv-hero-number tabular">{heroUvRounded}</strong>
              <div className="uv-hero-title-meta">
                <i className="uv-hero-level">{heroLevel.label}</i>
                {showingCurrentHero ? (
                  peakUvRounded != null && peakHour ? (
                    <div className="uv-hero-peak-time">
                      {fmt(t.uv.dailyMaxWithPeak, {
                        uv: peakUvRounded,
                        time: formatHourFromIso(peakHour.time),
                      })}
                    </div>
                  ) : peakUvRounded != null && peakUvRounded > heroUvRounded ? (
                    <div className="uv-hero-peak-time">
                      {fmt(t.uv.dailyMaxOnly, { uv: peakUvRounded })}
                    </div>
                  ) : null
                ) : (
                  peakHour && (
                    <div className="uv-hero-peak-time">
                      {fmt(t.uv.peakAround, { time: formatHourFromIso(peakHour.time) })}
                    </div>
                  )
                )}
              </div>
            </div>
            <p className="uv-hero-advice">{heroLevel.advice}</p>

            <div className="uv-protections">
              {heroLevel.protections.map((p) => (
                <div key={p.id} className="uv-protection-chip">
                  <ProtectionIcon id={p.id} />
                  <span>{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="uv-hero-character">
            <UvCharacter level={heroLevel.key} size={146} />
          </div>

          <svg
            className="hero-wave uv-hero-wave"
            viewBox="0 0 1000 50"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 18Q155 59 342 27T665 25T1000 0V50H0Z" />
          </svg>
        </section>
      ) : (
        <section className="card section-card">
          <div className="section-header">
            <div>
              <h2>{fmt(t.uv.dayNoDataTitle, { day: formatRelativeDayLabel(activeDay.date, todayIso) })}</h2>
              <p className="section-sub">{t.uv.dayNoDataDesc}</p>
            </div>
          </div>
        </section>
      )}

      {/* Hourly bar chart (zero horizontal scroll, integer labels above bars, distinct heights) */}
      <section className="card section-card uv-bars-card">
        <div className="section-header uv-bars-header">
          <div>
            <h2>{t.uv.hourlyTitle}</h2>
            <p className="section-sub">
              {!hasHourlyUv
                ? t.uv.hourlyUnavailable
                : peakHour && peakUvRounded != null && peakUvRounded >= 1
                  ? tierStartHour && tierStartHour.time !== peakHour.time && peakLevel
                    ? fmt(t.uv.hourlyPeakWithTier, {
                        peakTime: formatHourFromIso(peakHour.time),
                        level: peakLevel.label,
                        tierTime: formatHourFromIso(tierStartHour.time),
                      })
                    : fmt(t.uv.peakAround, { time: formatHourFromIso(peakHour.time) })
                  : t.uv.hourlyLowAllDay}
            </p>
          </div>
          {(hasCurrentBar || peakHour) && (
            <div className="uv-bars-legend" aria-hidden="true">
              {hasCurrentBar && (
                <span className="uv-legend-item">
                  <span className="uv-legend-swatch is-now" />
                  {t.uv.legendNow}
                </span>
              )}
              {peakHour && (
                <span className="uv-legend-item">
                  <span className="uv-legend-swatch is-peak" />
                  {t.uv.legendPeak}
                </span>
              )}
            </div>
          )}
        </div>

        {displayedBars.length > 0 ? (
          <div
            className="uv-bars-grid"
            style={
              {
                '--uv-bar-count': displayedBars.length,
                '--uv-track-h': `${Math.max(44, maxBarPx + 24)}px`,
              } as React.CSSProperties
            }
          >
            {displayedBars.map(({ point, hour, rounded, detachedBefore, detachedAfter }) => {
              const isNow = isToday && currentCityHour != null && hour === currentCityHour;
              const isPast = isToday && currentCityHour != null && hour < currentCityHour;
              const isPeak = peakHour != null && point.time === peakHour.time && rounded != null && rounded >= 1;
              const isZero = rounded === 0;
              const isMissing = rounded == null;
              const barLevel = rounded != null ? getUvLevel(rounded) : null;
              const barHeightPx =
                isMissing || isZero ? 6 : 6 + rounded * pxPerUnit;
              const hh = String(hour).padStart(2, '0');

              const statusParts: string[] = [`${hh}:00`];
              if (isNow) statusParts.push(t.uv.barStatusNow);
              if (isPeak) statusParts.push(t.uv.barStatusPeak);
              statusParts.push(
                rounded != null ? fmt(t.uv.barStatusUv, { uv: rounded }) : t.uv.barStatusNoData
              );

              return (
                <div
                  key={point.time}
                  className={[
                    'uv-bar-col',
                    isNow ? 'is-now' : '',
                    isPast ? 'is-past' : '',
                    isPeak ? 'is-peak' : '',
                    detachedBefore ? 'is-detached-before' : '',
                    detachedAfter ? 'is-detached-after' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={isNow ? 'time' : undefined}
                  title={statusParts.join(' · ')}
                >
                  <div className="uv-bar-stage">
                    <span className={`uv-bar-num tabular ${isPeak ? 'is-peak' : ''}`}>
                      {isMissing ? '—' : rounded}
                    </span>
                    <span
                      className={`uv-bar-fill ${isZero ? 'is-zero' : ''} ${isMissing ? 'is-missing' : ''}`}
                      style={{
                        height: `${barHeightPx}px`,
                        background:
                          isMissing || isZero || !barLevel ? undefined : barLevel.tone,
                      }}
                    />
                  </div>
                  <span className="uv-bar-hour tabular">
                    <span className="uv-hour-hh">{hh}</span>
                    <span className="uv-hour-mm">:00</span>
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="muted">{t.uv.hourlyNoData}</p>
        )}
      </section>

      {/* Interactive Reference Scale (tap any level to inspect character & guidance) */}
      <section className="section-block">
        <div className="section-header">
          <h2>{t.uv.scaleTitle}</h2>
        </div>
        <div className="uv-scale-grid">
          {uvLevels.map((lvl) => {
            const isCurrent = heroLevel?.key === lvl.key;
            return (
              <button
                key={lvl.key}
                type="button"
                className={`card uv-scale-card ${isCurrent ? 'is-current' : ''}`}
                style={{ '--uv-tone': lvl.tone } as React.CSSProperties}
                onClick={(e) => {
                  uvModalTriggerRef.current = e.currentTarget;
                  setModalLevelKey(lvl.key);
                }}
              >
                <div className="uv-scale-top">
                  <span className="uv-scale-range tabular">{lvl.range}</span>
                  <UvCharacter level={lvl.key} size={56} />
                </div>
                <strong className="uv-scale-title">{lvl.label}</strong>
                <span className="uv-scale-desc">{lvl.advice}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Character & Level Detail Modal */}
      {modalLevel && (
        <div
          className="modal-shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalLevelKey(null);
          }}
        >
          <section
            ref={uvModalDialogRef}
            tabIndex={-1}
            className="modal-sheet uv-level-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uv-modal-title"
          >
            <div className="modal-header">
              <h2 id="uv-modal-title">{t.uv.scaleTitle}</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setModalLevelKey(null)}
                aria-label={t.common.close}
                title={t.common.close}
              >
                <X size={19} />
              </button>
            </div>

            <div
              className="uv-modal-hero"
              style={{ '--uv-tone': modalLevel.tone } as React.CSSProperties}
            >
              <div className="uv-modal-character">
                <UvCharacter level={modalLevel.key} size={156} />
              </div>
              <h3 className="uv-modal-level-title">
                {modalLevel.range} · {modalLevel.label}
              </h3>
              <p className="uv-modal-advice">{modalLevel.advice}</p>
              <div className="uv-protections uv-modal-protections">
                {modalLevel.protections.map((p) => (
                  <div key={p.id} className="uv-protection-chip">
                    <ProtectionIcon id={p.id} />
                    <span>{p.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="uv-modal-pick" role="tablist" aria-label={t.uv.modalLevelsAria}>
              {uvLevels.map((lvl) => {
                const active = lvl.key === modalLevel.key;
                return (
                  <button
                    key={lvl.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`uv-modal-pick-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setModalLevelKey(lvl.key)}
                  >
                    <UvCharacter level={lvl.key} size={42} />
                    <span className="tabular">{lvl.range}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
