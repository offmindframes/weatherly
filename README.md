# Weatherly

A minimalist, modular weather app powered by open data from **Open-Meteo** and vector maps from **OpenFreeMap**.

- **Web / PWA:** [offmindframes.github.io/weatherly](https://offmindframes.github.io/weatherly/) — runs directly in the browser and can be installed as a PWA.
- **Native apps:** **Windows, Linux, macOS, and Android** (built with Tauri 2) — download from [GitHub Releases](https://github.com/offmindframes/weatherly/releases).

## Screenshots

![Weatherly — Desktop Home (Light theme)](docs/screenshots/desktop-home.jpg)

![Weatherly — Interactive Precipitation Map](docs/screenshots/desktop-map.jpg)

<p align="center">
  <img src="docs/screenshots/mobile-home.jpg" width="34%" alt="Weatherly — Mobile Home (Dark theme)" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-uv.jpg" width="34%" alt="Weatherly — Mobile UV Index (Dark theme)" />
</p>

## Features

- **Current weather & hourly forecast** — dynamic sky canvas matching current conditions and time of day, feels-like, precipitation, wind, pressure, humidity, cloud cover, dew point, sunrise/sunset, and lunar phase.
- **16-day & 30-day forecasts** — 10-day temperature spline chart, 16-day detailed breakdown by time of day, and a 30-day calendar combining forecasts with 10-year climate averages from Open-Meteo Archive (ERA5).
- **Interactive weather map** — precipitation, temperature, wind (with particle animation), pressure (with isobars), and snow depth layers built on MapLibre GL and `@openmeteo/weather-map-layer`.
- **18 languages (i18n)** — automatic system language detection, in-app language picker, localized weather/UV/lunar labels, localized OpenFreeMap basemap labels, and automatic saved-city re-localization (`en`, `ru`, `de`, `fr`, `es`, `it`, `pt`, `pl`, `tr`, `zh-CN`, `zh-TW`, `ja`, `ko`, `vi`, `th`, `id`, `hi`, `bn`).
- **Location, search & favorites** — geolocation with reverse geocoding (OSM Nominatim + BigDataCloud fallback) including district names, city search with Nominatim fallback, live temperatures in favorites, and offline cache support.
- **Desktop & mobile ready** — responsive mobile layout, swipeable day details, pull-to-refresh, light/dark themes, and configurable modules (UV index, air quality / AQI, water temperature) and units (`°C/°F`, `m/s` / `km/h`, `mmHg` / `hPa`).

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, `vite-plugin-pwa`, MapLibre GL, Lucide Icons
- **Desktop & Mobile:** Tauri 2 (Rust)
- **Data & Maps:** [Open-Meteo](https://open-meteo.com/) (Forecast, Geocoding, Air Quality, Marine, Archive, Spatial `.om`), [OpenFreeMap](https://openfreemap.org/), [OSM Nominatim](https://nominatim.openstreetmap.org/), and BigDataCloud

## Getting Started

### Web (dev)

```bash
npm install
npm run dev
```

### Frontend build

```bash
npm run build
```

### Desktop (Tauri)

```bash
# Dev mode
npm run tauri dev

# Release binary build
npm run tauri build -- --no-bundle
```

The compiled binary will be placed in `src-tauri/target/release/weatherly`.

## License

This project is licensed under [GNU GPL v2.0](LICENSE) (including the `@openmeteo/weather-map-layer` dependency under `GPL-2.0-only`).

Weather data is provided by [Open-Meteo](https://open-meteo.com/) under CC BY 4.0 (the free API is for non-commercial use). Map data is provided by [OpenFreeMap](https://openfreemap.org/) / © OpenStreetMap contributors (ODbL).
