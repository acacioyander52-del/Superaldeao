// Service worker simples: tenta a rede primeiro e usa o cache se estiver offline.
var CACHE = "super-aldeao-v1";
self.addEventListener("install", function(e){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(function(res){
      var copy = res.clone();
      caches.open(CACHE).then(function(c){ c.put(req, copy) });
      return res;
    }).catch(function(){ return caches.match(req).then(function(r){ return r || caches.match("./index.html") }) })
  );
});
