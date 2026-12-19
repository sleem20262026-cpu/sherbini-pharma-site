var V="v10";var FILES=["./","index.html","styles.css","app.js","media.js","data.json?v=1","kb.min.json?v=1","logo.webp","logo.png","manifest.webmanifest","version.json","config.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open("sherbini-"+V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=="sherbini-"+V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||/\/photos\//.test(e.request.url))return;
 e.respondWith(caches.match(e.request,{ignoreSearch:false}).then(function(r){return r||fetch(e.request).then(function(n){var c=n.clone();caches.open("sherbini-"+V).then(function(x){x.put(e.request,c)});return n})}))});
