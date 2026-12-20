export interface MoonPhaseInfo {
  phase: number; // 0..1 (0 new, 0.5 full)
  illumination: number; // 0..100
  label: string;
  emoji: string;
}

const SYNODIC_MONTH = 29.530588853;
// Reference new moon: 2000-01-06T18:14:00Z
const REF_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export function getMoonPhase(dateStr: string): MoonPhaseInfo {
  const [y, m, d] = dateStr.split('-').map(Number);
  const utcNoon = Date.UTC(y, (m || 1) - 1, d || 1, 12, 0, 0);
  const daysSince = (utcNoon - REF_NEW_MOON_MS) / 86_400_000;
  const phase = (((daysSince / SYNODIC_MONTH) % 1) + 1) % 1;
  const illumination = Math.round(((1 - Math.cos(phase * Math.PI * 2)) / 2) * 100);

  if (phase < 0.035 || phase > 0.965) {
    return { phase, illumination, label: 'Новолуние', emoji: '🌑' };
  }
  if (phase < 0.22) {
    return { phase, illumination, label: 'Растущий серп', emoji: '🌒' };
  }
  if (phase < 0.28) {
    return { phase, illumination, label: 'Первая четверть', emoji: '🌓' };
  }
  if (phase < 0.465) {
    return { phase, illumination, label: 'Растущая луна', emoji: '🌔' };
  }
  if (phase < 0.535) {
    return { phase, illumination, label: 'Полнолуние', emoji: '🌕' };
  }
  if (phase < 0.72) {
    return { phase, illumination, label: 'Убывающая луна', emoji: '🌖' };
  }
  if (phase < 0.78) {
    return { phase, illumination, label: 'Последняя четверть', emoji: '🌗' };
  }
  return { phase, illumination, label: 'Убывающий серп', emoji: '🌘' };
}
