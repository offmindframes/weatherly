import { t } from '../i18n';

export type UvLevelKey = 'low' | 'moderate' | 'high' | 'very-high' | 'extreme';

export interface UvProtectionKey {
  id: 'spf' | 'hat' | 'glasses' | 'clothes' | 'shade';
  label: string;
}

export interface UvLevelInfo {
  key: UvLevelKey;
  range: string;
  label: string;
  shortLabel: string;
  color: string;
  tone: string;
  gradientStart: string;
  gradientEnd: string;
  barColor: string;
  advice: string;
  protections: UvProtectionKey[];
}

export function getUvLevels(): UvLevelInfo[] {
  return [
    {
      key: 'low',
      range: '0–2',
      label: t.uv.levels.low.label,
      shortLabel: t.uv.levels.low.shortLabel,
      color: '#34c759',
      tone: '#83e1b4',
      gradientStart: '#1f5c35',
      gradientEnd: '#143321',
      barColor: '#83e1b4',
      advice: t.uv.levels.low.advice,
      protections: [{ id: 'glasses', label: t.uv.levels.low.protections.glasses }],
    },
    {
      key: 'moderate',
      range: '3–5',
      label: t.uv.levels.moderate.label,
      shortLabel: t.uv.levels.moderate.shortLabel,
      color: '#f5b82e',
      tone: '#ffcf75',
      gradientStart: '#6f5112',
      gradientEnd: '#35260b',
      barColor: '#ffcf75',
      advice: t.uv.levels.moderate.advice,
      protections: [
        { id: 'spf', label: t.uv.levels.moderate.protections.spf },
        { id: 'glasses', label: t.uv.levels.moderate.protections.glasses },
        { id: 'hat', label: t.uv.levels.moderate.protections.hat },
      ],
    },
    {
      key: 'high',
      range: '6–7',
      label: t.uv.levels.high.label,
      shortLabel: t.uv.levels.high.shortLabel,
      color: '#ff8a2a',
      tone: '#ffac75',
      gradientStart: '#7d3a0e',
      gradientEnd: '#3b1c0a',
      barColor: '#ffac75',
      advice: t.uv.levels.high.advice,
      protections: [
        { id: 'spf', label: t.uv.levels.high.protections.spf },
        { id: 'hat', label: t.uv.levels.high.protections.hat },
        { id: 'glasses', label: t.uv.levels.high.protections.glasses },
        { id: 'shade', label: t.uv.levels.high.protections.shade },
      ],
    },
    {
      key: 'very-high',
      range: '8–10',
      label: t.uv.levels['very-high'].label,
      shortLabel: t.uv.levels['very-high'].shortLabel,
      color: '#ff4d4f',
      tone: '#ff888b',
      gradientStart: '#851e27',
      gradientEnd: '#3a1116',
      barColor: '#ff888b',
      advice: t.uv.levels['very-high'].advice,
      protections: [
        { id: 'spf', label: t.uv.levels['very-high'].protections.spf },
        { id: 'hat', label: t.uv.levels['very-high'].protections.hat },
        { id: 'glasses', label: t.uv.levels['very-high'].protections.glasses },
        { id: 'clothes', label: t.uv.levels['very-high'].protections.clothes },
        { id: 'shade', label: t.uv.levels['very-high'].protections.shade },
      ],
    },
    {
      key: 'extreme',
      range: '11+',
      label: t.uv.levels.extreme.label,
      shortLabel: t.uv.levels.extreme.shortLabel,
      color: '#b066ff',
      tone: '#c2aaff',
      gradientStart: '#4c207a',
      gradientEnd: '#211036',
      barColor: '#c2aaff',
      advice: t.uv.levels.extreme.advice,
      protections: [
        { id: 'shade', label: t.uv.levels.extreme.protections.shade },
        { id: 'spf', label: t.uv.levels.extreme.protections.spf },
        { id: 'clothes', label: t.uv.levels.extreme.protections.clothes },
        { id: 'hat', label: t.uv.levels.extreme.protections.hat },
        { id: 'glasses', label: t.uv.levels.extreme.protections.glasses },
      ],
    },
  ];
}

export function roundUvIndex(uv: number): number {
  return Math.max(0, Math.round(uv));
}

export function getUvLevel(uv: number): UvLevelInfo {
  const levels = getUvLevels();
  const value = roundUvIndex(uv);
  if (value <= 2) return levels[0];
  if (value <= 5) return levels[1];
  if (value <= 7) return levels[2];
  if (value <= 10) return levels[3];
  return levels[4];
}
