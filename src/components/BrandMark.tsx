import React, { useId } from 'react';
import { ResolvedTheme } from '../types/weather';

interface BrandMarkProps {
  theme: ResolvedTheme;
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ theme, size = 39, className }) => {
  const uid = useId().replace(/:/g, '');
  const waveId = `neva-wave-${uid}`;
  const diskId = `neva-disk-${uid}`;
  const isLight = theme === 'light';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={waveId} x1="0" x2="1" y1="0" y2="1">
          <stop stopColor={isLight ? '#7aa7ff' : '#e0ecff'} />
          <stop offset="1" stopColor={isLight ? '#3559b3' : '#8fafff'} />
        </linearGradient>
        <linearGradient id={diskId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffe2a5" />
          <stop offset="1" stopColor="#ff946d" />
        </linearGradient>
      </defs>
      <circle cx="28" cy="11" r="8" fill={`url(#${diskId})`} />
      <path
        d="M3 14Q11 47 19 18Q28 46 36 17"
        stroke={`url(#${waveId})`}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
    </svg>
  );
};
