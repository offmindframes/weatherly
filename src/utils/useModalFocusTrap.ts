import { RefObject, useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
  const visible: HTMLElement[] = [];
  for (const el of nodes) {
    if (el.hasAttribute('inert')) continue;
    if (el.getClientRects().length === 0) continue;
    const style = window.getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none') continue;
    visible.push(el);
  }
  return visible;
}

function isElementFocusable(el: HTMLElement | null): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  if ('disabled' in el && (el as HTMLButtonElement).disabled) return false;
  if (el.hasAttribute('inert')) return false;
  if (el.getClientRects().length === 0) return false;
  const style = window.getComputedStyle(el);
  return style.visibility !== 'hidden' && style.display !== 'none';
}

export interface UseModalFocusTrapOptions {
  initialFocusRef?: RefObject<HTMLElement | null>;
  returnFocusRef?: RefObject<HTMLElement | null>;
  skipRestoreFocusRef?: RefObject<boolean>;
  onEscape?: () => void;
}

export function useModalFocusTrap(
  open: boolean,
  dialogRef: RefObject<HTMLElement | null>,
  options: UseModalFocusTrapOptions = {}
): void {
  const { initialFocusRef, returnFocusRef, skipRestoreFocusRef, onEscape } = options;
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!open) return;

    const capturedTrigger =
      returnFocusRef?.current ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);

    const focusInsideDialog = () => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const initial = initialFocusRef?.current ?? null;
      if (initial && dialog.contains(initial) && isElementFocusable(initial)) {
        initial.focus({ preventScroll: true });
        return;
      }
      const focusables = getFocusableElements(dialog);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        dialog.focus({ preventScroll: true });
      }
    };

    focusInsideDialog();
    const rafId = window.requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.contains(document.activeElement)) {
        focusInsideDialog();
      }
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) return;

      if (e.key === 'Escape') {
        if (onEscapeRef.current) {
          e.preventDefault();
          e.stopPropagation();
          onEscapeRef.current();
        }
        return;
      }

      if (e.key !== 'Tab') return;

      const focusables = getFocusableElements(dialog);
      if (focusables.length === 0) {
        e.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }

      const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const currentIndex = active ? focusables.indexOf(active) : -1;

      if (e.shiftKey) {
        if (currentIndex <= 0) {
          e.preventDefault();
          focusables[focusables.length - 1].focus();
        }
      } else if (currentIndex === -1 || currentIndex === focusables.length - 1) {
        e.preventDefault();
        focusables[0].focus();
      }
    };

    const handleFocusIn = (e: FocusEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (e.target instanceof Node && dialog.contains(e.target)) return;
      const focusables = getFocusableElements(dialog);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        dialog.focus({ preventScroll: true });
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('focusin', handleFocusIn, true);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('focusin', handleFocusIn, true);

      const shouldSkip = Boolean(skipRestoreFocusRef?.current);
      if (skipRestoreFocusRef) {
        (skipRestoreFocusRef as { current: boolean }).current = false;
      }
      if (!shouldSkip && isElementFocusable(capturedTrigger)) {
        capturedTrigger.focus({ preventScroll: true });
      }
      if (returnFocusRef && returnFocusRef.current === capturedTrigger) {
        (returnFocusRef as { current: HTMLElement | null }).current = null;
      }
    };
  }, [open, dialogRef, initialFocusRef, returnFocusRef, skipRestoreFocusRef]);
}
