interface ActivePulse {
  timerId: number;
  cleanup: () => void;
}

const activePulses = new WeakMap<HTMLElement, ActivePulse>();

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Triggers the `.is-tapped` feedback class on a button and guarantees cleanup
 * even when `animationend` does not fire (for example under `prefers-reduced-motion: reduce`).
 */
export function triggerTapPulse(el: HTMLButtonElement, blurAfter: boolean): void {
  const prev = activePulses.get(el);
  if (prev) {
    prev.cleanup();
  }

  el.classList.remove('is-tapped');
  void el.offsetWidth;
  el.classList.add('is-tapped');

  const cleanup = () => {
    window.clearTimeout(timerId);
    el.removeEventListener('animationend', cleanup);
    el.removeEventListener('animationcancel', cleanup);
    el.classList.remove('is-tapped');
    if (activePulses.get(el)?.cleanup === cleanup) {
      activePulses.delete(el);
    }
  };

  const fallbackDelayMs = prefersReducedMotion() ? 180 : 340;
  const timerId = window.setTimeout(cleanup, fallbackDelayMs);

  el.addEventListener('animationend', cleanup, { once: true });
  el.addEventListener('animationcancel', cleanup, { once: true });
  activePulses.set(el, { timerId, cleanup });

  if (blurAfter) {
    el.blur();
  }
}
