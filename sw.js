var C="qareeb-v1";
var FILES=["./","./index.html","./manifest.webmanifest"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET")return;
var u=new URL(q.url);if(u.origin!==location.origin)return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(function(hit){
 var net=fetch(q).then(function(r){if(r&&r.ok){var cp=r.clone();caches.open(C).then(function(c){c.put(q,cp)})}return r}).catch(function(){return hit});
 if(hit){e.waitUntil(net.catch(function(){}));return hit}
 return net})) });
