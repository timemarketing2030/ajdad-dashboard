// الداشبورد القديم اتنقل للمنصة: بنمسح نسخته المتخزنة ونلغي الـ service worker (الكاش مشترك في الدومين، فبنمسح بتاعه هو بس).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('ajdad-v1').then(() => self.registration.unregister())));
