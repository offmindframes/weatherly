import React from 'react';
import { formatDuration, formatHourFromIso } from '../utils/format';

interface DaylightArcProps {
  sunrise: string | null;
  sunset: string | null;
  durationSeconds: number | null;
  nowTimeIso?: string;
}

const SunHorizonIcon: React.FC<{ direction: 'up' | 'down' }> = ({ direction }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    className="daylight-sun-icon"
    aria-hidden="true"
  >
    {/* Sun rays above horizon */}
    <path
      d="M12 3.2V5.4M5.9 5.8L7.4 7.3M18.1 5.8L16.6 7.3M3.2 11.2H5.2M18.8 11.2H20.8"
      stroke="#f5b82e"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    {/* Half sun dome */}
    <path d="M7.5 13.4A4.5 4.5 0 0 1 16.5 13.4Z" fill="#f5b82e" />
    {/* Horizon line */}
    <line x1="3.5" y1="13.8" x2="20.5" y2="13.8" stroke="#f5b82e" strokeWidth="1.8" strokeLinecap="round" />
    {/* Rising / setting arrow below horizon */}
    {direction === 'up' ? (
      <path
        d="M12 21V16.6M9.6 18.8L12 16.4L14.4 18.8"
        stroke="var(--accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ) : (
      <path
        d="M12 16.4V20.8M9.6 18.6L12 21L14.4 18.6"
        stroke="var(--accent)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
  const cy = 58;
  const rx = 74;
  const ry = 44;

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
        <span className="daylight-arc-endpoint" title="Восход">
          <SunHorizonIcon direction="up" />
          <span>{formatHourFromIso(sunrise)}</span>
        </span>
        <span className="daylight-arc-endpoint" title="Закат">
          <SunHorizonIcon direction="down" />
          <span>{formatHourFromIso(sunset)}</span>
        </span>
      </div>
    </div>
  );
};
