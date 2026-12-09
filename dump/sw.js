// 運行管理 入口ページ用。Android・Windows で「アプリとして追加」を出すための最小限の部品。
// 中身は保存せず、そのまま通信します。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request));
});
