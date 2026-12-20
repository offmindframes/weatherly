import React from 'react';
import { UvLevelKey } from '../utils/uv';

interface UvCharacterProps {
  level: UvLevelKey;
  size?: number;
}

/**
 * Procedural animated SVG characters reflecting the 5 UV risk levels:
 * low (calm green wave), moderate (cheerful yellow sun-drop), high (wary orange star),
 * very-high (spiky red sun), extreme (intense violet corona).
 */
export const UvCharacter: React.FC<UvCharacterProps> = ({ level, size = 128 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className="uv-character-svg"
      aria-hidden="true"
    >
      {level === 'low' && (
        <g className="uv-char-bob">
          <path
            d="M24 80c0-28 20-48 46-48s46 20 46 48c0 22-18 36-46 36s-46-14-46-36Z"
            fill="#47D16C"
          />
          <ellipse cx="52" cy="54" rx="16" ry="8" fill="#82EB9C" opacity="0.55" transform="rotate(-18 52 54)" />
          <circle cx="54" cy="74" r="5" fill="#13331D" />
          <circle cx="86" cy="74" r="5" fill="#13331D" />
          <circle cx="55.5" cy="72.5" r="1.6" fill="#FFFFFF" />
          <circle cx="87.5" cy="72.5" r="1.6" fill="#FFFFFF" />
          <path d="M58 88c5 7 19 7 24 0" stroke="#13331D" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="42" cy="84" r="5" fill="#2FA851" opacity="0.5" />
          <circle cx="98" cy="84" r="5" fill="#2FA851" opacity="0.5" />
        </g>
      )}

      {level === 'moderate' && (
        <g className="uv-char-bob">
          <circle cx="70" cy="70" r="44" fill="#FFD147" />
          <circle cx="70" cy="70" r="38" fill="#FFE073" opacity="0.45" />
          {/* sunglasses */}
          <rect x="42" y="61" width="24" height="16" rx="6" fill="#1F2430" />
          <rect x="74" y="61" width="24" height="16" rx="6" fill="#1F2430" />
          <line x1="66" y1="67" x2="74" y2="67" stroke="#1F2430" strokeWidth="4" />
          <line x1="47" y1="65" x2="52" y2="65" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          <line x1="79" y1="65" x2="84" y2="65" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
          <path d="M57 90c5 6 21 6 26 0" stroke="#5B3B05" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="42" cy="84" r="5" fill="#FF9F1C" opacity="0.55" />
          <circle cx="98" cy="84" r="5" fill="#FF9F1C" opacity="0.55" />
        </g>
      )}

      {level === 'high' && (
        <g className="uv-char-bob">
          <g fill="#FF8C2B">
            {Array.from({ length: 10 }).map((_, i) => {
              const angle = (i * 36 * Math.PI) / 180;
              const x = 70 + Math.cos(angle) * 46;
              const y = 70 + Math.sin(angle) * 46;
              return <circle key={i} cx={x} cy={y} r="13" />;
            })}
          </g>
          <circle cx="70" cy="70" r="41" fill="#FFA447" />
          <path d="M46 61l14 4" stroke="#4D1E04" strokeWidth="4" strokeLinecap="round" />
          <path d="M94 61l-14 4" stroke="#4D1E04" strokeWidth="4" strokeLinecap="round" />
          <circle cx="54" cy="74" r="5.5" fill="#3B1703" />
          <circle cx="86" cy="74" r="5.5" fill="#3B1703" />
          <circle cx="55.5" cy="72.5" r="1.7" fill="#FFFFFF" />
          <circle cx="87.5" cy="72.5" r="1.7" fill="#FFFFFF" />
          <path d="M58 94c4-4 20-4 24 0" stroke="#3B1703" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}

      {level === 'very-high' && (
        <g className="uv-char-bob">
          <path
            d="M70 12 L82 32 L106 24 L102 48 L126 56 L110 74 L124 94 L100 98 L98 122 L76 110 L62 128 L52 106 L28 112 L34 88 L14 74 L34 58 L24 34 L48 38 L56 16 Z"
            fill="#FF4A4E"
          />
          <circle cx="70" cy="71" r="34" fill="#FF6B6E" opacity="0.35" />
          <path d="M46 58l17 8" stroke="#420A0C" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M94 58l-17 8" stroke="#420A0C" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="55" cy="74" rx="5.5" ry="6.5" fill="#36090B" />
          <ellipse cx="85" cy="74" rx="5.5" ry="6.5" fill="#36090B" />
          <circle cx="56.5" cy="72" r="1.7" fill="#FFFFFF" />
          <circle cx="86.5" cy="72" r="1.7" fill="#FFFFFF" />
          <path d="M54 96c5-9 27-9 32 0z" fill="#420A0C" />
        </g>
      )}

      {level === 'extreme' && (
        <g className="uv-char-bob">
          <path
            d="M70 6 L84 30 L114 16 L108 46 L134 54 L112 76 L128 104 L98 104 L96 132 L72 114 L48 132 L44 104 L14 102 L30 76 L8 54 L34 46 L26 16 L56 30 Z"
            fill="#9B4DFF"
          />
          <circle cx="70" cy="71" r="36" fill="#B97BFF" opacity="0.45" />
          <path d="M44 57l19 10" stroke="#240844" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M96 57l-19 10" stroke="#240844" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="54" cy="74" r="6" fill="#FFF7A8" />
          <circle cx="86" cy="74" r="6" fill="#FFF7A8" />
          <circle cx="54" cy="74" r="2.8" fill="#240844" />
          <circle cx="86" cy="74" r="2.8" fill="#240844" />
          <path d="M52 96c6-10 30-10 36 0" stroke="#240844" strokeWidth="4.8" strokeLinecap="round" fill="none" />
          <path d="M58 94l6 4 6-4 6 4 6-4" stroke="#FFF7A8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
    </svg>
  );
};
