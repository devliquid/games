// Fresh from the site when there is a connection, from the last visit when there is none.
const K = 'one-more-thread', L = ['./', 'app.js', 'style.css', 'atkinson.woff2', 'icon.png', 'app.webmanifest', 'licenses.txt'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(K).then(c => c.addAll(L))); }); addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return; e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const q = r.clone(); caches.open(K).then(c => c.put(e.request, q)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error()))); });
