const CACHE_NAME = 'pwa-multdiv-v1';
const ASSETS = ['/', '/index.html','/splash.html','/lesson.html','/practica.html','/evaluacion.html','/css/styles.css','/js/app.js','/js/db.js','/js/api.js','/js/quiz.js','/js/util.js','/data/preguntas.json','/img/icon-192.png','/img/icon-512.png','/img/splash.png','/manifest.json'];
self.addEventListener('install', evt => {evt.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));});
self.addEventListener('activate', evt => {evt.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));});
self.addEventListener('fetch', evt => {evt.respondWith(caches.match(evt.request).then(res => res || fetch(evt.request)));});