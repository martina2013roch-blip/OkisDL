import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { LangProvider } from './i18n/LangProvider';
import { ThemeProvider } from './theme/ThemeProvider';
import './styles/index.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('No se ha encontrado el contenedor #root de la página.');
}

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <LangProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LangProvider>
  </React.StrictMode>,
);
