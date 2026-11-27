self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Background push requires a separately hosted Push service and subscription endpoint.
self.addEventListener('push',e=>{let d={title:'ALPHA BOT AI',body:'لديك تنبيه جديد'};try{d={...d,...e.data.json()}}catch(_){}e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'',badge:''}));});
