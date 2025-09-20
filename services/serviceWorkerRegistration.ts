/**
 * Vykoná samotnú registráciu service workera.
 * @param {string} swUrl - Absolútna URL adresa service worker skriptu.
 */
function registerValidSW(swUrl: string) {
  navigator.serviceWorker.register(swUrl)
    .then(registration => {
      console.log('Service Worker úspešne zaregistrovaný, scope:', registration.scope);
    })
    .catch(error => {
      console.error('Registrácia Service Workera zlyhala:', error);
    });
}

/**
 * Registruje service worker po úplnom načítaní stránky.
 * Použitie udalosti 'load' je najspoľahlivejší spôsob, ako sa vyhnúť
 * chybe "The document is in an invalid state".
 */
export function register(): void {
  // Kontrola, či prehliadač podporuje service workery
  if ('serviceWorker' in navigator) {
    // Registráciu odložíme až po úplnom načítaní stránky, aby sme predišli race conditions.
    window.addEventListener('load', () => {
      const swUrl = `${window.location.origin}/firebase-messaging-sw.js`;
      registerValidSW(swUrl);
    });
  } else {
    console.log('Service Workers nie sú v tomto prehliadači podporované.');
  }
}
