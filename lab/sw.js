/* Sentriq Design Lab (test build) — service worker for lab/ only.
 * Network first, so every new test build shows up on the next open; the last copy is kept
 * for offline use. Its caches are named sentriq-lab-*, so it never touches the live app's
 * adena-jsa-* caches, and the live service worker never deletes these.
 */
var CACHE_NAME = 'sentriq-lab-v1';
var FILES = ['./sentriq-jsa.html', './manifest.json', '../icons/icon-192.png', '../icons/icon-512.png', '../icons/apple-touch-icon.png'];

self.addEventListener('install', function(event){
  event.waitUntil(caches.open(CACHE_NAME).then(function(cache){
    return cache.addAll(FILES.map(function(u){ return new Request(u, {cache:'reload'}); }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(event){
  event.waitUntil(caches.keys().then(function(names){
    return Promise.all(names.filter(function(n){ return n.indexOf('sentriq-lab-') === 0 && n !== CACHE_NAME; })
      .map(function(n){ return caches.delete(n); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener('fetch', function(event){
  if(event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if(url.origin !== location.origin) return;
  event.respondWith(
    fetch(event.request, {cache:'no-cache'}).then(function(resp){
      if(resp && resp.status === 200 && resp.type === 'basic'){
        var copy = resp.clone();
        caches.open(CACHE_NAME).then(function(c){ c.put(event.request, copy); });
      }
      return resp;
    }).catch(function(){
      return caches.match(event.request, {ignoreSearch:true}).then(function(hit){
        return hit || new Response('Offline — not cached yet', {status:503});
      });
    })
  );
});
