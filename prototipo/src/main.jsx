/* Montaje del theme Neo MUI, tal como lo pide docs/dev/INTEGRATION.md §2:
   fuente Noto Sans (400/500/700), ThemeProvider + CssBaseline (inyecta los tokens) y el sprite de íconos. */
import '@fontsource/noto-sans/400.css';
import '@fontsource/noto-sans/500.css';
import '@fontsource/noto-sans/700.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './neo-ajustes.js';   // el theme Neo (@neo-design/mui) con los ajustes a su contrato
import { sprite } from '@neo-design/foundations/sprite';
import App from './App.jsx';
import { observarTextos } from './texto-figma.js';

const root = document.getElementById('root');
createRoot(root).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <div hidden dangerouslySetInnerHTML={{ __html: sprite }} />
    <App />
  </ThemeProvider>,
);
observarTextos(root);
