// Ensure window.fetch is safely configurable and writable across all iframe and sandbox contexts
if (typeof window !== 'undefined') {
  try {
    const originalFetch = window.fetch;
    let customFetch = originalFetch;
    Object.defineProperty(window, 'fetch', {
      get: () => customFetch || originalFetch,
      set: (fn) => {
        customFetch = fn;
      },
      configurable: true,
      enumerable: true,
    });
  } catch (_e) {
    // Ignore if already configured
  }
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

