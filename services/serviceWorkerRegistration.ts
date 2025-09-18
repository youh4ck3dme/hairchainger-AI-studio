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
 * Registruje service worker. Táto funkcia je navrhnutá tak, aby bola robustná
 * a predišla chybe "The document is in an invalid state" tým, že zabezpečí
 * spustenie registrácie až po úplnom načítaní dokumentu.
 */
export function register(): void {
  // Kontrola, či prehliadač podporuje service workery.
  if ('serviceWorker' in navigator) {
    const doRegister = () => {
      const swUrl = `${window.location.origin}/firebase-messaging-sw.js`;
      registerValidSW(swUrl);
    };

    // Ak je dokument už úplne načítaný (udalosť 'load' už prebehla),
    // zaregistrujeme service worker okamžite.
    if (document.readyState === 'complete') {
      doRegister();
    } else {
      // Inak počkáme na udalosť 'load'.
      window.addEventListener('load', doRegister);
    }
  } else {
    console.log('Service Workers nie sú v tomto prehliadači podporované.');
  }
}
