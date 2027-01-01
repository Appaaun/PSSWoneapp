/**
 * PSSW One App — Service Worker
 * Enables native PWA installation and offline support for core shell & offline calculators
 */
const CACHE_NAME = 'pssw-oneapp-v22';

const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './config.js',
  './manifest.json',
  './assets/pssw-mark.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/dev-avatar.jpg',
  './assets/support-qr.png',
  './assets/pssw-hospital-splash.jpg',
  './modules/news-board/index.html',
  './modules/drug-info-ai/index.html',
  './modules/iv-fluid-calc/index.html',
  './modules/rx-rush/index.html',
  './modules/phenytoin-tdm/index.html',
  './modules/valproate-tdm/index.html',
  './modules/pssw-injection-had/index.html',
  './modules/pssw-injection-had/app.js',
  './modules/pssw-injection-had/drugs.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Always check network bypassing HTTP disk cache so deployments show up immediately
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
