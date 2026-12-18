self.addEventListener('push',e=>{const d=e.data?e.data.json():{};
  e.waitUntil(self.registration.showNotification(d.title||'Mimos da Gih',{body:d.body,icon:'logo.png',data:{url:d.url||'agenda.html'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.url));});
