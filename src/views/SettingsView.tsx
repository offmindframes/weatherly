import React, { useRef, useState } from 'react';
import { RefreshCw, RotateCcw, X } from 'lucide-react';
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

const TAB_TOGGLES: ToggleRowSpec[] = [
  { key: 'tabMap', label: 'Вкладка «Карта»', desc: 'Интерактивная погодная карта Open-Meteo' },
  {
    key: 'tabThirtyDay',
    label: 'Вкладка «30 дней»',
    desc: 'Календарь Пн–Вс. При выключении не запрашивает архив ERA5',
  },
  {
    key: 'tabUv',
    label: 'Вкладка «УФ-индекс»',
    desc: 'Персонажи, почасовые столбики и шкала. При выключении не грузит УФ',
  },
];

const MAP_LAYER_TOGGLES: ToggleRowSpec[] = [
  { key: 'mapLayerPrecipitation', label: 'Осадки', desc: 'Интенсивность дождя и снега (мм/ч)' },
  { key: 'mapLayerTemperature', label: 'Температура', desc: 'Температура воздуха на высоте 2 м' },
  { key: 'mapLayerWind', label: 'Ветер', desc: 'Скорость ветра и анимация частиц' },
  { key: 'mapLayerPressure', label: 'Давление', desc: 'Атмосферное давление и изобары' },
  { key: 'mapLayerSnowDepth', label: 'Глубина снега', desc: 'Толщина снежного покрова (см)' },
  {
    key: 'mapLayerAirQuality',
    label: 'Воздух (PM2.5)',
    desc: 'Загрязнение воздуха по модели CAMS Global',
  },
];

const MAP_CONTROL_TOGGLES: ToggleRowSpec[] = [
  {
    key: 'mapZoomButtons',
    label: 'Кнопки масштаба на карте',
    desc: 'Кнопки + и − на карте; масштаб жестами и колесом работает независимо',
  },
  {
    key: 'mapLeftHand',
    label: 'Режим для левшей',
    desc: 'На телефоне переносит кнопки карты и выбор слоя налево, а воспроизведение — зеркально',
  },
];

const HOME_TOGGLES: ToggleRowSpec[] = [
  { key: 'homeHourly', label: 'По часам', desc: 'Ближайшие 24 часа под текущей погодой' },
  {
    key: 'homeMiniMap',
    label: 'Карта осадков',
    desc: 'Живой слой осадков над текущим городом',
  },
  {
    key: 'homeWellness',
    label: 'Погода и самочувствие',
    desc: 'Все включённые виджеты без горизонтального скролла',
  },
  {
    key: 'homeTenDayChart',
    label: 'График на 10 дней',
    desc: 'Превью кривых День / Ночь с переходом по клику к карточке',
  },
  {
    key: 'homeDayCards',
    label: 'Подробный прогноз по дням',
    desc: 'Лента карточек Утром / Днём / Вечером / Ночью и световой день',
  },
];

const METRIC_TOGGLES: ToggleRowSpec[] = [
  {
    key: 'showDescription',
    label: 'Описание погоды словами',
    desc: 'Например: «Пасмурно», «Небольшой снег»',
  },
  { key: 'showFeelsLike', label: 'Ощущается как', desc: 'В сводке, таблицах и подсказках' },
  { key: 'showWind', label: 'Ветер и направление', desc: 'Скорость со стрелкой направления' },
  {
    key: 'showWindGusts',
    label: 'Порывы ветра',
    desc: 'Доп. метка, когда порывы заметно выше среднего',
  },
  { key: 'showHumidity', label: 'Влажность', desc: 'В карточках, таблицах и поповере' },
  { key: 'showPressure', label: 'Давление', desc: 'В выбранных единицах (мм рт. ст. / гПа)' },
  { key: 'showPrecipitation', label: 'Осадки (мм / %)', desc: 'На графике, в часах и таблицах' },
  { key: 'showDaylight', label: 'Световой день (дуга)', desc: 'Восход, длительность и закат' },
  { key: 'showUvIndex', label: 'УФ-индекс', desc: 'В виджетах, карточках и поповере' },
  {
    key: 'showAirQuality',
    label: 'Качество воздуха (AQI)',
    desc: 'При выключении не шлёт запросы в Air Quality API',
  },
  {
    key: 'showWaterTemp',
    label: 'Температура воды',
    desc: 'Open-Meteo Marine. Для городов без моря сама скрывается',
  },
  {
    key: 'showMoonPhase',
    label: 'Фаза луны',
    desc: 'Считается локально по формуле без сетевых запросов',
  },
];

const EXTRA_TOGGLES: ToggleRowSpec[] = [
  {
    key: 'hideUvOnHomeWhenLow',
    label: 'Скрывать УФ до 2 включительно',
    desc: 'В пасмурные месяцы карточка не занимает место, а при более высоком УФ появляется сама',
  },
  {
    key: 'enableGeolocation',
    label: 'Показывать «Найти меня»',
    desc: 'Координаты запрашиваются только при нажатии на кнопку',
  },
  {
    key: 'weatherAnimations',
    label: 'Анимация погоды',
    desc: 'Блики воды и движение осадков на фоне; учитывает системное уменьшение движения',
  },
];

const MINI_MAP_POSITIONS: Array<{ value: MiniMapPosition; label: string }> = [
  { value: 'below-hourly', label: 'Под часами' },
  { value: 'below-hero', label: 'Под сводкой' },
  { value: 'auto', label: 'Авто' },
];

function formatClockTime(ts: number | null): string | null {
  if (!ts || !Number.isFinite(ts) || ts <= 0) return null;
  try {
    return new Intl.DateTimeFormat('ru-RU', {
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
    return formatted ? `Сохранённая копия от ${formatted}` : 'Показана сохранённая копия';
  }
  if (!ts || ts <= 0) return 'Ещё не обновлялось';
  return formatted ? `Обновлено в ${formatted}` : 'Данные загружены';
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

  const renderToggleGroup = (
    title: string,
    subtitle: string,
    rows: ToggleRowSpec[],
    includeMapPlacement = false
  ) => (
    <section className="card section-card">
      <div className="section-header">
        <div>
          <h2>{title}</h2>
          <p className="section-sub">{subtitle}</p>
        </div>
      </div>
      <div className="settings-list">
        {rows.map((row) => {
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
                    <span className="seg-label">Где показать карту</span>
                    <div className="seg-control">
                      {MINI_MAP_POSITIONS.map((opt) => (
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
                      <span className="settings-row-desc">
                        Если в ближайшие 2 часа ожидаются осадки, карта появится сразу под текущей
                        погодой. В остальное время — под почасовым прогнозом.
                      </span>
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
        <h1>Настройки</h1>
        <button
          type="button"
          className="text-link settings-reset-btn"
          onClick={(e) => {
            resetTriggerRef.current = e.currentTarget;
            setResetConfirmOpen(true);
          }}
        >
          <RotateCcw size={15} />
          <span>Сбросить</span>
        </button>
      </div>

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Оформление и данные</h2>
            <p className="section-sub">
              Настройки сохраняются локально; выключенные модули не дёргают лишние API
            </p>
          </div>
        </div>

        <div className="theme-swatches">
          {(
            [
              ['light', 'Светлая'],
              ['dark', 'Тёмная'],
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
            <span className="settings-row-label">Обновление прогноза</span>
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
            <span>{forecastLoading ? 'Обновляю…' : 'Обновить'}</span>
          </button>
        </div>

        {forecastError ? (
          <div className="info-banner is-error settings-refresh-feedback" role="alert">
            <span>
              {hasForecast
                ? `Не удалось обновить прогноз. ${forecastError} Показаны ранее загруженные данные.`
                : `Не удалось загрузить прогноз. ${forecastError}`}
            </span>
          </div>
        ) : forecastFromCache && hasForecast ? (
          <div className="info-banner settings-refresh-feedback" role="status" aria-live="polite">
            <span>
              Нет связи с сервером погоды. Показаны сохранённые данные
              {formatClockTime(lastUpdatedAt) ? ` от ${formatClockTime(lastUpdatedAt)}` : ''}.
            </span>
          </div>
        ) : null}
      </section>

      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Единицы измерения</h2>
          </div>
        </div>

        <div className="settings-segmented-grid">
          <div className="seg-group">
            <span className="seg-label">Температура</span>
            <div className="seg-control">
              {(
                [
                  ['c', '°C'],
                  ['f', '°F'],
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
            <span className="seg-label">Скорость ветра</span>
            <div className="seg-control">
              {(
                [
                  ['ms', 'м/с'],
                  ['kmh', 'км/ч'],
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
            <span className="seg-label">Давление</span>
            <div className="seg-control">
              {(
                [
                  ['mmhg', 'мм рт. ст.'],
                  ['hpa', 'гПа'],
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

      {renderToggleGroup('Разделы навигации', 'Скрой ненужные вкладки из меню', TAB_TOGGLES)}
      {settings.toggles.tabMap &&
        renderToggleGroup(
          'Слои на карте',
          'Выбирай, какие погодные слои показывать в разделе «Карта»',
          MAP_LAYER_TOGGLES
        )}
      {settings.toggles.tabMap &&
        renderToggleGroup(
          'Управление на карте',
          'Кнопки масштаба и раскладка для одной руки',
          MAP_CONTROL_TOGGLES
        )}
      {renderToggleGroup('На главной', 'Собери свой главный экран', HOME_TOGGLES, true)}
      {renderToggleGroup(
        'Показатели',
        'Действует сразу везде: в таблицах, карточках и подсказках',
        METRIC_TOGGLES
      )}
      {renderToggleGroup('Дополнительно', 'Сезонное поведение, геолокация и эффекты', EXTRA_TOGGLES)}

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
              <h2 id="reset-settings-modal-title">Сбросить настройки?</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setResetConfirmOpen(false)}
                aria-label="Закрыть"
                title="Закрыть"
              >
                <X size={19} />
              </button>
            </div>
            <p className="modal-confirm-text">
              Оформление, единицы измерения и виджеты вернутся к исходным значениям. Избранные
              города сохранятся.
            </p>
            <div className="modal-confirm-actions">
              <button
                ref={resetCancelRef}
                type="button"
                className="modal-cancel-btn"
                onClick={() => setResetConfirmOpen(false)}
              >
                Отмена
              </button>
              <button
                type="button"
                className="modal-primary-btn"
                onClick={() => {
                  onUpdate(createDefaultSettings());
                  setResetConfirmOpen(false);
                }}
              >
                Сбросить
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
