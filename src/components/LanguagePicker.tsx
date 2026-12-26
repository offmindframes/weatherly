import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_META_MAP, SUPPORTED_LANGUAGES } from '../i18n';
import type { LanguageCode } from '../types/weather';

interface LanguagePickerProps {
  value: LanguageCode;
  onChange: (language: LanguageCode) => void;
  variant?: 'settings' | 'onboarding';
  ariaLabel?: string;
  labelledBy?: string;
  id?: string;
}

export const LanguagePicker: React.FC<LanguagePickerProps> = ({
  value,
  onChange,
  variant = 'settings',
  ariaLabel,
  labelledBy,
  id,
}) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(0, SUPPORTED_LANGUAGES.findIndex((l) => l.code === value))
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const currentMeta = LANGUAGE_META_MAP[value];

  useEffect(() => {
    if (!open) return;
    const idx = Math.max(0, SUPPORTED_LANGUAGES.findIndex((l) => l.code === value));
    setActiveIndex(idx);

    const raf = window.requestAnimationFrame(() => {
      const selectedEl = listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]');
      selectedEl?.scrollIntoView({ block: 'nearest' });
    });

    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, value]);

  const selectLanguage = (code: LanguageCode) => {
    onChange(code);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setActiveIndex((prev) => {
        const next =
          e.key === 'ArrowDown'
            ? (prev + 1) % SUPPORTED_LANGUAGES.length
            : (prev - 1 + SUPPORTED_LANGUAGES.length) % SUPPORTED_LANGUAGES.length;
        const opt = listRef.current?.children[next] as HTMLElement | undefined;
        opt?.scrollIntoView({ block: 'nearest' });
        return next;
      });
    } else if (e.key === 'Home' && open) {
      e.preventDefault();
      setActiveIndex(0);
      (listRef.current?.children[0] as HTMLElement | undefined)?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'End' && open) {
      e.preventDefault();
      const last = SUPPORTED_LANGUAGES.length - 1;
      setActiveIndex(last);
      (listRef.current?.children[last] as HTMLElement | undefined)?.scrollIntoView({ block: 'nearest' });
    } else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault();
      const chosen = SUPPORTED_LANGUAGES[activeIndex];
      if (chosen) selectLanguage(chosen.code);
    }
  };

  return (
    <div ref={rootRef} className={`lang-picker is-${variant} ${open ? 'is-open' : ''}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className="lang-picker-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        aria-labelledby={labelledBy}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <Globe size={15} className="lang-picker-globe" aria-hidden="true" />
        <span className="lang-picker-label">{currentMeta.nativeName}</span>
        <ChevronDown size={15} className="lang-picker-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="lang-picker-menu"
        >
          {SUPPORTED_LANGUAGES.map((lang, idx) => {
            const selected = lang.code === value;
            const highlighted = idx === activeIndex;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={selected}
                className={`lang-picker-option ${selected ? 'is-selected' : ''} ${highlighted ? 'is-highlighted' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => selectLanguage(lang.code)}
              >
                <span className="lang-picker-option-name">{lang.nativeName}</span>
                {selected && <Check size={15} className="lang-picker-check" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
