import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',

      // 👇 these two lines tell VitePWA to use your custom Service Worker
      srcDir: 'public',
      filename: 'sw.js',

      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ico}']
      },

      manifest: {
        name: 'Offline Storefront',
        short_name: 'Storefront',
        start_url: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0ea5e9',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],

  server: { port: 5173 }
})
