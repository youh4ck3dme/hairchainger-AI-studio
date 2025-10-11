const CACHE_NAME = 'papi-hair-design-v3'; // Incremented version
const APP_SHELL_URLS = [
  '/',
  'index.html',
  'manifest.json',
  'assets/logo.webp',
  // Key assets for the initial view
  'assets/robert-papacun-portrait.jpg',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap'
];

self.addEventListener('install', event => {
  console.log('[Service Worker] Install');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Caching app shell');
      // Use addAll with a catch to prevent install failure if one resource fails
      return cache.addAll(APP_SHELL_URLS).catch(err => {
        console.error('[Service Worker] App shell caching failed:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  console.log('[Service Worker] Activate');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Network first strategy for navigation requests (e.g., index.html)
const networkFirst = async (request) => {
  try {
    const networkResponse = await fetch(request);
    // If we get a valid response, cache it and return it
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    // If the network fails, try to serve from cache
    console.log('[Service Worker] Network request failed, trying cache.', request.url);
    const cachedResponse = await caches.match(request);
    return cachedResponse || Response.error();
  }
};

// Cache first strategy for other requests (assets, scripts, styles)
const cacheFirst = async (request) => {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }
  // If not in cache, fetch from network, then cache and return
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.error('[Service Worker] Fetch failed:', request.url, error);
    // Return a generic error response for failed fetches.
    return new Response(null, { status: 500, statusText: "Service Worker fetch failed" });
  }
};


self.addEventListener('fetch', event => {
  // Only handle GET requests
  if (event.request.method !== 'GET') {
    return;
  }
  
  const requestUrl = new URL(event.request.url);

  // Use network-first for the main HTML document to get updates
  if (event.request.mode === 'navigate' || requestUrl.pathname === '/') {
    event.respondWith(networkFirst(event.request));
    return;
  }

  // Use cache-first for everything else
  event.respondWith(cacheFirst(event.request));
});