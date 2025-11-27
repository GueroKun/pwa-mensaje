// Importamos las versiones compat de Firebase para SW
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// Configuración igual que en app.js
firebase.initializeApp({
  apiKey: "AIzaSyACO2nAO7STVIL-GjSTsTEnVfME0zMR4DI",
  authDomain: "pwa-10d-noti.firebaseapp.com",
  projectId: "pwa-10d-noti",
  storageBucket: "pwa-10d-noti.firebasestorage.app",
  messagingSenderId: "80049653181",
  appId: "1:80049653181:web:92d6f80f7df13ce37e7ed4"
});


const messaging = firebase.messaging();

// Evento cuando llega un mensaje en segundo plano
messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Notificación";
  const options = {
    body: payload.notification?.body || "",
    icon: "/icon-192.png"
  };
  self.registration.showNotification(title, options);
});

// Manejar clics en la notificación
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow('/pwa-mensaje/'));
});