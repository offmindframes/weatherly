import React from 'react';

interface MoonPhaseIconProps {
  phase: number; // 0..1 (0 = new moon, 0.5 = full moon)
  size?: number;
  className?: string;
}

/**
 * Compact geometric lunar phase icon showing the exact light/shadow terminator.
 */
export const MoonPhaseIcon: React.FC<MoonPhaseIconProps> = ({
  phase,
  size = 18,
  className,
}) => {
  const p = ((phase % 1) + 1) % 1;
  const cx = 12;
  const cy = 12;
  const r = 8.8;
  const topY = cy - r;
  const botY = cy + r;
  const isNew = p < 0.02 || p > 0.98;
  const isFull = Math.abs(p - 0.5) < 0.02;

  let litPath: string | null = null;
  if (!isNew && !isFull) {
    const rx = Math.max(0.05, Math.abs(Math.cos(p * Math.PI * 2)) * r);
    const rxStr = rx.toFixed(2);
    if (p < 0.5) {
      // Waxing: right limb lit
      const termSweep = p < 0.25 ? 0 : 1;
      litPath = `M ${cx} ${topY} A ${r} ${r} 0 0 1 ${cx} ${botY} A ${rxStr} ${r} 0 0 ${termSweep} ${cx} ${topY} Z`;
    } else {
      // Waning: left limb lit
      const termSweep = p < 0.75 ? 0 : 1;
      litPath = `M ${cx} ${topY} A ${r} ${r} 0 0 0 ${cx} ${botY} A ${rxStr} ${r} 0 0 ${termSweep} ${cx} ${topY} Z`;
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className ? `moon-phase-icon ${className}` : 'moon-phase-icon'}
      aria-hidden="true"
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="var(--moon-shade, #3c345c)"
        stroke="var(--moon-ring, rgba(255, 244, 210, 0.4))"
        strokeWidth="1.2"
      />
      {isFull && <circle cx={cx} cy={cy} r={r} fill="var(--moon-light, #fff4d2)" />}
      {litPath && <path d={litPath} fill="var(--moon-light, #fff4d2)" />}
    </svg>
  );
};
