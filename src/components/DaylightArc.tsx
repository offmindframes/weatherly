import React from 'react';
import { formatDuration, formatHourFromIso } from '../utils/format';

interface DaylightArcProps {
  sunrise: string | null;
  sunset: string | null;
  durationSeconds: number | null;
  nowTimeIso?: string;
}

export const DaylightArc: React.FC<DaylightArcProps> = ({
  sunrise,
  sunset,
  durationSeconds,
  nowTimeIso,
}) => {
  const w = 200;
  const h = 76;
  const cx = 100;
  const cy = 62;
  const rx = 74;
  const ry = 46;

  let progress: number | null = null;
  if (sunrise && sunset && nowTimeIso) {
    const start = Date.parse(sunrise);
    const end = Date.parse(sunset);
    const now = Date.parse(nowTimeIso);
    if (Number.isFinite(start) && Number.isFinite(end) && Number.isFinite(now) && end > start) {
      progress = Math.max(0, Math.min(1, (now - start) / (end - start)));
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
  const activePath =
    progress != null
      ? `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${sunX.toFixed(1)} ${sunY.toFixed(1)}`
      : null;

  return (
    <div className="daylight-arc">
      <div className="daylight-arc-label">Световой день</div>
      <div className="daylight-arc-duration">{formatDuration(durationSeconds)}</div>
      <svg viewBox={`0 0 ${w} ${h}`} className="daylight-arc-svg" aria-hidden="true">
        <line x1={16} y1={cy} x2={w - 16} y2={cy} stroke="var(--border-strong)" strokeWidth="1.5" />
        <path
          d={arcPath}
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeDasharray="4 4"
        />
        {activePath && (
          <path d={activePath} fill="none" stroke="#f5b82e" strokeWidth="3" strokeLinecap="round" />
        )}
        <circle cx={cx - rx} cy={cy} r="3.5" fill="var(--text-muted)" />
        <circle cx={cx + rx} cy={cy} r="3.5" fill="var(--text-muted)" />
        {progress != null && progress > 0 && progress < 1 && (
          <g>
            <circle cx={sunX} cy={sunY} r="9" fill="#f5b82e" opacity="0.25" />
            <circle cx={sunX} cy={sunY} r="5" fill="#ffd257" />
          </g>
        )}
      </svg>
      <div className="daylight-arc-times">
        <span>{formatHourFromIso(sunrise)}</span>
        <span>{formatHourFromIso(sunset)}</span>
      </div>
    </div>
  );
};
