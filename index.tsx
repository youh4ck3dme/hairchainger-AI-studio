import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Logika registrácie service workera je teraz volaná z App.tsx, aby sa zabezpečilo správne načasovanie.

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