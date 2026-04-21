import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Comentamos as linhas abaixo para ignorar o erro do MSW e deixar o React carregar
/*
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser');
  worker.start();
}
*/

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);