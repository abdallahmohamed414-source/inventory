/* Service worker: بيخلي التطبيق يتثبت ويفتح بسرعة، وبيجيب أحدث نسخة من النت الأول. مابيلمسش طلبات الـ API أبدًا. */
importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); // الإشعارات (OneSignal)
const CACHE = 'dream-inv-v3';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // الـ API (script.google.com) والـ CDN بره الكاش
  e.respondWith(
    fetch(r).then(res => {
      if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
