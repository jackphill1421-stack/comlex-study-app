import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves the app from /comlex-study-app/ (set by the Pages workflow);
// everywhere else (local dev, Netlify) it lives at the site root.
const base = process.env.PAGES_BASE || '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/apple-touch-icon.png'],
      manifest: {
        name: 'COMLEX L1 Study',
        short_name: 'L1 Study',
        description: 'Board-focused review of WCUCOM lectures for COMLEX Level 1',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App code and every lecture block are precached so quizzes work offline.
        globPatterns: ['**/*.{js,css,html,png,svg}'],
        // Slide images are cached the first time they are viewed instead of all up front,
        // so the install stays small as the library grows.
        runtimeCaching: [
          {
            // A RegExp (not a function): the service worker is generated as text, so it can't
            // see the `base` variable at runtime.
            urlPattern: new RegExp(`^https?://[^/]+${base}slides/`),
            handler: 'CacheFirst',
            options: {
              // v2: never store anything but a real image, so an error page served while the
              // host is down can't get cached in place of a slide for a year.
              cacheName: 'slide-images-v2',
              cacheableResponse: { statuses: [200] },
              expiration: { maxEntries: 4000, maxAgeSeconds: 60 * 60 * 24 * 365 },
              plugins: [
                {
                  // Retry adds ?r=N to force a fresh request; store every copy under the plain URL.
                  cacheKeyWillBeUsed: async ({ request }) => {
                    const url = new URL(request.url)
                    url.search = ''
                    return url.href
                  },
                  cacheWillUpdate: async ({ response }) =>
                    response && response.ok && (response.headers.get('content-type') || '').startsWith('image/')
                      ? response
                      : null,
                },
              ],
            },
          },
        ],
        navigateFallback: `${base}index.html`,
        // Never answer a /slides/ request with the app page.
        navigateFallbackDenylist: [new RegExp(`^${base}slides/`)],
        importScripts: ['sw-cleanup.js'],
      },
    }),
  ],
})
