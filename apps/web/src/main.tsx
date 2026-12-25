import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './theme/ThemeProvider';
import { applyTheme, getSystemTheme, readStoredTheme, resolveTheme } from './theme/theme';
import './index.css';

// Aplica os tokens do design system compartilhado antes do primeiro render.
applyTheme(resolveTheme(readStoredTheme(), getSystemTheme()));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
