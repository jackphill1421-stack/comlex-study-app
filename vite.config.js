import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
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
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App code and every lecture block are precached so quizzes work offline.
        globPatterns: ['**/*.{js,css,html,png,svg}'],
        // Slide images are cached the first time they are viewed instead of all up front,
        // so the install stays small as the library grows.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/slides/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'slide-images',
              expiration: { maxEntries: 2000, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
