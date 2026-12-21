import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'icons/weatherly.svg', 'icons/icon-32.png'],
      manifest: {
        name: 'Weatherly — Погода',
        short_name: 'Weatherly',
        description: 'Минималистичная погода с картами Open-Meteo, графиками на 10 и 30 дней и УФ-индексом',
        theme_color: '#0f1218',
        background_color: '#0f1218',
        display: 'standalone',
        lang: 'ru',
        start_url: './',
        icons: [
          {
            src: 'icons/weatherly.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,mjs,css,html,svg,png,wasm}'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ url, request }) =>
              /^https:\/\/(api|air-quality-api|marine-api|archive-api|geocoding-api)\.open-meteo\.com\//.test(
                url.href
              ) &&
              request.cache !== 'no-store' &&
              request.cache !== 'reload',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'open-meteo-api',
              expiration: { maxEntries: 60, maxAgeSeconds: 30 * 60 },
              networkTimeoutSeconds: 6,
            },
          },
        ],
      },
    }),
  ],
  optimizeDeps: {
    exclude: ['@openmeteo/weather-map-layer'],
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    target: 'es2022',
  },
});
