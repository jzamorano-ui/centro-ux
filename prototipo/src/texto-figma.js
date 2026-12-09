/* Figma redondea HACIA ARRIBA el ancho de un texto que abraza su contenido (58,08 → 59 px). El navegador
   no: un botón, un chip o una miga quedan hasta 1 px más angostos y en una fila de 8 chips el desfase se
   acumula. Esto replica el redondeo en los textos de los componentes que abrazan su texto: las etiquetas de
   chip, tag y badge (`.MuiChip-label`) y los textos marcados con `data-tx` (botones, links y migas).
   Solo cambia el ancho de la caja del texto; ningún color, tipografía ni espaciado del theme. */
import React from 'react';

export const Tx = ({ children }) =>
  React.createElement('span', { 'data-tx': '', style: { display: 'inline-block', whiteSpace: 'nowrap', flex: 'none' } }, children);

const SELECTOR = '[data-tx], .MuiChip-label';

export function redondearTextos(root = document) {
  const nodos = [...root.querySelectorAll(SELECTOR)];
  nodos.forEach((n) => { n.style.width = ''; });
  const anchos = nodos.map((n) => n.getBoundingClientRect().width);
  nodos.forEach((n, i) => { if (anchos[i]) n.style.width = `${Math.ceil(anchos[i] - 0.001)}px`; });
}

/* Vuelve a redondear cuando React cambia el DOM (pantallas, filtros) y cuando cargan las fuentes. */
export function observarTextos(root) {
  let pendiente = 0;
  const programar = () => {
    if (pendiente) return;
    pendiente = requestAnimationFrame(() => { pendiente = 0; redondearTextos(document); });
  };
  new MutationObserver(programar).observe(root, { childList: true, subtree: true, characterData: true });
  if (document.fonts?.ready) document.fonts.ready.then(programar);
  programar();
}
