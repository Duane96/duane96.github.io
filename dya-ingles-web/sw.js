/* DyA Inglés se mudó a https://dya-ingles.pages.dev/ : este service worker borra la copia vieja y se retira. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (x) { }
    try { await self.registration.unregister(); } catch (x) { }
    try { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(c => c.navigate(c.url)); } catch (x) { }
  })());
});
