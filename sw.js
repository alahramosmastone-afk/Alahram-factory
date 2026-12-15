var V="ahram-v3",CORE=["./","index.html","manifest.json"];
var EXT={"www.gstatic.com":1,"cdnjs.cloudflare.com":1,"cdn.jsdelivr.net":1,"fonts.googleapis.com":1,"fonts.gstatic.com":1};
self.addEventListener("install",function(e){
 self.skipWaiting();
 e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
function tmo(p,ms){return new Promise(function(res,rej){var t=setTimeout(function(){rej(new Error("timeout"))},ms);p.then(function(r){clearTimeout(t);res(r)},function(e){clearTimeout(t);rej(e)})})}
self.addEventListener("fetch",function(e){
 var r=e.request;if(r.method!=="GET")return;
 var u=new URL(r.url),same=u.origin===self.location.origin;
 if(!same&&!EXT[u.hostname])return;
 if(!same){
  e.respondWith(caches.match(r).then(function(h){
   return h||fetch(r).then(function(n){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)});return n})}));
  return}
 e.respondWith(tmo(fetch(r),4000).then(function(n){
  if(n&&n.ok){var cp=n.clone();caches.open(V).then(function(c){c.put(r,cp)})}
  return n}).catch(function(){
  return caches.match(r,{ignoreSearch:true}).then(function(h){return h||caches.match("index.html")})}))});
