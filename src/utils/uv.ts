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

export const UV_LEVELS: UvLevelInfo[] = [
  {
    key: 'low',
    range: '0–2',
    label: 'Низкий',
    shortLabel: 'Низкий',
    color: '#34c759',
    tone: '#83e1b4',
    gradientStart: '#1f5c35',
    gradientEnd: '#143321',
    barColor: '#83e1b4',
    advice: 'Защита не требуется — можно спокойно гулять на улице.',
    protections: [{ id: 'glasses', label: 'Очки на ярком солнце' }],
  },
  {
    key: 'moderate',
    range: '3–5',
    label: 'Умеренный',
    shortLabel: 'Умерен.',
    color: '#f5b82e',
    tone: '#ffcf75',
    gradientStart: '#6f5112',
    gradientEnd: '#35260b',
    barColor: '#ffcf75',
    advice: 'Днём лучше держаться в тени и пользоваться кремом SPF 30.',
    protections: [
      { id: 'spf', label: 'SPF 30+' },
      { id: 'glasses', label: 'Очки' },
      { id: 'hat', label: 'Головной убор' },
    ],
  },
  {
    key: 'high',
    range: '6–7',
    label: 'Высокий',
    shortLabel: 'Высокий',
    color: '#ff8a2a',
    tone: '#ffac75',
    gradientStart: '#7d3a0e',
    gradientEnd: '#3b1c0a',
    barColor: '#ffac75',
    advice: 'Обязательны SPF 30–50, очки и кепка. Избегайте прямого солнца с 11:00 до 16:00.',
    protections: [
      { id: 'spf', label: 'SPF 30–50' },
      { id: 'hat', label: 'Кепка / шляпа' },
      { id: 'glasses', label: 'Очки' },
      { id: 'shade', label: 'Тень днём' },
    ],
  },
  {
    key: 'very-high',
    range: '8–10',
    label: 'Очень высокий',
    shortLabel: 'Оч. выс.',
    color: '#ff4d4f',
    tone: '#ff888b',
    gradientStart: '#851e27',
    gradientEnd: '#3a1116',
    barColor: '#ff888b',
    advice: 'Высокий риск ожога за 15–25 минут. Нужна максимальная защита и тень.',
    protections: [
      { id: 'spf', label: 'SPF 50+' },
      { id: 'hat', label: 'Кепка' },
      { id: 'glasses', label: 'Очки' },
      { id: 'clothes', label: 'Лёгкая одежда' },
      { id: 'shade', label: 'В помещение / тень' },
    ],
  },
  {
    key: 'extreme',
    range: '11+',
    label: 'Экстремальный',
    shortLabel: 'Экстрем.',
    color: '#b066ff',
    tone: '#c2aaff',
    gradientStart: '#4c207a',
    gradientEnd: '#211036',
    barColor: '#c2aaff',
    advice: 'Опасно находиться под прямым солнцем — лучше остаться в помещении днём.',
    protections: [
      { id: 'shade', label: 'Остаться в помещении' },
      { id: 'spf', label: 'SPF 50+' },
      { id: 'clothes', label: 'Закрытая одежда' },
      { id: 'hat', label: 'Шляпа' },
      { id: 'glasses', label: 'Очки' },
    ],
  },
];

export function roundUvIndex(uv: number): number {
  return Math.max(0, Math.round(uv));
}

export function getUvLevel(uv: number): UvLevelInfo {
  const value = roundUvIndex(uv);
  if (value <= 2) return UV_LEVELS[0];
  if (value <= 5) return UV_LEVELS[1];
  if (value <= 7) return UV_LEVELS[2];
  if (value <= 10) return UV_LEVELS[3];
  return UV_LEVELS[4];
}
