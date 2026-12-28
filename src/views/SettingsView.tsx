import React, { useRef, useState } from 'react';
import { RefreshCw, RotateCcw, X } from 'lucide-react';
import { LanguagePicker } from '../components/LanguagePicker';
import { fmt, t } from '../i18n';
import { createDefaultSettings } from '../store/settings';
import {
  AppSettings,
  MiniMapPosition,
  ModuleToggles,
  PressureUnit,
  TempUnit,
  ThemeMode,
  WindUnit,
} from '../types/weather';
import { useModalFocusTrap } from '../utils/useModalFocusTrap';

interface SettingsViewProps {
  settings: AppSettings;
  forecastLoading: boolean;
  hasForecast: boolean;
  lastUpdatedAt: number | null;
  forecastFromCache: boolean;
  forecastError: string | null;
  onUpdate: (next: AppSettings) => void;
  onRefresh: () => void;
}

interface ToggleRowSpec {
  key: keyof ModuleToggles;
  label: string;
  desc: string;
}

function makeToggleRow(key: keyof ModuleToggles): ToggleRowSpec {
  return { key, ...t.settings.toggles[key] };
}

const TAB_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = ['tabMap', 'tabThirtyDay', 'tabUv'];

const MAP_LAYER_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = [
  'mapLayerPrecipitation',
  'mapLayerTemperature',
  'mapLayerWind',
  'mapLayerPressure',
  'mapLayerSnowDepth',
  'mapLayerAirQuality',
];

const MAP_CONTROL_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = ['mapZoomButtons', 'mapLeftHand'];

const HOME_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = [
  'homeHourly',
  'homeMiniMap',
  'homeWellness',
  'homeTenDayChart',
  'homeDayCards',
];

const METRIC_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = [
  'showDescription',
  'showFeelsLike',
  'showWind',
  'showWindGusts',
  'showHumidity',
  'showPressure',
  'showPrecipitation',
  'showDaylight',
  'showUvIndex',
  'showAirQuality',
  'showWaterTemp',
  'showMoonPhase',
];

const EXTRA_TOGGLE_KEYS: ReadonlyArray<keyof ModuleToggles> = [
  'hideUvOnHomeWhenLow',
  'enableGeolocation',
  'weatherAnimations',
];

function formatClockTime(ts: number | null): string | null {
  if (!ts || !Number.isFinite(ts) || ts <= 0) return null;
  try {
    return new Intl.DateTimeFormat(t.locale, {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date(ts));
  } catch {
    return null;
  }
}

function formatUpdatedTime(ts: number | null, fromCache: boolean): string {
  const formatted = formatClockTime(ts);
  if (fromCache) {
    return formatted ? fmt(t.settings.cachedCopyAt, { time: formatted }) : t.settings.cachedCopy;
  }
  if (!ts || ts <= 0) return t.settings.updatedNever;
  return formatted ? fmt(t.settings.updatedAt, { time: formatted }) : t.settings.updatedLoaded;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  forecastLoading,
  hasForecast,
  lastUpdatedAt,
  forecastFromCache,
  forecastError,
  onUpdate,
  onRefresh,
}) => {
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const resetDialogRef = useRef<HTMLElement>(null);
  const resetCancelRef = useRef<HTMLButtonElement>(null);
  const resetTriggerRef = useRef<HTMLElement | null>(null);

  useModalFocusTrap(resetConfirmOpen, resetDialogRef, {
    initialFocusRef: resetCancelRef,
    returnFocusRef: resetTriggerRef,
    onEscape: () => setResetConfirmOpen(false),
  });

  const toggle = (key: keyof ModuleToggles) => {
    onUpdate({
      ...settings,
      toggles: {
        ...settings.toggles,
        [key]: !settings.toggles[key],
      },
    });
  };

  const miniMapPositions: Array<{ value: MiniMapPosition; label: string }> = [
    { value: 'below-hourly', label: t.settings.miniMapBelowHourly },
    { value: 'below-hero', label: t.settings.miniMapBelowHero },
    { value: 'auto', label: t.settings.miniMapAuto },
  ];

  const renderToggleGroup = (
    title: string,
    subtitle: string | undefined,
    keys: ReadonlyArray<keyof ModuleToggles>,
    includeMapPlacement = false
  ) => (
    <section className="card section-card">
      <div className="section-header">
        <div>
          <h2>{title}</h2>
          {subtitle && <p className="section-sub">{subtitle}</p>}
        </div>
      </div>
      <div className="settings-list">
        {keys.map(makeToggleRow).map((row) => {
          const checked = settings.toggles[row.key];
          return (
            <React.Fragment key={row.key}>
              <div className="settings-row" onClick={() => toggle(row.key)}>
                <div className="settings-row-text">
                  <span className="settings-row-label">{row.label}</span>
                  <span className="settings-row-desc">{row.desc}</span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  aria-label={row.label}
                  className={`switch ${checked ? 'is-on' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(row.key);
                  }}
                >
                  <span className="switch-thumb" />
                </button>
              </div>

              {includeMapPlacement &&
                row.key === 'homeMiniMap' &&
                checked &&
                settings.toggles.tabMap && (
                  <div className="settings-placement">
                    <span className="seg-label">{t.settings.miniMapPlacementLabel}</span>
                    <div className="seg-control">
                      {miniMapPositions.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          aria-pressed={settings.miniMapPosition === opt.value}
                          className={`seg-btn ${settings.miniMapPosition === opt.value ? 'is-active' : ''}`}
                          onClick={() =>
                            onUpdate({ ...settings, miniMapPosition: opt.value })
                          }
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {settings.miniMapPosition === 'auto' && (
                      <span className="settings-row-desc">{t.settings.miniMapAutoDesc}</span>
                    )}
                  </div>
                )}
            </React.Fragment>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="view-stack">
      <div className="settings-page-head">
        <h1>{t.settings.title}</h1>
        <button
          type="button"
          className="text-link settings-reset-btn"
          onClick={(e) => {
            resetTriggerRef.current = e.currentTarget;
            setResetConfirmOpen(true);
          }}
        >
          <RotateCcw size={15} />
          <span>{t.settings.reset}</span>
        </button>
      </div>

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>{t.settings.appearanceTitle}</h2>
          </div>
        </div>

        <div className="theme-swatches">
          {(
            [
              ['system', t.settings.themeSystem],
              ['light', t.settings.themeLight],
              ['dark', t.settings.themeDark],
            ] as Array<[ThemeMode, string]>
          ).map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              className={`theme-swatch-btn ${settings.theme === val ? 'is-active' : ''}`}
              aria-pressed={settings.theme === val}
              onClick={() => onUpdate({ ...settings, theme: val })}
            >
              <div className={`theme-swatch-preview is-${val}`}>
                <i aria-hidden="true" />
                <svg
                  className="hero-wave"
                  viewBox="0 0 1000 50"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 18Q155 59 342 27T665 25T1000 0V50H0Z" />
                </svg>
              </div>
              <span>{lbl}</span>
            </button>
          ))}
        </div>

        <div className="settings-refresh-row">
          <div className="settings-row-text">
            <span id="settings-language-label" className="settings-row-label">
              {t.settings.languageLabel}
            </span>
          </div>
          <LanguagePicker
            variant="settings"
            labelledBy="settings-language-label"
            value={settings.language}
            onChange={(language) => onUpdate({ ...settings, language })}
          />
        </div>

        <div className="settings-refresh-row">
          <div className="settings-row-text">
            <span className="settings-row-label">{t.settings.refreshLabel}</span>
            <span className="settings-row-desc">
              {formatUpdatedTime(lastUpdatedAt, forecastFromCache)}
            </span>
          </div>
          <button
            type="button"
            className="settings-refresh-btn"
            onClick={onRefresh}
            disabled={forecastLoading}
          >
            <RefreshCw size={15} className={forecastLoading ? 'is-spinning' : ''} />
            <span>{forecastLoading ? t.settings.refreshingButton : t.settings.refreshButton}</span>
          </button>
        </div>

        {forecastError ? (
          <div className="info-banner is-error settings-refresh-feedback" role="alert">
            <span>
              {hasForecast
                ? fmt(t.settings.refreshErrorWithCache, { error: forecastError })
                : fmt(t.settings.refreshErrorNoCache, { error: forecastError })}
            </span>
          </div>
        ) : forecastFromCache && hasForecast ? (
          <div className="info-banner settings-refresh-feedback" role="status" aria-live="polite">
            <span>
              {fmt(t.settings.offlineCachedBanner, {
                atTime: formatClockTime(lastUpdatedAt)
                  ? fmt(t.settings.offlineCachedAt, { time: formatClockTime(lastUpdatedAt)! })
                  : '',
              })}
            </span>
          </div>
        ) : null}
      </section>

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>{t.settings.unitsTitle}</h2>
          </div>
        </div>

        <div className="settings-segmented-grid">
          <div className="seg-group">
            <span className="seg-label">{t.settings.unitTemp}</span>
            <div className="seg-control">
              {(
                [
                  ['c', t.units.tempC],
                  ['f', t.units.tempF],
                ] as Array<[TempUnit, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={settings.tempUnit === val}
                  className={`seg-btn ${settings.tempUnit === val ? 'is-active' : ''}`}
                  onClick={() => onUpdate({ ...settings, tempUnit: val })}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label">{t.settings.unitWind}</span>
            <div className="seg-control">
              {(
                [
                  ['ms', t.units.windMs],
                  ['kmh', t.units.windKmh],
                ] as Array<[WindUnit, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={settings.windUnit === val}
                  className={`seg-btn ${settings.windUnit === val ? 'is-active' : ''}`}
                  onClick={() => onUpdate({ ...settings, windUnit: val })}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label">{t.settings.unitPressure}</span>
            <div className="seg-control">
              {(
                [
                  ['mmhg', t.units.pressureMmhg],
                  ['hpa', t.units.pressureHpa],
                ] as Array<[PressureUnit, string]>
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  aria-pressed={settings.pressureUnit === val}
                  className={`seg-btn ${settings.pressureUnit === val ? 'is-active' : ''}`}
                  onClick={() => onUpdate({ ...settings, pressureUnit: val })}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {renderToggleGroup(t.settings.groupTabsTitle, t.settings.groupTabsSub, TAB_TOGGLE_KEYS)}
      {settings.toggles.tabMap &&
        renderToggleGroup(
          t.settings.groupMapLayersTitle,
          t.settings.groupMapLayersSub,
          MAP_LAYER_TOGGLE_KEYS
        )}
      {settings.toggles.tabMap &&
        renderToggleGroup(
          t.settings.groupMapControlsTitle,
          t.settings.groupMapControlsSub,
          MAP_CONTROL_TOGGLE_KEYS
        )}
      {renderToggleGroup(t.settings.groupHomeTitle, t.settings.groupHomeSub, HOME_TOGGLE_KEYS, true)}
      {renderToggleGroup(
        t.settings.groupMetricsTitle,
        t.settings.groupMetricsSub,
        METRIC_TOGGLE_KEYS
      )}
      {renderToggleGroup(t.settings.groupExtraTitle, undefined, EXTRA_TOGGLE_KEYS)}

      {resetConfirmOpen && (
        <div
          className="modal-shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) setResetConfirmOpen(false);
          }}
        >
          <section
            ref={resetDialogRef}
            tabIndex={-1}
            className="modal-sheet modal-confirm-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-settings-modal-title"
          >
            <div className="modal-header">
              <h2 id="reset-settings-modal-title">{t.settings.resetModalTitle}</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setResetConfirmOpen(false)}
                aria-label={t.common.close}
                title={t.common.close}
              >
                <X size={19} />
              </button>
            </div>
            <p className="modal-confirm-text">{t.settings.resetModalText}</p>
            <div className="modal-confirm-actions">
              <button
                ref={resetCancelRef}
                type="button"
                className="modal-cancel-btn"
                onClick={() => setResetConfirmOpen(false)}
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                className="modal-primary-btn"
                onClick={() => {
                  onUpdate(createDefaultSettings(settings.language));
                  setResetConfirmOpen(false);
                }}
              >
                {t.settings.reset}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
