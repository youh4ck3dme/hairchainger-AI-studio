// firebase-messaging-sw.js

// DÔLEŽITÉ: Tento service worker beží na pozadí a spracováva push notifikácie.
// Potrebuje vlastnú inicializáciu Firebase.

// Skripty pre Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getMessaging, onBackgroundMessage } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-sw.js';

// DÔLEŽITÉ: Táto konfigurácia MUSÍ byť identická s tou vo vašej webovej aplikácii (config/firebaseConfig.ts).
// Nahraďte tieto zástupné hodnoty vašou skutočnou konfiguráciou projektu Firebase.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};


// Inicializácia Firebase aplikácie v service workeri
const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// Handler pre správy na pozadí. Spustí sa, keď aplikácia nie je v popredí.
onBackgroundMessage(messaging, (payload) => {
  console.log('[firebase-messaging-sw.js] Prijatá správa na pozadí: ', payload);

  // Prispôsobenie notifikácie
  const notificationTitle = payload.notification.title || 'Nová Správa';
  const notificationOptions = {
    body: payload.notification.body || 'Máte novú správu.',
    icon: payload.notification.icon || 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-icon-192.png',
    data: {
      // Prenesenie odkazu z FCM payloadu, aby sme vedeli, kam presmerovať po kliknutí
      url: payload.fcmOptions?.link || '/' 
    }
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});


// Táto udalosť sa spustí, keď používateľ klikne na notifikáciu.
self.addEventListener('notificationclick', (event) => {
  console.log('[firebase-messaging-sw.js] Kliknutie na notifikáciu prijaté.', event.notification);
  
  event.notification.close();

  // Získanie URL na otvorenie z dátového payloadu notifikácie. Predvolená hodnota je koreňová adresa.
  const urlToOpen = new URL(event.notification.data.url || '/', self.location.origin).href;

  // Táto logika sa pokúsi zamerať na existujúci tab aplikácie, alebo otvorí nový.
  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then((clientList) => {
      // Ak je okno s cieľovou URL už otvorené, zameraj sa naň.
      for (const client of clientList) {
        if (client.url === urlToOpen && 'focus' in client) {
          return client.focus();
        }
      }
      // Ak sa nenašlo žiadne zhodujúce okno, otvor nové.
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen);
      }
    })
  );
});