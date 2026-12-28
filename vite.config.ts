import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'icons/weatherly.svg', 'icons/icon-32.png', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Weatherly',
        short_name: 'Weatherly',
        description: 'Minimalist open-source weather app with interactive Open-Meteo radar maps, 16/30-day forecasts, and UV index',
        theme_color: '#171734',
        background_color: '#171734',
        display: 'standalone',
        lang: 'en',
        start_url: './',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'icons/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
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
              plugins: [
                {
                  cacheWillUpdate: async ({ response }) => {
                    if (!response || response.status !== 200) {
                      return null;
                    }
                    const headers = new Headers(response.headers);
                    headers.delete('content-encoding');
                    headers.delete('content-length');
                    const cachedAt = Date.now();
                    // CORS can hide Date. Workbox needs it to enforce maxAgeSeconds on every read.
                    if (!headers.has('date')) {
                      headers.set('date', new Date(cachedAt).toUTCString());
                    }
                    headers.set('X-Weatherly-Cached-At', String(cachedAt));
                    return new Response(response.body, {
                      status: response.status,
                      statusText: response.statusText,
                      headers,
                    });
                  },
                  cachedResponseWillBeUsed: async ({ cachedResponse }) => {
                    if (!cachedResponse) {
                      return null;
                    }
                    const headers = new Headers(cachedResponse.headers);
                    headers.delete('content-encoding');
                    headers.delete('content-length');
                    headers.set('X-Weatherly-From-Cache', '1');
                    return new Response(cachedResponse.body, {
                      status: cachedResponse.status,
                      statusText: cachedResponse.statusText,
                      headers,
                    });
                  },
                },
              ],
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
