/* AJUSTES AL THEME NEO — lo único del prototipo que toca la apariencia de un componente Neo.
   Cada ajuste lleva el componente a SU PROPIO CONTRATO (packages/contracts/components/<id>/contract.json)
   y al master de Figma, donde el theme publicado (@neo-design/mui 2.1.1) se desvía. Medido en Chrome
   contra Figma el 2026-12-07. Cuando Neo lo corrija, se borra este archivo y main.jsx monta `theme` directo.

   1. tag y badge de estado: el contrato dice `strokeAlign: "inside"` y alto 28. El theme pinta un `border`
      real FUERA del padding (4/8 y 4/12), así que miden 30 de alto y 2 px más de ancho que el master.
      Se descuenta el trazo del padding: misma pintura, caja de 28.
   2. chip interactivo (chips/group): el master `chips` tiene min-width 80 y trazo interior; el theme no
      tiene el mínimo y suma el borde al ancho. «Todas» medía 65 en vez de 80 y el grupo se corría 8 px. */
import { theme as neo } from '@neo-design/mui';

const menosTrazo = (token) => `calc(var(${token}) - var(--neo-stroke-xs))`;
/* mínimo del master `chips` en Figma: 80 = space/6xl (el contrato aún no lo declara) */
const CHIP_MIN = 'var(--neo-space-6xl)';

const ajustesChip = [
  { props: { variant: 'tag' }, style: { paddingBlock: menosTrazo('--neo-space-xs-rem'), paddingInline: menosTrazo('--neo-space-sm-rem') } },
  { props: { variant: 'status' }, style: { paddingBlock: menosTrazo('--neo-space-xs-rem'), paddingInline: menosTrazo('--neo-space-md-rem') } },
  { props: { variant: 'filled' }, style: { minWidth: CHIP_MIN, paddingInline: menosTrazo('--neo-space-md-rem') } },
  { props: { variant: 'outlined' }, style: { minWidth: CHIP_MIN, paddingInline: menosTrazo('--neo-space-md-rem') } },
];

const chip = neo.components?.MuiChip || {};
export const theme = {
  ...neo,
  components: {
    ...neo.components,
    MuiChip: { ...chip, variants: [...(chip.variants || []), ...ajustesChip] },
  },
};
