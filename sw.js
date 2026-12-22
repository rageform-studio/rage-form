var C='rageform-v1',F=['./','manifest.json','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(function(n){if(n.ok){var k=n.clone();caches.open(C).then(function(c){c.put(r,k)})}return n}).catch(function(){return caches.match(r,{ignoreSearch:true})}))});
