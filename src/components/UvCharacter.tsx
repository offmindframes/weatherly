import React from 'react';
import extremeSvg from '../assets/uv/extreme.svg';
import highSvg from '../assets/uv/high.svg';
import lowSvg from '../assets/uv/low.svg';
import moderateSvg from '../assets/uv/moderate.svg';
import veryHighSvg from '../assets/uv/very-high.svg';
import { UvLevelKey } from '../utils/uv';

interface UvCharacterProps {
  level: UvLevelKey;
  size?: number;
}

const UV_CHARACTER_SRC: Record<UvLevelKey, string> = {
  low: lowSvg,
  moderate: moderateSvg,
  high: highSvg,
  'very-high': veryHighSvg,
  extreme: extremeSvg,
};

/**
 * Illustrated SVG characters («Нева · Характер») reflecting the 5 UV risk levels.
 */
export const UvCharacter: React.FC<UvCharacterProps> = ({ level, size = 128 }) => {
  return (
    <img
      src={UV_CHARACTER_SRC[level]}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="uv-character-svg"
    />
  );
};
