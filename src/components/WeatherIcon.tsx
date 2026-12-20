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
  size = 28,
  className,
}) => {
  const uid = React.useId().replace(/:/g, '');
  if (code == null || !Number.isFinite(code)) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <line
          x1="20"
          y1="32"
          x2="44"
          y2="32"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  const { icon } = describeWmo(code);

  const sunFill = `url(#sun-${uid})`;
  const cloudFill = `url(#cloud-${uid})`;
  const cloudDarkFill = `url(#cloudd-${uid})`;
  const moonFill = `url(#moon-${uid})`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sun-${uid}`} x1="12" y1="8" x2="52" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="100%" stopColor="#FF9A2E" />
        </linearGradient>
        <linearGradient id={`moon-${uid}`} x1="18" y1="10" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E4ECFF" />
          <stop offset="100%" stopColor="#9FB3E6" />
        </linearGradient>
        <linearGradient id={`cloud-${uid}`} x1="16" y1="20" x2="48" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4F8FF" />
          <stop offset="100%" stopColor="#B8C8E3" />
        </linearGradient>
        <linearGradient id={`cloudd-${uid}`} x1="14" y1="16" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E6" />
          <stop offset="100%" stopColor="#8494AD" />
        </linearGradient>
      </defs>

      {icon === 'clear' && isDay && (
        <g>
          <g stroke="#FFB946" strokeWidth="3.2" strokeLinecap="round">
            <line x1="32" y1="6" x2="32" y2="12" />
            <line x1="32" y1="52" x2="32" y2="58" />
            <line x1="6" y1="32" x2="12" y2="32" />
            <line x1="52" y1="32" x2="58" y2="32" />
            <line x1="13.6" y1="13.6" x2="17.8" y2="17.8" />
            <line x1="46.2" y1="46.2" x2="50.4" y2="50.4" />
            <line x1="50.4" y1="13.6" x2="46.2" y2="17.8" />
            <line x1="17.8" y1="46.2" x2="13.6" y2="50.4" />
          </g>
          <circle cx="32" cy="32" r="14" fill={sunFill} />
        </g>
      )}

      {icon === 'clear' && !isDay && (
        <g>
          <path
            d="M40.5 39.2A14.5 14.5 0 0 1 24.8 16a14.5 14.5 0 1 0 19.7 19.8c-1.2 1.3-2.5 2.4-4 3.4Z"
            fill={moonFill}
          />
          <circle cx="44" cy="18" r="2.2" fill="#DCE6FF" />
          <circle cx="50" cy="26" r="1.4" fill="#B9CAFF" />
        </g>
      )}

      {icon === 'partly-cloudy' && (
        <g>
          {isDay ? (
            <circle cx="39" cy="22" r="11" fill={sunFill} />
          ) : (
            <path
              d="M44 26a9 9 0 0 1-9-11.8A10 10 0 1 0 47.4 25.4c-1.1.4-2.2.6-3.4.6Z"
              fill={moonFill}
            />
          )}
          <path
            d="M17 45h26.5a9.5 9.5 0 0 0 1.4-18.9A13.5 13.5 0 0 0 19 23.4a10.5 10.5 0 0 0-2 21.6Z"
            fill={cloudFill}
          />
        </g>
      )}

      {icon === 'overcast' && (
        <g>
          <path
            d="M22 36h25a8.5 8.5 0 0 0 1.2-16.9A12 12 0 0 0 25 16.7a9.2 9.2 0 0 0-3 19.3Z"
            fill={cloudDarkFill}
          />
          <path
            d="M14 46h28a9.5 9.5 0 0 0 1.2-18.9A13 13 0 0 0 18.4 24a10.5 10.5 0 0 0-4.4 22Z"
            fill={cloudFill}
          />
        </g>
      )}

      {icon === 'fog' && (
        <g>
          <path
            d="M16 34h30a8 8 0 0 0 1-15.9A11 11 0 0 0 25 16.5a9 9 0 0 0-9 17.5Z"
            fill={cloudDarkFill}
          />
          <g stroke="#B8C7DE" strokeWidth="3.5" strokeLinecap="round">
            <line x1="12" y1="41" x2="48" y2="41" />
            <line x1="18" y1="48" x2="52" y2="48" />
          </g>
        </g>
      )}

      {(icon === 'drizzle' || icon === 'rain' || icon === 'heavy-rain') && (
        <g>
          <path
            d="M16 38h30a9 9 0 0 0 1.3-17.9A13 13 0 0 0 22 17.4a10.5 10.5 0 0 0-6 20.6Z"
            fill={icon === 'heavy-rain' ? cloudDarkFill : cloudFill}
          />
          <g stroke="#4C9AFF" strokeWidth={icon === 'drizzle' ? 2.6 : 3.2} strokeLinecap="round">
            <line x1="22" y1="44" x2="19.5" y2={icon === 'drizzle' ? 49 : 52} />
            <line x1="32" y1="44" x2="29.5" y2={icon === 'drizzle' ? 49 : 54} />
            <line x1="42" y1="44" x2="39.5" y2={icon === 'drizzle' ? 49 : 52} />
            {icon === 'heavy-rain' && (
              <>
                <line x1="27" y1="51" x2="25" y2="57" />
                <line x1="37" y1="51" x2="35" y2="57" />
              </>
            )}
          </g>
        </g>
      )}

      {icon === 'sleet' && (
        <g>
          <path
            d="M16 38h30a9 9 0 0 0 1.3-17.9A13 13 0 0 0 22 17.4a10.5 10.5 0 0 0-6 20.6Z"
            fill={cloudFill}
          />
          <line x1="22" y1="44" x2="19.5" y2="53" stroke="#4C9AFF" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="42" y1="44" x2="39.5" y2="53" stroke="#4C9AFF" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="31" cy="48" r="2.7" fill="#E6F0FF" />
          <circle cx="29" cy="55" r="2.1" fill="#CBE0FF" />
        </g>
      )}

      {(icon === 'snow' || icon === 'heavy-snow') && (
        <g>
          <path
            d="M16 38h30a9 9 0 0 0 1.3-17.9A13 13 0 0 0 22 17.4a10.5 10.5 0 0 0-6 20.6Z"
            fill={cloudFill}
          />
          <g fill="#E6F0FF">
            <circle cx="21" cy="46" r="2.7" />
            <circle cx="32" cy="48" r="2.9" />
            <circle cx="43" cy="46" r="2.7" />
            {icon === 'heavy-snow' && (
              <>
                <circle cx="26" cy="54" r="2.5" />
                <circle cx="37" cy="55" r="2.5" />
              </>
            )}
          </g>
        </g>
      )}

      {icon === 'thunder' && (
        <g>
          <path
            d="M16 38h30a9 9 0 0 0 1.3-17.9A13 13 0 0 0 22 17.4a10.5 10.5 0 0 0-6 20.6Z"
            fill={cloudDarkFill}
          />
          <path d="M35 37L25 49h7l-2.5 9L41 44h-7l1-7Z" fill="#FFD34E" />
          <line x1="20" y1="45" x2="18" y2="51" stroke="#4C9AFF" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
