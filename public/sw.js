/* Lets the app open without a connection.
   Online, everything still comes from the server, and the copy on the phone is renewed after each visit.
   A new file must be added to FILES, or it will be missing offline. */
const CACHE = 'ning';
const FILES = [
  './',
  'app.css',
  'app.js',
  'manifest.webmanifest',
  'icons/icon-180.png',
  'fonts/seed-250.woff2',
  'fonts/seed-400.woff2',
  'fonts/seed-700.woff2',
];
const WAIT = 3000; // how long a page may wait for the server before the copy opens, ms

const paths = new Set(FILES.map((f) => new URL(f, location).pathname));
const fromCopy = new Set(); // pages opened from the copy take their files from it too, so versions never mix

// all or nothing: if one file fails, the old copy stays whole
const save = async () =>
  (await caches.open(CACHE)).addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })));
const copy = async (path) => (await caches.open(CACHE)).match(path, { ignoreVary: true });
const late = () => new Promise((_, fail) => setTimeout(fail, WAIT));

async function page(e) {
  const kept = await copy('./');
  if (!kept) return fetch(e.request);
  try {
    const r = await Promise.race([fetch(e.request), late()]);
    if (r.status < 500) return r; // also a redirect to a login page
  } catch (_) {}
  fromCopy.add(e.resultingClientId);
  return kept;
}

async function file(e, path) {
  const kept = await copy(path);
  if (!kept) return fetch(e.request);
  if (fromCopy.has(e.clientId)) return kept;
  try {
    const r = await fetch(e.request);
    if (r.status < 500) return r;
  } catch (_) {}
  return kept;
}

addEventListener('install', (e) => {
  skipWaiting();
  e.waitUntil(save());
});
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
addEventListener('message', (e) => e.waitUntil(save().catch(() => {}))); // app.js asks once a page has loaded
addEventListener('fetch', (e) => {
  const { method, mode, url } = e.request, { origin, pathname } = new URL(url);
  if (method !== 'GET' || origin !== location.origin) return;
  if (mode === 'navigate') {
    if (pathname === '/' || pathname === '/index.html') e.respondWith(page(e));
  } else if (paths.has(pathname)) e.respondWith(file(e, pathname));
});
