import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Ingest both your structural layouts and your mono-frequency typography systems
import './styles/styles.css';
import './styles/hud-typography.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    'CRITICAL_ENVIRONMENT_ERROR: Target DOM node "#root" was not located. Unable to mount Luma Latch flagship application structure.'
  );
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {/* Explicit application frame mount */}
    <App />
  </React.StrictMode>
);