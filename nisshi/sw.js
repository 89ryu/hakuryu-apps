// 安全日誌（入口ページ）用のサービスワーカー。
// Android・パソコンのChrome/Edgeで「ホーム画面に追加（インストール）」のボタンを出せるようにするためのもの。
// 中身は通常どおりネットから読み込むだけで、何も保存しません。
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request));
});
