# Weatherly

A minimalist, modular weather app powered by open data from **Open-Meteo** and vector maps from **OpenFreeMap**.

- **Web / PWA:** [offmindframes.github.io/weatherly](https://offmindframes.github.io/weatherly/) — runs directly in the browser and can be installed as a PWA.
- **Native apps:** **Windows, Linux, macOS, and Android** (built with Tauri 2) — download from [GitHub Releases](https://github.com/offmindframes/weatherly/releases).

## Features

- **Current weather & hourly forecast** — temperature, feels-like, precipitation, wind, pressure, humidity, cloud cover, dew point, sunrise/sunset.
- **10-day & 30-day forecasts** — detailed breakdown by time of day, temperature chart, and 10-year climate averages from Open-Meteo Archive (ERA5).
- **Interactive weather map** — precipitation, temperature, wind (with particle animation), pressure (with isobars), and snow depth layers built on MapLibre GL and `@openmeteo/weather-map-layer`.
- **Optional modules (configurable in settings)** — UV index, air quality (AQI), and water temperature (Open-Meteo Marine).
- **City search & favorites** — persistent preferences, measurement units (`°C/°F`, `m/s` / `km/h`, `mmHg` / `hPa`), and light/dark theme.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, `vite-plugin-pwa`, MapLibre GL, Lucide Icons
- **Desktop:** Tauri 2 (Rust)
- **Data & Maps:** [Open-Meteo](https://open-meteo.com/) (Forecast, Geocoding, Air Quality, Marine, Archive, Spatial `.om`) and [OpenFreeMap](https://openfreemap.org/)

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
