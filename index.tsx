import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { register } from './services/serviceWorkerRegistration';

// Registrácia service workera je presunutá sem, do hlavného vstupného bodu aplikácie.
// Funkcia `register()` teraz vnútorne čaká na udalosť 'load', čo je spoľahlivý spôsob,
// ako predísť chybe "invalid state" pri registrácii.
register();

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);