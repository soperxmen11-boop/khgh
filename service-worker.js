const CACHE='kids-pro-full-en-bg-voices-v1';
const ASSETS=['./','./index.html','./styles.css','./game.js','./manifest.webmanifest','./icons/logo.png',
'./audio/bg_menu.wav','./audio/bg_game.wav','./audio/click.wav','./audio/yay.wav','./audio/coin.wav','./audio/switch.wav','./audio/error.wav'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE&&caches.delete(k))))) });
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))) });
