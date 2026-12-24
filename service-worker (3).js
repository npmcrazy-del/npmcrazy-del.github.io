// Network first: online you always get the newest version on the first open;
// offline, or if the download takes more than 5 seconds, you get the saved version
// and the update finishes in the background for the next open.
const CACHE = 'netsim-v4';
const PAGE = './index.html';
const FILES = [PAGE, './manifest.json', './icon-192.png', './icon-512.png', './maskable-512.png'];
const WAIT_MS = 5000;    // longest wait for an update before opening the saved copy
const STALL_MS = 30000;  // drop a download after this long with no data

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('netsim-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Download the whole file. If canGiveUp, abort when no data arrives for STALL_MS.
async function download(url, canGiveUp) {
  const ctrl = new AbortController();
  let timer;
  const alive = () => {
    clearTimeout(timer);
    if (canGiveUp) timer = setTimeout(() => ctrl.abort(), STALL_MS);
  };
  try {
    alive();
    const res = await fetch(url, { cache: 'no-cache', signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const reader = res.body.getReader();
    const parts = [];
    for (;;) {
      alive();
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
    }
    const type = res.headers.get('Content-Type') || 'text/html; charset=utf-8';
    return new Response(new Blob(parts), { headers: { 'Content-Type': type } });
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === 'navigate' ? PAGE : req;

  const work = (async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key, { ignoreSearch: true });
    // the download keeps going even after we have answered with the saved copy
    const update = download(req.mode === 'navigate' ? PAGE : req.url, !!saved).then(async fresh => {
      await cache.put(key, fresh.clone()).catch(() => {});   // only a complete download replaces the saved copy
      return fresh;
    });
    const done = update.then(() => {}, () => {});
    if (!saved) return { response: update.catch(() => Response.error()), done };
    let timer;
    const deadline = new Promise(resolve => { timer = setTimeout(() => resolve(saved), WAIT_MS); });
    const response = Promise.race([update.catch(() => saved), deadline]).finally(() => clearTimeout(timer));
    return { response, done };
  })();

  e.respondWith(work.then(w => w.response));
  e.waitUntil(work.then(w => w.done));
});
