import React from 'react';
import { t } from '../i18n';
import { formatDuration, formatHourFromIso, getPolarDaylightState } from '../utils/format';

interface DaylightArcProps {
  sunrise: string | null;
  sunset: string | null;
  durationSeconds: number | null;
  nowTimeIso?: string;
}

const SunHorizonIcon: React.FC<{ direction: 'up' | 'down' }> = ({ direction }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="daylight-sun-icon"
    aria-hidden="true"
  >
    {direction === 'up' ? (
      <path d="M2 18h20M6 18a6 6 0 0 1 12 0M3 10l2 2m16-2-2 2M12 8V2m-3 3 3-3 3 3M5 21h14" />
    ) : (
      <path d="M2 18h20M6 18a6 6 0 0 1 12 0M3 10l2 2m16-2-2 2M12 2v6m-3-3 3 3 3-3M5 21h14" />
    )}
  </svg>
);

export const DaylightArc: React.FC<DaylightArcProps> = ({
  sunrise,
  sunset,
  durationSeconds,
  nowTimeIso,
}) => {
  const w = 200;
  const h = 68;
  const cx = 100;
  const cy = 60;
  const rx = 86;
  const ry = 48;

  const polar = getPolarDaylightState(durationSeconds);

  let progress: number | null = null;
  if (polar === 'normal' && sunrise && sunset && nowTimeIso) {
    const start = Date.parse(sunrise);
    const end = Date.parse(sunset);
    const now = Date.parse(nowTimeIso);
    if (Number.isFinite(start) && Number.isFinite(end) && Number.isFinite(now) && end > start) {
      progress = Math.max(0, Math.min(1, (now - start) / (end - start)));
    }
  } else if (polar === 'polar-day' && nowTimeIso) {
    // Sun stays above the horizon all day: position gently along the upper arc by local time of day
    const hour = Number(nowTimeIso.slice(11, 13));
    const min = Number(nowTimeIso.slice(14, 16));
    if (Number.isFinite(hour) && Number.isFinite(min)) {
      progress = Math.max(0.08, Math.min(0.92, (hour * 60 + min) / 1440));
    }
  }

  let sunX = cx;
  let sunY = cy - ry;
  if (progress != null) {
    const angle = Math.PI - progress * Math.PI;
    sunX = cx + Math.cos(angle) * rx;
    sunY = cy - Math.sin(angle) * ry;
  }

  const arcPath = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`;
  const isToday = Boolean(nowTimeIso);

  return (
    <div className="daylight-arc">
      <div className="daylight-arc-label">{t.dayCard.daylightLabel}</div>
      <div className="daylight-arc-duration">{formatDuration(durationSeconds)}</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="daylight-arc-svg" aria-hidden="true">
        <line x1={0} y1={cy} x2={w} y2={cy} stroke="var(--edge)" strokeWidth="2" />
        <path
          d={arcPath}
          fill="none"
          stroke={polar === 'polar-night' ? 'var(--border-strong)' : 'var(--solar)'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={polar === 'polar-day' || (isToday && polar === 'normal') ? undefined : '4 6'}
          opacity={polar === 'polar-night' ? 0.55 : 1}
        />
        <circle cx={cx - rx} cy={cy} r="3" fill="var(--muted)" />
        <circle cx={cx + rx} cy={cy} r="3" fill="var(--muted)" />
        {polar !== 'polar-night' && progress != null && progress > 0 && progress < 1 && (
          <g>
            <circle cx={sunX} cy={sunY} r="10" fill="#ffd087" opacity="0.38" />
            <circle cx={sunX} cy={sunY} r="5.5" fill="#ffb547" />
          </g>
        )}
      </svg>

      {polar === 'polar-night' ? (
        <div className="daylight-arc-polar-note">{t.dates.sunNeverRises}</div>
      ) : polar === 'polar-day' ? (
        <div className="daylight-arc-polar-note">{t.dates.sunNeverSets}</div>
      ) : (
        <div className="daylight-arc-times">
          <span className="daylight-arc-endpoint" title={t.dayCard.sunrise}>
            <SunHorizonIcon direction="up" />
            <span>{formatHourFromIso(sunrise)}</span>
          </span>
          <span className="daylight-arc-endpoint" title={t.dayCard.sunset}>
            <SunHorizonIcon direction="down" />
            <span>{formatHourFromIso(sunset)}</span>
          </span>
        </div>
      )}
    </div>
  );
};
