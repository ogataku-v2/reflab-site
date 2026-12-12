/* REFLAB. オフライン用：ネット優先、失敗したら保存済みを使う */
var C="reflab-v1";
var FILES=["./","index.html","news.html","styles.css","sync.js","manifest.webmanifest","data/library.js","data/ideas.js","data/playlists.js","data/picks.js","data/discover.js","data/news.js","data/news-auto.js","data/news-ja.js","icons/icon-192.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(FILES.map(function(f){return c.add(f).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}));
});
