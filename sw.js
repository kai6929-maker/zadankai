// 最小的 service worker：只為了讓 Android 可以「安裝」，不做任何快取
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
