import React from 'react';
import { describeWmo } from '../utils/wmo';

interface WeatherIconProps {
  code: number | null | undefined;
  isDay?: boolean;
  size?: number;
  className?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({
  code,
  isDay = true,
  size = 36,
  className,
}) => {
  const uid = React.useId().replace(/:/g, '');

  if (code == null || !Number.isFinite(code)) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 42 42"
        fill="none"
        className={className ? `weather-icon ${className}` : 'weather-icon'}
        aria-hidden="true"
      >
        <line
          x1="12"
          y1="21"
          x2="30"
          y2="21"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const { icon, label } = describeWmo(code);
  const cloudId = `neva-cloud-${uid}`;
  const sunId = `neva-sun-${uid}`;

  const sunCircle = <circle cx="21" cy="20" r="13" fill={`url(#${sunId})`} />;
  const cloudPath = (
    <path
      d="M10 31a8 8 0 0 1 0-16 11 11 0 0 1 21-1 8.5 8.5 0 0 1 0 17Z"
      fill={`url(#${cloudId})`}
    />
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 42 42"
      fill="none"
      role="img"
      aria-label={label}
      className={className ? `weather-icon ${className}` : 'weather-icon'}
    >
      <defs>
        <linearGradient id={cloudId} x1="0.2" y1="0" x2="0.7" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#9ab4e2" />
        </linearGradient>
        <radialGradient id={sunId} cx="0.3" cy="0.2" r="0.82">
          <stop stopColor="#ffedaa" />
          <stop offset="0.76" stopColor="#ffb452" />
          <stop offset="1" stopColor="#ff9352" />
        </radialGradient>
      </defs>

      {icon === 'clear' && isDay && sunCircle}

      {icon === 'clear' && !isDay && (
        <g>
          <path d="M28 6a14 14 0 1 0 6 22Q14 26 28 6" fill={`url(#${cloudId})`} />
          <path d="M11 5v8M7 9h8" stroke="#ffcc80" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {icon === 'partly-cloudy' && (
        <g>
          {isDay ? (
            <g transform="translate(21 0) scale(0.56)">{sunCircle}</g>
          ) : (
            <g transform="translate(17 -1) scale(0.58)">
              <path d="M28 6a14 14 0 1 0 6 22Q14 26 28 6" fill={`url(#${cloudId})`} />
              <path d="M11 5v8M7 9h8" stroke="#ffcc80" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
          {cloudPath}
        </g>
      )}

      {icon === 'overcast' && cloudPath}

      {icon === 'fog' && (
        <g>
          {cloudPath}
          <path
            d="M4 28h26M10 33h28M5 38h21"
            stroke="#90a5c4"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'drizzle' && (
        <g>
          {cloudPath}
          <path
            d="M15 34l-1 2m12-2-1 2"
            stroke="#77baff"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'rain' && (
        <g>
          {cloudPath}
          <path
            d="M12 34l-2 4m11-4-2 4m11-4-2 4"
            stroke="#77baff"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'heavy-rain' && (
        <g>
          {cloudPath}
          <path
            d="M12 31l-4 9m15-9-4 9m15-9-4 9"
            stroke="#528aff"
            strokeWidth="3.3"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'sleet' && (
        <g>
          {cloudPath}
          <circle cx="12" cy="35" r="3" fill="#aed4ff" />
          <path
            d="M25 33l-3 6m12-6-3 6"
            stroke="#77baff"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'snow' && (
        <g>
          {cloudPath}
          <g fill="#f2f7ff" stroke="#89ace0" strokeWidth="0.9">
            <circle r="2.3" cx="11" cy="35" />
            <circle r="2.3" cx="20" cy="38" />
            <circle r="2.3" cx="29" cy="35" />
          </g>
        </g>
      )}

      {icon === 'heavy-snow' && (
        <g>
          {cloudPath}
          <path
            d="M6 32h19m-13 5h21M3 38h3"
            stroke="#86b9ec"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}

      {icon === 'hail' && (
        <g>
          {cloudPath}
          <g fill="#e1faff" stroke="#82b6e4" strokeWidth="1.2">
            <circle cx="11" cy="35" r="3" />
            <circle cx="21" cy="38" r="3" />
            <circle cx="31" cy="35" r="3" />
          </g>
        </g>
      )}

      {icon === 'thunder' && (
        <g>
          {cloudPath}
          <path d="M19 24h9l-6 7h5L14 42l4-9h-5Z" fill="#ffcd60" />
        </g>
      )}
    </svg>
  );
};
