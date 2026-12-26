import React, { useEffect, useMemo, useRef, useState } from 'react';
import { paintSkyCanvas } from '../utils/skyCanvas';
import { resolveSkyScene, SkySceneKind } from '../utils/wmo';

interface HeroSkyProps {
  weatherCode: number | null | undefined;
  isDay: boolean;
  animationsEnabled: boolean;
  children: React.ReactNode;
}

const GLINT_INDICES = Array.from({ length: 25 }, (_, i) => i);
const DROP_INDICES = Array.from({ length: 62 }, (_, i) => i);

function dropBaseDuration(kind: SkySceneKind): number {
  switch (kind) {
    case 'snow':
      return 4;
    case 'sleet':
      return 2;
    case 'drizzle':
      return 1.6;
    case 'blizzard':
      return 1;
    default:
      return 0.65;
  }
}

export const HeroSky: React.FC<HeroSkyProps> = ({
  weatherCode,
  isDay,
  animationsEnabled,
  children,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const spec = useMemo(() => resolveSkyScene(weatherCode, isDay), [weatherCode, isDay]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = sectionRef.current;
    if (!canvas || !container) return;

    let lastW = 0;
    let lastH = 0;
    let rafId = 0;

    const draw = () => {
      rafId = 0;
      const w = Math.round(canvas.clientWidth);
      const h = Math.round(canvas.clientHeight);
      if (w < 16 || h < 16) return;
      lastW = w;
      lastH = h;
      paintSkyCanvas(canvas, spec, true);
    };

    draw();

    const ro = new ResizeObserver(() => {
      const w = Math.round(canvas.clientWidth);
      const h = Math.round(canvas.clientHeight);
      if (Math.abs(w - lastW) < 4 && Math.abs(h - lastH) < 4) return;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(draw);
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [spec]);

  const motionActive = animationsEnabled && !reducedMotion;
  const precipClass =
    spec.precipEffect === 'snow'
      ? 'is-snow'
      : spec.precipEffect === 'hail'
        ? 'is-hail'
        : spec.precipEffect === 'mist'
          ? 'is-mist'
          : '';
  const baseDur = dropBaseDuration(spec.kind);

  return (
    <section
      ref={sectionRef}
      className={`hero-sky ${spec.isNight ? 'is-night' : ''}`}
      data-scene={spec.kind}
    >
      <div className="hero-sky-media" aria-hidden="true">
        <canvas ref={canvasRef} className="hero-sky-canvas" />

        {motionActive && spec.showGlints && (
          <div className="hero-glints">
            {GLINT_INDICES.map((i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 67) % 103}%`,
                  top: `${i * 4}%`,
                  width: `${4 + ((i * 17) % 27)}%`,
                  animationDelay: `${-(i * 0.27).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        )}

        {motionActive && spec.hasPrecipitation && (
          <div className={`hero-drops ${precipClass}`}>
            {DROP_INDICES.map((i) => (
              <i
                key={i}
                style={{
                  left: `${(i * 37) % 100}%`,
                  animationDelay: `${-(i * 0.17).toFixed(2)}s`,
                  animationDuration: `${(baseDur * (1 + (i % 4) * 0.18)).toFixed(2)}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="hero-conditions">{children}</div>
    </section>
  );
};
