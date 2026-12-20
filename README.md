# Weatherly

Минималистичное модульное погодное приложение (Web / PWA + Desktop на Tauri 2) на базе открытых данных **Open-Meteo** и векторных карт **OpenFreeMap**.

## Возможности

- **Текущая погода и почасовой прогноз** — температура, ощущаемая, осадки, ветер, давление, влажность, облачность, точка росы, восход/закат.
- **Прогноз на 10 дней и на 30 дней** — детальная разбивка по частям суток, график температур и 10-летние климатические средние из Open-Meteo Archive (ERA5).
- **Интерактивная карта погоды** — слои осадков, температуры, ветра (с анимацией частиц), давления (с изобарами) и глубины снега на базе MapLibre GL и `@openmeteo/weather-map-layer`.
- **Дополнительные модули (настраиваются в параметрах)** — УФ-индекс, качество воздуха (AQI), температура воды (Open-Meteo Marine).
- **Поиск городов и избранное** — сохранение настроек, единиц измерения (`°C/°F`, `м/с` / `км/ч`, `мм рт. ст.` / `гПа`) и светлой/тёмной темы.

## Стек

- **Frontend:** React 19, TypeScript, Vite 8, `vite-plugin-pwa`, MapLibre GL, Lucide Icons
- **Desktop:** Tauri 2 (Rust)
- **Данные и карты:** [Open-Meteo](https://open-meteo.com/) (Forecast, Geocoding, Air Quality, Marine, Archive, Spatial `.om`) и [OpenFreeMap](https://openfreemap.org/)

## Запуск

### Веб-версия (dev)

```bash
npm install
npm run dev
```

### Сборка фронтенда

```bash
npm run build
```

### Десктоп (Tauri)

```bash
# Dev-режим
npm run tauri dev

# Релизная сборка бинарника
npm run tauri build -- --no-bundle
```

Собранный бинарник появится в `src-tauri/target/release/weatherly`.

## Лицензия

Код распространяется под лицензией [GNU GPL v2.0](LICENSE) (включая зависимость `@openmeteo/weather-map-layer` под `GPL-2.0-only`).

Погодные данные предоставляются [Open-Meteo](https://open-meteo.com/) по лицензии CC BY 4.0 (бесплатный API предназначен для некоммерческого использования). Картографические данные — [OpenFreeMap](https://openfreemap.org/) / © OpenStreetMap contributors (ODbL).
