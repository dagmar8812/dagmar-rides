const prefix='dagmar-'+(self as unknown as ServiceWorkerGlobalScope).registration.scope+'-'
const cacheName=prefix+'v6-4-profile-1'
const shell='./ index.html sections.js account52.js driver-192.png driver-512.png requests.js fare50.js home.html bookaride.html events.html paymentmethods.html contactus.html style.css suite.css identity.js suite.js private.js tips.css tips.js wait.js device.js compact.js compact.css ports.js outlook.css outlook.js maps.js weather.js municipal.js agenda-tx.json places.js leaflet.js leaflet.css leaflet-license.txt config.js original.js pricing.js model.js app.js labels.txt translations.json eventos.json ride.webp houston.webp ride-day.webp houston-day.webp mark.svg driver.jpg 192.png 512.png driver.webmanifest manifest.webmanifest paypal.png zelle.png Dagmar_Espinosa_Diaz.vcf'.split(' ').map(s=>new URL(s,(self as unknown as ServiceWorkerGlobalScope).registration.scope).href)
;(self as unknown as ServiceWorkerGlobalScope).addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(shell))))
;(self as unknown as ServiceWorkerGlobalScope).addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(x=>x.startsWith(prefix)&&x!==cacheName).map(x=>caches.delete(x))))))
;(self as unknown as ServiceWorkerGlobalScope).addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!shell.includes(e.request.url))return
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok)await (await caches.open(cacheName)).put(e.request,r.clone());return r}).catch(()=>caches.open(cacheName).then(c=>c.match(e.request))))
})
