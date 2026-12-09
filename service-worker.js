/* Store 3331 Tourist Companion — offline shell and approved static app assets. */
const VERSION = 'v2.6.0-phase1b-global-hierarchy-46';
const SHELL_CACHE = `store3331-shell-${VERSION}`;
const RUNTIME_CACHE = `store3331-runtime-${VERSION}`;
const META_CACHE = `store3331-meta-${VERSION}`;
const CACHE_NAMES = [SHELL_CACHE, RUNTIME_CACHE, META_CACHE];
const BASE = self.registration.scope;
const META_URL = new URL('__store3331_offline_meta__/status.json', BASE).href;
let preparePromise = null;

function scopedPath(path) {
  if (typeof path !== 'string' || !path || path.startsWith('/') || path.includes('..') || /^[a-z]+:/i.test(path)) return null;
  return new URL(path, BASE).href;
}
async function getMeta() {
  const cache = await caches.open(META_CACHE);
  const response = await cache.match(META_URL);
  if (!response) return {};
  try { return await response.json(); } catch { return {}; }
}
async function saveMeta(meta) {
  const cache = await caches.open(META_CACHE);
  await cache.put(META_URL, new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } }));
}
async function cleanOldCachesIfComplete(meta = null) {
  const status = meta || await getMeta();
  if (!status.lastSavedAt || status.failed?.length) return;
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name.startsWith('store3331-') && !CACHE_NAMES.includes(name)).map((name) => caches.delete(name)));
}
async function notifyAll(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const client of clients) client.postMessage(message);
}
async function responseBytes(response) {
  const declared = Number(response?.headers?.get('content-length'));
  if (Number.isFinite(declared) && declared >= 0) return declared;
  if (!response) return 0;
  try { return (await response.clone().arrayBuffer()).byteLength; } catch { return 0; }
}
async function respondWithAudioRange(request) {
  const headers = new Headers(request.headers);
  const range = headers.get('range');
  headers.delete('range');
  const fullRequest = new Request(request, { headers });
  let response = await caches.match(fullRequest, { ignoreSearch: true });
  if (!response) {
    try {
      response = await fetch(fullRequest);
      if (response.ok && response.type !== 'opaque') {
        const runtime = await caches.open(RUNTIME_CACHE);
        runtime.put(fullRequest, response.clone()).catch(() => {});
      }
    } catch {
      response = await caches.match(fullRequest, { ignoreSearch: true });
      if (!response) return Response.error();
    }
  }
  const body = await response.arrayBuffer();
  const total = body.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range || '');
  if (!match || total === 0 || (!match[1] && !match[2])) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  let start = match[1] ? Number(match[1]) : Math.max(0, total - Number(match[2]));
  let end = match[2] && match[1] ? Number(match[2]) : total - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= total || end < start) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
  }
  end = Math.min(end, total - 1);
  const rangeHeaders = new Headers(response.headers);
  rangeHeaders.delete('content-encoding');
  rangeHeaders.delete('content-length');
  rangeHeaders.delete('content-range');
  rangeHeaders.set('Accept-Ranges', 'bytes');
  rangeHeaders.set('Content-Range', `bytes ${start}-${end}/${total}`);
  rangeHeaders.set('Content-Length', String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: rangeHeaders });
}
async function cacheBytes(cacheName) {
  const cache = await caches.open(cacheName);
  const requests = await cache.keys();
  let bytes = 0;
  for (const request of requests) {
    const response = await cache.match(request);
    const length = Number(response?.headers.get('content-length'));
    if (Number.isFinite(length) && length >= 0) bytes += length;
    else bytes += await responseBytes(response);
  }
  return bytes;
}
async function readAssetList() {
  const url = new URL('offline-assets.json', BASE);
  const cache = await caches.open(SHELL_CACHE);
  let response = null;
  try {
    const networkResponse = await fetch(url, { cache: 'no-store' });
    if (networkResponse.ok) {
      response = networkResponse.clone();
      await cache.put(url.href, networkResponse.clone());
    }
  } catch { /* Use the previously cached manifest when refreshing offline. */ }
  if (!response) response = await cache.match(url.href);
  if (!response?.ok) throw new Error('Offline asset list unavailable; reconnect and retry.');
  const manifest = await response.json();
  if (manifest.version !== VERSION || !Array.isArray(manifest.files)) throw new Error('Offline asset list version mismatch');
  const urls = manifest.files.map(scopedPath).filter(Boolean);
  if (!urls.length || urls.length !== manifest.files.length) throw new Error('Offline asset list contains invalid paths');
  return { manifest, urls };
}
async function precacheOfflineAssets() {
  if (preparePromise) return preparePromise;
  preparePromise = (async () => {
    const { manifest, urls } = await readAssetList();
    const cache = await caches.open(SHELL_CACHE);
    let completed = 0;
    let bytes = 0;
    const failed = [];
    const batchSize = 12;
    for (let start = 0; start < urls.length; start += batchSize) {
      const batch = urls.slice(start, start + batchSize);
      const outcomes = await Promise.all(batch.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (existing) return { ok: true, bytes: await responseBytes(existing) };
          const response = await fetch(url, { cache: 'reload' });
          if (!response.ok || response.type === 'opaque') throw new Error(`HTTP ${response.status}`);
          const length = await responseBytes(response);
          await cache.put(url, response.clone());
          return { ok: true, bytes: length };
        } catch (error) { return { ok: false, error: String(error?.message || error), url }; }
      }));
      for (const outcome of outcomes) {
        completed += 1;
        if (outcome.ok) bytes += outcome.bytes || 0;
        else failed.push({ url: outcome.url, reason: outcome.error });
      }
      await notifyAll({ type: 'OFFLINE_PROGRESS', completed, total: urls.length, bytes });
    }
    const indexUrl = new URL('index.html', BASE).href;
    const indexCached = await cache.match(indexUrl) || await cache.match(new URL('', BASE).href);
    if (!indexCached) throw new Error('The main app shell could not be saved. Reconnect and retry.');
    const lastSavedAt = Date.now();
    const meta = { version: VERSION, lastSavedAt, cachedCount: urls.length - failed.length, totalCount: urls.length, failed, bytes, generatedAt: manifest.generatedAt };
    await saveMeta(meta);
    await cleanOldCachesIfComplete(meta);
    const result = { type: 'OFFLINE_READY', ...meta };
    await notifyAll(result);
    return result;
  })().finally(() => { preparePromise = null; });
  return preparePromise;
}
async function sendStatus(client) {
  const meta = await getMeta();
  const cache = await caches.open(SHELL_CACHE);
  const keys = await cache.keys();
  const bytes = meta.bytes || await cacheBytes(SHELL_CACHE);
  client.postMessage({
    type: 'OFFLINE_STATUS',
    ready: Boolean(meta.lastSavedAt && !meta.failed?.length && Number(meta.cachedCount) === Number(meta.totalCount) && await cache.match(new URL('index.html', BASE).href)),
    lastSavedAt: meta.lastSavedAt || null,
    cachedCount: meta.cachedCount ?? keys.length,
    totalCount: meta.totalCount ?? keys.length,
    bytes,
    partial: Boolean(meta.failed?.length),
    failedCount: meta.failed?.length || 0,
    version: VERSION
  });
}
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const critical = ['index.html', 'manifest.webmanifest', 'offline-assets.json', 'styles.css', 'cashier-handoff.css', 'offline-companion.css', 'offline-companion.js', 'accessibility.css', 'accessibility-settings.js', 'translation-feedback.css', 'translation-feedback.js', 'tourist-mode.css', 'tourist-mode.js', 'tourist-journey.css', 'tourist-journey.js', 'tourist-journey-engine.js', 'tourist-journey-copy.js', 'global-companion.css', 'global-companion.js', 'global-companion-engine.js', 'global-companion-copy.js', 'guide-me.css', 'phase1b-global-hierarchy.css', 'cinematic-design-tokens.css', 'cinematic-theme-registry.mjs', 'cinematic-language-entry.css', 'cinematic-language-entry.js', 'guide-me.js', 'guide-me-engine.js', 'guide-me-copy.js', 'home-hero-phrases.mjs', 'smart-discovery-engine.js', 'smart-discovery-copy.js', 'visual-shopping-engine.js', 'visual-shopping-copy.js', 'language-entry-v4.css', 'language-entry.js', 'language-entry-copy.js', 'app.js', 'quick-pick-engine.js', 'quick-pick-copy.js', 'data.js', 'currency.js', 'store-config.json', 'internal-barcode.js', 'customer-handoff-code.js', 'assets/logos/7meals.webp', 'assets/logos/7savers.webp', 'assets/vendor/bwip-js/bwip-js-min.js'];
    critical.push('ambient-player.js', 'ambient-playlist.js', 'locale-experience-copy.js', 'multilingual-art-direction.css');
    const criticalAssets = [...critical, 'cashier-handoff-copy.js'].map((path) => {
      const versionedPath = path === 'app.js'
        ? 'app.js?v=v260-ar-fr-translation-2'
        : path === 'styles.css'
          ? 'styles.css?v=v260-home-flow-1'
          : path === 'offline-companion.js'
            ? 'offline-companion.js?v=v260-ar-fr-translation-2'
            : path === 'data.js'
              ? 'data.js?v=v260-ar-fr-catalog-copy-1'
              : path === 'quick-pick-copy.js'
                ? 'quick-pick-copy.js?v=v260-ar-fr-quick-pick-1'
                : path === 'accessibility-settings.js'
                  ? 'accessibility-settings.js?v=v260-ar-fr-a11y-1'
            : path === 'language-entry.js'
              ? 'language-entry.js?v=v260-language-entry-4'
              : path === 'language-entry-copy.js'
                ? 'language-entry-copy.js?v=v260-language-entry-3'
                : path === 'global-companion.js'
                  ? 'global-companion.js?v=v242-locale-accessibility-4'
                  : path === 'global-companion-copy.js'
                    ? 'global-companion-copy.js?v=v20-language-themes-3'
                    : path === 'multilingual-art-direction.css'
                      ? 'multilingual-art-direction.css?v=v170-local-soul-4'
                      : path === 'cashier-handoff-copy.js'
                        ? 'cashier-handoff-copy.js?v=v260-customer-selection-qr-copy-2'
                        : path === 'language-entry-v4.css'
                          ? 'language-entry-v4.css?v=v260-compact-entry-4'
                          : path === 'cinematic-language-entry.css'
                            ? 'cinematic-language-entry.css?v=c3-language-gateway-1'
                            : path === 'cinematic-language-entry.js'
                              ? 'cinematic-language-entry.js?v=c3-language-gateway-1'
                              : path === 'cinematic-design-tokens.css'
                                ? 'cinematic-design-tokens.css?v=cinematic-foundation-c0-c2-1'
                                : path === 'tourist-journey.js'
                                  ? 'tourist-journey.js?v=v260-customer-journey-1'
                                  : path === 'tourist-journey-copy.js'
                                    ? 'tourist-journey-copy.js?v=v260-customer-journey-copy-1'
                                : path;
      return new URL(versionedPath, BASE).href;
    });
    await cache.addAll(criticalAssets.map((url) => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await cleanOldCachesIfComplete();
    await self.clients.claim();
    await notifyAll({ type: 'OFFLINE_WORKER_ACTIVE', version: VERSION });
  })());
});
self.addEventListener('message', (event) => {
  const client = event.source;
  const type = event.data?.type;
  if (type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  if (type === 'GET_OFFLINE_STATUS' && client) event.waitUntil(sendStatus(client));
  if (type === 'PREPARE_OFFLINE') {
    event.waitUntil(precacheOfflineAssets().catch(async (error) => {
      await notifyAll({ type: 'OFFLINE_ERROR', message: String(error?.message || error) });
    }));
  }
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Never cache external FX calls or third-party endpoints.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(RUNTIME_CACHE);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        const shell = await caches.open(SHELL_CACHE);
        const currentShell = await shell.match(new URL('index.html', BASE).href);
        if (currentShell) return currentShell;
        const cached = await caches.match(request, { ignoreSearch: true });
        return cached || Response.error();
      }
    })());
    return;
  }
  const extension = url.pathname.split('.').pop()?.toLowerCase();
  const isJson = extension === 'json' || extension === 'webmanifest';
  if (isJson) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque') {
          const cache = await caches.open(RUNTIME_CACHE);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch {
        const shell = await caches.open(SHELL_CACHE);
        const current = await shell.match(request, { ignoreSearch: true });
        if (current) return current;
        const runtime = await caches.open(RUNTIME_CACHE);
        const runtimeCached = await runtime.match(request, { ignoreSearch: true });
        if (runtimeCached) return runtimeCached;
        return (await caches.match(request, { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }
  if (/\.(?:ogg|opus)$/i.test(url.pathname) && request.headers?.get('range')) {
    event.respondWith(respondWithAudioRange(request));
    return;
  }
  if (/\.(?:css|js|mjs|png|jpe?g|webp|gif|svg|woff2?|ttf|otf|pdf|ogg|opus|wasm)$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const shell = await caches.open(SHELL_CACHE);
      const current = await shell.match(request, { ignoreSearch: true });
      if (current) return current;
      const runtime = await caches.open(RUNTIME_CACHE);
      const runtimeCached = await runtime.match(request, { ignoreSearch: true });
      if (runtimeCached) return runtimeCached;
      const previous = await caches.match(request, { ignoreSearch: true });
      if (previous) return previous;
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque') {
          const cache = await caches.open(RUNTIME_CACHE);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch { return Response.error(); }
    })());
  }
});
