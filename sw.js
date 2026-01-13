// Service Worker for Masjid MNSA PWA
const CACHE_NAME = 'masjid-mnsa-v1.0.0';
const RUNTIME_CACHE = 'masjid-mnsa-runtime-v1.0.0';

// Assets to cache on install
const STATIC_CACHE_URLS = [
  '/',
  '/index.html',
  '/about.html',
  '/prayer-times.html',
  '/events.html',
  '/gallery.html',
  '/blog.html',
  '/contact.html',
  '/donate.html',
  '/css/style.css',
  '/css/pages.css',
  '/js/main.js',
  '/js/prayer-times.js',
  '/js/prayer-times-page.js',
  '/js/events.js',
  '/js/donate.js',
  '/js/contact.js',
  '/js/gallery.js',
  '/js/blog.js',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('[Service Worker] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Caching static assets');
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('[Service Worker] Activating...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((cacheName) => {
            return cacheName !== CACHE_NAME && cacheName !== RUNTIME_CACHE;
          })
          .map((cacheName) => {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          })
      );
    })
    .then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    // Allow API calls to pass through
    if (url.hostname === 'api.aladhan.com') {
      return;
    }
    return;
  }

  // Strategy: Cache First for static assets, Network First for HTML
  if (request.method === 'GET') {
    if (request.destination === 'document' || url.pathname.endsWith('.html')) {
      // Network First for HTML pages
      event.respondWith(
        fetch(request)
          .then((response) => {
            if (response.ok) {
              const responseClone = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => {
                cache.put(request, responseClone);
              });
            }
            return response;
          })
          .catch(() => {
            return caches.match(request).then((cachedResponse) => {
              if (cachedResponse) {
                return cachedResponse;
              }
              // Fallback to index.html for navigation requests
              if (request.mode === 'navigate') {
                return caches.match('/index.html');
              }
            });
          })
      );
    } else {
      // Cache First for static assets (CSS, JS, images)
      event.respondWith(
        caches.match(request)
          .then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            return fetch(request).then((response) => {
              if (response.ok) {
                const responseClone = response.clone();
                caches.open(RUNTIME_CACHE).then((cache) => {
                  cache.put(request, responseClone);
                });
              }
              return response;
            });
          })
      );
    }
  }
});

// Background sync for offline form submissions (future enhancement)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-forms') {
    event.waitUntil(syncForms());
  }
});

async function syncForms() {
  // Implementation for syncing forms when back online
  console.log('[Service Worker] Syncing forms...');
}

// Push notifications (future enhancement)
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New update from Masjid MNSA',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-96x96.png',
    vibrate: [200, 100, 200],
    tag: 'masjid-notification',
    requireInteraction: false
  };

  event.waitUntil(
    self.registration.showNotification('Masjid MNSA', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/')
  );
});
