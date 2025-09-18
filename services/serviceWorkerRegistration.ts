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
 * Registruje service worker s robustnou stratégiou, ktorá zabraňuje chybám "invalid state".
 * Skontroluje, či je dokument už načítaný. Ak áno, zaregistruje SW okamžite.
 * Ak nie, počká na udalosť 'load'.
 */
export function register(): void {
  // Kontrola, či prehliadač podporuje service workery
  if ('serviceWorker' in navigator) {
    // Vytvorenie absolútnej URL k service worker skriptu pre maximálnu kompatibilitu
    const swUrl = `${window.location.origin}/firebase-messaging-sw.js`;

    // Definitívna oprava: Tento prístup pokrýva všetky scenáre načítavania.
    // Ak sa skript spustí po úplnom načítaní stránky, registrácia prebehne okamžite.
    // Inak počká na udalosť 'load'.
    if (document.readyState === 'complete') {
      registerValidSW(swUrl);
    } else {
      window.addEventListener('load', () => {
        registerValidSW(swUrl);
      });
    }
  } else {
    console.log('Service Workers nie sú v tomto prehliadači podporované.');
  }
}
