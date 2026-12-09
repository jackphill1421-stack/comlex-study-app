// Loaded by the generated service worker (see vite.config.js importScripts).
// Removes the original slide-image cache, which could hold an HTML page saved in place of a slide.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.delete('slide-images'))
})
