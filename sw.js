// PREMium LABs: hält die Startseite der iPhone-App bereit, damit die App auch ohne Netz öffnet. Enthält keine Daten. (PREMium-Startseite 3)
var FACH='premium-start-3',BASIS=new URL('./',self.location).href,SYMBOL=BASIS+'apple-touch-icon.png';
function holen(){return fetch(BASIS,{cache:'no-cache'}).then(function(a){if(!a.ok)return a;var k=a.clone();
  return a.clone().text().then(function(t){if(t.indexOf('PREMium-Startseite')<0)return a;return caches.open(FACH).then(function(c){return c.put(BASIS,k);}).then(function(){return a;});});});}
self.addEventListener('install',function(e){e.waitUntil(Promise.all([holen(),caches.open(FACH).then(function(c){return c.add(SYMBOL);}).catch(function(){})]).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(L){return Promise.all(L.filter(function(n){return n.indexOf('premium-start-')===0&&n!==FACH;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){var r=e.request,u=r.url.split('#')[0].split('?')[0];if(r.method!=='GET')return;
 if(u===SYMBOL){e.respondWith(caches.match(SYMBOL).then(function(da){return da||fetch(r);}));return;}
 if(r.mode!=='navigate'||(u!==BASIS&&u!==BASIS+'index.html'))return;
 e.respondWith(caches.match(BASIS).then(function(da){var netz=holen();if(!da)return netz;e.waitUntil(netz.catch(function(){}));return da;}));});
