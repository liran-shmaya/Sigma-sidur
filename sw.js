var V='sidur-v66';
var SHELL=['./','index.html','manifest.webmanifest','firebase-config.js','icon-192.png','icon-512.png','logo.jpg','hero.jpg'];
var CDN=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){
 return Promise.all(SHELL.map(function(u){var p=c.add(new Request(u,{cache:'reload'}));return (u==='./'||u==='index.html')?p:p.catch(function(){})}).concat(CDN.map(function(u){return c.add(u).catch(function(){})})))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
 var ok=u.origin===location.origin||u.hostname==='www.gstatic.com';if(!ok)return;
 if(u.origin===location.origin&&(r.mode==='navigate'||/(^|\/)(index\.html)?$/.test(u.pathname))){e.respondWith(new Promise(function(ok){var done=0,fin=function(x){if(!done){done=1;ok(x)}};var tm=setTimeout(function(){caches.match(r,{ignoreSearch:true}).then(function(h){if(h)fin(h)})},4000);fetch(new Request(r,{cache:'no-cache'})).then(function(res){clearTimeout(tm);if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});fin(res)}else if(res&&res.type!=='opaqueredirect'){caches.match(r,{ignoreSearch:true}).then(function(h){fin(h||res)})}else fin(res)}).catch(function(){clearTimeout(tm);caches.match(r,{ignoreSearch:true}).then(function(h){fin(h||Response.error())})})}));return}
 if(/\.(png|jpg|webmanifest)$/.test(u.pathname)){e.respondWith(fetch(new Request(r,{cache:'reload'})).then(function(res){var cp=res.clone();caches.open(V).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r,{ignoreSearch:true})}));return}
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){
  var net=fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(function(){return hit});
  return hit||net})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(function(cl){if(cl.length)return cl[0].focus();return self.clients.openWindow('./')}))});
