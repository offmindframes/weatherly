import React from 'react';
import { RotateCcw } from 'lucide-react';
import { DEFAULT_SETTINGS } from '../store/settings';
import { AppSettings, ModuleToggles, PressureUnit, TempUnit, ThemeMode, WindUnit } from '../types/weather';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdate: (next: AppSettings) => void;
}

interface ToggleRowSpec {
  key: keyof ModuleToggles;
  label: string;
  desc: string;
}

const TAB_TOGGLES: ToggleRowSpec[] = [
  { key: 'tabMap', label: 'Вкладка «Карта»', desc: 'Интерактивная погодная карта Open-Meteo' },
  { key: 'tabThirtyDay', label: 'Вкладка «30 дней»', desc: 'Календарь Пн–Вс. При выключении не запрашивает архив ERA5' },
  { key: 'tabUv', label: 'Вкладка «УФ-индекс»', desc: 'Персонажи, почасовые столбики и шкала. При выключении не грузит УФ' },
];

const MAP_LAYER_TOGGLES: ToggleRowSpec[] = [
  { key: 'mapLayerPrecipitation', label: 'Осадки', desc: 'Интенсивность дождя и снега (мм/ч)' },
  { key: 'mapLayerTemperature', label: 'Температура', desc: 'Температура воздуха на высоте 2 м' },
  { key: 'mapLayerWind', label: 'Ветер', desc: 'Скорость ветра и анимация частиц' },
  { key: 'mapLayerPressure', label: 'Давление', desc: 'Атмосферное давление и изобары' },
  { key: 'mapLayerSnowDepth', label: 'Глубина снега', desc: 'Толщина снежного покрова (см)' },
  { key: 'mapLayerAirQuality', label: 'Воздух (PM2.5)', desc: 'Загрязнение воздуха по модели CAMS Global' },
];

const HOME_TOGGLES: ToggleRowSpec[] = [
  { key: 'homeMiniMap', label: 'Мини-карта в шапке Главной', desc: 'Живой слой осадков над текущим городом' },
  { key: 'homeHourly', label: 'Почасовая лента', desc: 'Ближайшие 24 часа под текущей температурой' },
  { key: 'homeWellness', label: 'Сетка «Погода и самочувствие»', desc: 'Все включённые виджеты без горизонтального скролла' },
  { key: 'homeTenDayChart', label: 'График на 10 дней на Главной', desc: 'Превью кривых День / Ночь с переходом по клику к карточке' },
  { key: 'homeDayCards', label: 'Подробный прогноз на 10 дней', desc: 'Лента карточек Утром / Днём / Вечером / Ночью и световой день' },
];

const METRIC_TOGGLES: ToggleRowSpec[] = [
  { key: 'showDescription', label: 'Описание погоды словами', desc: 'Например: «Пасмурно», «Небольшой снег»' },
  { key: 'showFeelsLike', label: 'Ощущается как', desc: 'В шапке, таблицах и hover-подсказке' },
  { key: 'showWind', label: 'Ветер и направление', desc: 'Скорость со стрелкой направления' },
  { key: 'showWindGusts', label: 'Порывы ветра', desc: 'Доп. метка, когда порывы заметно выше среднего' },
  { key: 'showHumidity', label: 'Влажность', desc: 'В карточках, таблицах и поповере' },
  { key: 'showPressure', label: 'Давление', desc: 'В выбранных единицах (мм рт. ст. / гПа)' },
  { key: 'showPrecipitation', label: 'Осадки (мм / %)', desc: 'На графике, в календаре и таблицах' },
  { key: 'showDaylight', label: 'Световой день (дуга)', desc: 'Восход, длительность и закат' },
  { key: 'showUvIndex', label: 'УФ-индекс', desc: 'В виджетах, карточках и поповере' },
  { key: 'showAirQuality', label: 'Качество воздуха (AQI)', desc: 'При выключении не шлёт запросы в Air Quality API' },
  { key: 'showWaterTemp', label: 'Температура воды', desc: 'Open-Meteo Marine. Для городов без моря сама скрывается' },
  { key: 'showMoonPhase', label: 'Фаза луны', desc: 'Считается локально по формуле без сетевых запросов' },
];

const EXTRA_TOGGLES: ToggleRowSpec[] = [
  {
    key: 'hideUvOnHomeWhenLow',
    label: 'Прятать УФ на Главной зимой (макс. УФ ≤ 2)',
    desc: 'Чтобы в пасмурные месяцы карточка не занимала место, а летом появлялась сама',
  },
  {
    key: 'enableGeolocation',
    label: 'Кнопка «Найти меня» (геолокация)',
    desc: 'По умолчанию выключено — не запрашивает координаты без твоего желания',
  },
];

export const SettingsView: React.FC<SettingsViewProps> = ({ settings, onUpdate }) => {
  const toggle = (key: keyof ModuleToggles) => {
    onUpdate({
      ...settings,
      toggles: {
        ...settings.toggles,
        [key]: !settings.toggles[key],
      },
    });
  };

  const renderToggleGroup = (title: string, subtitle: string, rows: ToggleRowSpec[]) => (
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
            <label key={row.key} className="settings-row">
              <div className="settings-row-text">
                <span className="settings-row-label">{row.label}</span>
                <span className="settings-row-desc">{row.desc}</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                className={`switch ${checked ? 'is-on' : ''}`}
                onClick={() => toggle(row.key)}
              >
                <span className="switch-thumb" />
              </button>
            </label>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="view-stack">
      <section className="card section-card">
        <div className="section-header">
          <div>
            <h2>Внешний вид и единицы</h2>
            <p className="section-sub">Настройки сохраняются локально; выключенные модули не дёргают лишние API</p>
          </div>
          <button
            type="button"
            className="chip-btn"
            onClick={() => onUpdate(DEFAULT_SETTINGS)}
          >
            <RotateCcw size={14} />
            <span>Сбросить</span>
          </button>
        </div>

        <div className="settings-segmented-grid">
          <div className="seg-group">
            <span className="seg-label">Тема</span>
            <div className="seg-control">
              {([['dark', 'Тёмная'], ['light', 'Светлая']] as Array<[ThemeMode, string]>).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  className={`seg-btn ${settings.theme === val ? 'is-active' : ''}`}
                  onClick={() => onUpdate({ ...settings, theme: val })}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label">Температура</span>
            <div className="seg-control">
              {([['c', '°C'], ['f', '°F']] as Array<[TempUnit, string]>).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  className={`seg-btn ${settings.tempUnit === val ? 'is-active' : ''}`}
                  onClick={() => onUpdate({ ...settings, tempUnit: val })}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="seg-group">
            <span className="seg-label">Ветер</span>
            <div className="seg-control">
              {([['ms', 'м/с'], ['kmh', 'км/ч']] as Array<[WindUnit, string]>).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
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
              {([['mmhg', 'мм рт. ст.'], ['hpa', 'гПа']] as Array<[PressureUnit, string]>).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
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
      {renderToggleGroup('Слои на карте', 'Выбирай, какие погодные слои показывать в разделе «Карта»', MAP_LAYER_TOGGLES)}
      {renderToggleGroup('Блоки на Главной', 'Собери свой главный экран', HOME_TOGGLES)}
      {renderToggleGroup('Метрики и колонки', 'Действует сразу везде: в таблицах, карточках и hover-поповере', METRIC_TOGGLES)}
      {renderToggleGroup('Дополнительно', 'Сезонное поведение и необязательные фичи', EXTRA_TOGGLES)}
    </div>
  );
};
