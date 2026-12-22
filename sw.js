/* keeps a copy of the page on the device: opens at once on a weak connection */
var C='ems-1';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.add('./')}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.mode!=='navigate')return;
  var net=fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put('./',k)})}return r});
  e.respondWith(caches.match('./').then(function(old){
    if(!old)return net;
    return Promise.race([net.catch(function(){return old}),new Promise(function(ok){setTimeout(function(){ok(old)},2500)})]);
  }));
});
