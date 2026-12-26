import { RefObject, useEffect, useRef, useState } from 'react';

const PULL_THRESHOLD = 64;
const MAX_PULL = 104;
const HOLD_OFFSET = 54;
const MIN_HOLD_MS = 450;
const SLOP_PX = 8;

interface UsePullToRefreshOptions {
  containerRef: RefObject<HTMLElement | null>;
  enabled: boolean;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export interface PullToRefreshState {
  pullDistance: number;
  progress: number;
  isPulling: boolean;
  isReady: boolean;
  isHolding: boolean;
}

function hasScrolledAncestor(target: EventTarget | null, root: HTMLElement): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== root) {
    if (node.scrollTop > 0) {
      const style = window.getComputedStyle(node);
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export function usePullToRefresh({
  containerRef,
  enabled,
  isRefreshing,
  onRefresh,
}: UsePullToRefreshOptions): PullToRefreshState {
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const [isHolding, setIsHolding] = useState(false);

  const onRefreshRef = useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const isRefreshingRef = useRef(isRefreshing);
  isRefreshingRef.current = isRefreshing;

  const holdMinDoneRef = useRef(true);
  const holdTimerRef = useRef<number | null>(null);
  const isHoldingRef = useRef(false);
  isHoldingRef.current = isHolding;

  // Release holding state once both minimum hold duration and refresh are complete
  useEffect(() => {
    if (!isHolding) return;
    if (!isRefreshing && holdMinDoneRef.current) {
      setIsHolding(false);
      setPullDistance(0);
    }
  }, [isHolding, isRefreshing]);

  useEffect(() => {
    if (enabled) return;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    holdMinDoneRef.current = true;
    setIsPulling(false);
    setIsHolding(false);
    setPullDistance(0);
  }, [enabled]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !enabled) return;

    let phase: 'idle' | 'tracking' | 'pulling' | 'ignored' = 'idle';
    let startX = 0;
    let startY = 0;
    let currentPull = 0;
    let didVibrate = false;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        phase = 'ignored';
        return;
      }
      if (isHoldingRef.current || isRefreshingRef.current) {
        phase = 'ignored';
        return;
      }
      if (el.scrollTop > 0 || hasScrolledAncestor(e.target, el)) {
        phase = 'ignored';
        return;
      }

      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      currentPull = 0;
      didVibrate = false;
      phase = 'tracking';
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (phase === 'idle' || phase === 'ignored') return;
      if (e.touches.length !== 1) {
        if (phase === 'pulling') {
          setIsPulling(false);
          setPullDistance(0);
        }
        phase = 'ignored';
        return;
      }

      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (phase === 'tracking') {
        if (Math.abs(dx) < SLOP_PX && Math.abs(dy) < SLOP_PX) return;
        // Horizontal swipe or upward scroll: yield immediately to native scrolling
        if (dy <= 0 || Math.abs(dx) > Math.abs(dy) * 0.85 || el.scrollTop > 0) {
          phase = 'ignored';
          return;
        }
        phase = 'pulling';
        setIsPulling(true);
      }

      if (phase === 'pulling') {
        if (dy <= 0) {
          currentPull = 0;
          setPullDistance(0);
          return;
        }

        if (e.cancelable) {
          e.preventDefault();
        }

        // Rubber-band damping curve
        const damped = Math.round(MAX_PULL * (1 - Math.exp(-dy / 160)));
        currentPull = damped;
        setPullDistance(damped);

        if (damped >= PULL_THRESHOLD && !didVibrate) {
          didVibrate = true;
          try {
            navigator.vibrate?.(10);
          } catch {
            // Ignore vibration errors on unsupported browsers
          }
        } else if (damped < PULL_THRESHOLD) {
          didVibrate = false;
        }
      }
    };

    const finishTouch = (cancelled: boolean) => {
      if (phase !== 'pulling') {
        phase = 'idle';
        return;
      }

      const shouldTrigger = !cancelled && currentPull >= PULL_THRESHOLD;
      phase = 'idle';
      currentPull = 0;
      setIsPulling(false);

      if (shouldTrigger) {
        holdMinDoneRef.current = false;
        setIsHolding(true);
        setPullDistance(HOLD_OFFSET);
        onRefreshRef.current();

        if (holdTimerRef.current !== null) {
          window.clearTimeout(holdTimerRef.current);
        }
        holdTimerRef.current = window.setTimeout(() => {
          holdTimerRef.current = null;
          holdMinDoneRef.current = true;
          if (!isRefreshingRef.current) {
            setIsHolding(false);
            setPullDistance(0);
          }
        }, MIN_HOLD_MS);
      } else {
        setPullDistance(0);
      }
    };

    const handleTouchEnd = () => finishTouch(false);
    const handleTouchCancel = () => finishTouch(true);

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    el.addEventListener('touchcancel', handleTouchCancel, { passive: true });

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
      el.removeEventListener('touchcancel', handleTouchCancel);
    };
  }, [containerRef, enabled]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
      }
    };
  }, []);

  return {
    pullDistance,
    progress: Math.min(1, pullDistance / PULL_THRESHOLD),
    isPulling,
    isReady: pullDistance >= PULL_THRESHOLD,
    isHolding,
  };
}
