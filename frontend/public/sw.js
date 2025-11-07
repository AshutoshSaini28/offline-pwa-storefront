/* global self, clients */
importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js')

const { registerRoute } = workbox.routing
const { NetworkFirst, CacheFirst } = workbox.strategies
const { BackgroundSyncPlugin } = workbox.backgroundSync

// ✅ Background Sync plugin
const bgSyncPlugin = new BackgroundSyncPlugin('cartSyncQueue', {
  maxRetentionTime: 24 * 60, // retry for 24 hours
})

// ✅ Intercept /api/cart requests and queue if offline
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/cart'),
  new NetworkFirst({
    cacheName: 'cart-api-cache',
    plugins: [bgSyncPlugin],
  }),
  'POST'
)

// ✅ Cache static assets (app shell)
registerRoute(
  ({ request }) => request.destination === 'document' || request.destination === 'script' || request.destination === 'style',
  new CacheFirst({
    cacheName: 'app-shell',
  })
)

console.log('🛰 Service Worker with Background Sync registered!')
