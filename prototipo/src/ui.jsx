/* Piezas compartidas del Centro UX. Todo sale del theme Neo MUI:
   - componentes Neo* para lo que el sistema ya resuelve (botones, chips, campos, badges, tags, links…);
   - Box + Typography (variantes Neo) + tokens semánticos (CSS vars que inyecta CssBaseline)
     para lo que Neo no tiene: tabla, tarjetas, KPIs y paneles. */
import React from 'react';
import { Box, Typography, MenuItem } from '@mui/material';
import {
  NeoBadge, NeoBreadcrumbs, NeoButton, NeoButtonIcon, NeoChipsGroup, NeoEmptyState,
  NeoLink, NeoSelect, NeoTag, NeoTextField,
} from '@neo-design/mui';
import { Tx } from './texto-figma.js';

/* ---------- tokens que usa la app (nombres del sistema) ----------
   Todo valor visual sale de un token de Neo (CSS vars de CssBaseline) o del theme MUI de Neo.
   Las pocas medidas sin token están en MEDIDAS, con su origen en Figma. */
export const v = (name) => `var(--${name})`;
const escala = (familia, pasos) => Object.fromEntries(pasos.map((p) => [p, v(`neo-${familia}-${p}`)]));
export const SP = escala('space', ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl']);
export const RAD = escala('radius', ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'pill']);
export const STK = { ...escala('stroke', ['none', 'xs', 'sm', 'md']), foco: v('neo-stroke-focus-ring-width') };
/* tamaño de ícono por px (como lo nombra Figma) → token icon-size */
const ICO_PASO = { 16: 'xs', 20: 'sm', 24: 'md', 32: 'lg', 40: 'xl', 48: '2xl', 56: '3xl', 64: '4xl' };
export const ICO = Object.fromEntries(Object.entries(ICO_PASO).map(([px, p]) => [px, v(`neo-icon-size-${p}`)]));
export const BORDE = `${STK.xs} solid ${v('border--base--secondary')}`;
/* anillo de foco del sistema, igual al de los componentes Neo: separación + anillo, del grosor focus-ring-width */
export const anilloFoco = (separacion = '0px') => `0 0 0 calc(${separacion} + ${STK.foco}) ${v('focus--gap--default')}, `
  + `0 0 0 calc(${separacion} + 2 * ${STK.foco}) ${v('focus--ring--default')}`;
export const FOCO_INTERIOR = `inset 0 0 0 ${STK.foco} ${v('focus--ring--default')}`;

/* Movimiento: Neo no tiene tokens de movimiento; se usan las duraciones y curvas del theme MUI que entrega Neo. */
export const anima = (props, duracion = 'shortest') => (t) => t.transitions.create(props, {
  duration: t.transitions.duration[duracion], easing: t.transitions.easing.easeInOut,
});

/* Medidas de Figma (px) que Neo no tiene como token. No se disfrazan con sumas de tokens: quedan nombradas
   acá para que se vean y se puedan llevar al sistema si corresponde. */
export const MEDIDAS = {
  anchoMinimo: 1280,          // rango desktop del producto: 1280–1920 (Neo: breakpoint xl 1200, xxl 1536)
  panelAltoMin: 290,          // Inicio · paneles «Investigaciones recientes» e «Insights destacados»
  aprendimosTexto: 478,       // Investigaciones · columna de texto de «Qué aprendimos»
  aprendimosCifrasMin: 460,   // Investigaciones · ancho mínimo de las 3 cifras (para no partir su etiqueta)
  plantillaAltoMin: 231,      // Todos los artefactos · alto mínimo de tarjeta
  journeyPreview: 152,        // Journeys · alto de la vista previa
  personaAlto: 136,           // Personas · alto de la ilustración
  personaAncho: 739.333,      // Personas · ancho de la ilustración (se recorta al centro)
  nombreMin: 180,             // tablas · ancho mínimo de la columna principal
};

/* Interactivo propio (filas, tarjetas, accesos): sin estilos del agente y con el foco del sistema */
export const interactivo = {
  font: 'inherit', color: 'inherit', textAlign: 'left', textDecoration: 'none',
  border: 0, m: 0, p: 0, background: 'none', cursor: 'pointer',
  '&:focus': { outline: 'none' },
  '&:focus-visible': { boxShadow: anilloFoco() },
};

/* Hover (reglas de Neo, docs/MUI-RULES.md): todo hover va con guarda `(hover: hover)` para que en pantallas
   táctiles no quede pegado.
   - Fila con destino (tabla): fondo fill/tertiary/hover, presionada fill/tertiary/active (docs/research/0042).
   - Tarjeta entera clicable: sube a elevation/sm, el nivel más bajo; md queda para paneles flotantes
     (menu, tabs). Neo aún no tiene contrato de card (docs/research/0041).
   - Lo estático (KPIs, pasos, paneles, insights) no tiene hover. */
export const hoverFila = {
  transition: anima('background-color'),
  '@media (hover: hover)': { '&:hover': { background: v('fill--tertiary--hover') } },
  '&:active': { background: v('fill--tertiary--active') },
};
export const hoverTarjeta = {
  transition: anima('box-shadow', 'shorter'),
  '@media (hover: hover)': { '&:hover:not(:focus-visible)': { boxShadow: v('neo-elevation-sm') } },
};

/* ---------- texto ----------
   Todo texto pasa por una variante tipográfica de Neo (nunca fontSize/fontWeight/lineHeight sueltos).
   Roles de título: cambiar la escala de la app es cambiar esta tabla.
   Escala acordada el 2026-12-09 (igual en Figma): 24 · 20 · 18 · 16 · 14 · 12.
   - h1 en 24: las migas y la barra lateral ya orientan; 32 saltaba directo a 16 en los listados.
   - Encabezados de sección, pregunta del hero y cifras de KPI en 20. En 24, las cifras empataban con el h1.
   - Encabezados de panel («Investigaciones recientes», «Insights destacados») en 18: en 20 pesaban
     demasiado dentro de su franja (decisión de la usuaria).
   - Títulos de tarjeta, fila y paso: bodyLgBold 16 · cuerpo 16/14 · secundario 14 · caption 12. */
export const TITULO = {
  pagina: 'titleLgBold',     // h1 · 24/32
  hero: 'titleMdBold',       // «¿Qué quieres encontrar hoy?» · 20/28
  seccion: 'titleMdBold',    // h2 de sección · 20/28
  panel: 'titleSmBold',      // h2 de panel · 18/26
  cifra: 'titleMdBold',      // valores de KPI · 20/28
};
const COLOR = { def: v('text--base--default'), sec: v('text--base--secondary'), brand: v('text--base--brand') };
export function T({ v: variant = 'bodyMdRegular', c = 'def', as = 'p', sx, children, ...rest }) {
  return (
    <Typography variant={variant} component={as} sx={{ m: 0, color: COLOR[c] || c, ...sx }} {...rest}>
      {children}
    </Typography>
  );
}

/* ---------- íconos del sprite Neo ---------- */
/* El tamaño se da en px, como en Figma, y se traduce a la clase del sistema (`icon--xs`…`icon--4xl`).
   En Neo `.icon` fija su color (icon/base/default) y NO hereda el del contenedor: el tono se pide acá.
   secondary → la clase del sistema `icon--secondary`; brand → token icon/base/brand-solid (no hay clase). */
export function Icon({ id, size = 20, tone = 'default', sx, className = '' }) {
  const clase = tone === 'secondary' ? ' icon--secondary' : '';
  const color = tone === 'brand' ? { color: v('icon--base--brand-solid') } : null;
  return (
    <Box component="svg" className={`icon icon--${ICO_PASO[size]}${clase} ${className}`.trim()} aria-hidden="true" focusable="false" sx={{ ...color, ...sx }}>
      <use href={`#${id}`} />
    </Box>
  );
}

/* Cuadro de ícono con fondo decorativo (deco/N soft).
   md: 40 (icon-size/xl) con ícono de 20 · lg: 72 (space/5xl) con ícono de 40, como en Figma. */
const TILE = {
  md: { caja: ICO[40], icono: 20, radio: RAD.sm },
  lg: { caja: SP['5xl'], icono: 40, radio: RAD.lg },
};
export function Tile({ deco, icon, size = 'md', pending = false, sx }) {
  const t = TILE[size];
  return (
    <Box sx={{
      width: t.caja, height: t.caja, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
      borderRadius: t.radio, color: v('icon--base--default'),
      background: deco ? v(`fill--deco--${deco}--soft`) : v('surface--base--default'),
      ...(pending ? {
        background: v('fill--base--disabled'),
        outline: `${STK.xs} dashed ${v('border--base--default')}`, outlineOffset: `calc(-1 * ${STK.xs})`,
      } : null),
      ...sx,
    }}>
      <Icon id={icon} size={t.icono} />
    </Box>
  );
}

/* ---------- estado y clasificación ---------- */
const TONO = { 'Vigente': 'success', 'En curso': 'info', 'Requiere revisión': 'warning', 'Por completar': 'neutral', 'Antecedente': 'neutral' };
export const Estado = ({ estado }) => <NeoBadge type={TONO[estado] || 'neutral'} label={estado} />;
export const Clase = ({ label }) => <NeoTag label={label} />;

/* Flecha de las tarjetas: botón ícono brand secundario (decorativo: la tarjeta entera es el destino).
   Transparente al puntero: no muestra un hover propio como si fuera otro botón y el clic llega a la tarjeta. */
export function Flecha() {
  return (
    <NeoButtonIcon component="span" family="brand" variant="secondary" size="small" aria-label="Abrir"
      aria-hidden="true" tabIndex={-1} sx={{ pointerEvents: 'none' }}>
      <Icon id="system-nav-right" size={16} />
    </NeoButtonIcon>
  );
}

/* ---------- encabezados ---------- */
export function PageHeader({ children, sub }) {
  return (
    <Box component="header" sx={{ display: 'flex', flexDirection: 'column', gap: SP.xs }}>
      <T v={TITULO.pagina} as="h1" tabIndex={-1} data-page-title sx={{ '&:focus': { outline: 'none' } }}>{children}</T>
      {sub ? <T v="bodyLgRegular" c="sec">{sub}</T> : null}
    </Box>
  );
}

export function SecHead({ title, link, small = false }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP.lg, minWidth: 0, flex: '1 1 0' }}>
      <T v={small ? TITULO.panel : TITULO.seccion} as="h2">{title}</T>
      {link ? <T v="bodyMdBold" as="span"><NeoLink href={link.href} label={<Tx>{link.label}</Tx>} /></T> : null}
    </Box>
  );
}

/* ---------- barra superior: migas + acciones ---------- */
/* `separada`: con el contenido desplazado, la barra fija se separa con una sombra leve (token elevation/sm) */
export function Topbar({ migas, primaria, onPrimary, onSnack, separada = false }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP.lg, p: `${SP.lg} ${SP['2xl']} 0`,
      flex: 'none', position: 'relative', zIndex: (t) => t.zIndex.appBar, background: v('surface--base--default'),
      boxShadow: separada ? v('neo-elevation-sm') : v('neo-elevation-none'),
      transition: anima('box-shadow', 'shorter'),
    }}>
      <NeoBreadcrumbs aria-label="Ruta de navegación">
        {migas.map((m, i) => (i < migas.length - 1
          ? <NeoLink key={m.label} href={`#${m.href}`} label={<Tx>{m.label}</Tx>} />
          : <Tx key={m.label}>{m.label}</Tx>))}
      </NeoBreadcrumbs>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: SP.md, flex: 'none' }}>
        {/* caja de 56 de Figma = botón ícono grande (button-height/lg) + space/xs por lado */}
        <Box sx={{ p: SP.xs, display: 'flex', flex: 'none' }}>
          <NeoButtonIcon variant="tertiary" size="large" aria-label="Notificaciones"
            onClick={() => onSnack('Las notificaciones aún no están diseñadas en Figma.')}>
            <Icon id="system-bell" size={24} />
          </NeoButtonIcon>
        </Box>
        <NeoButton variant="secondary" size="medium" iconLeft="system-download" label={<Tx>Importar</Tx>}
          onClick={() => onSnack('«Importar» aún no está diseñado en Figma.')} />
        <NeoButton variant="primary" size="medium" iconLeft="system-add" label={<Tx>{primaria}</Tx>}
          onClick={() => onPrimary(primaria)} />
      </Box>
    </Box>
  );
}

/* ---------- filtros ---------- */
export function Filtros({ children }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'flex-end', gap: SP.md, p: SP.xl,
      background: v('surface--base--secondary'), borderRadius: RAD.lg,
    }}>
      {children}
    </Box>
  );
}

export function Buscar({ label = 'Buscar', placeholder, value, onChange }) {
  return (
    <NeoTextField label={label} placeholder={placeholder} iconLeft="system-search" type="search"
      autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)}
      sx={{ flex: '1 1 0', minWidth: 0 }} />
  );
}

export function Selector({ label, options, value, onChange }) {
  return (
    <NeoSelect label={label} value={value} onChange={(e) => onChange(e.target.value)}
      sx={{ width: v('neo-menu-min-width'), flex: 'none' }}>
      {options.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
    </NeoSelect>
  );
}

export function Chips({ label, options, value, onChange, labels }) {
  return (
    <NeoChipsGroup selection="single" aria-label={label} value={value}
      options={options.map((o, i) => ({ label: labels ? labels[i] : o, value: o }))}
      onChange={(_, val) => { if (val != null && val !== '') onChange(Array.isArray(val) ? val[0] : val); }} />
  );
}

export function Resultados({ children }) {
  return <Box sx={{ display: 'flex', flexDirection: 'column', gap: SP.lg }}>{children}</Box>;
}

export const Conteo = ({ children }) => <T v="bodyMdMedium" c="sec" role="status">{children}</T>;
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

export function SinResultados({ onLimpiar }) {
  return (
    <NeoEmptyState
      icon={<Icon id="system-search" size={32} />}
      title="No encontramos resultados"
      description="Prueba con otra palabra o limpia los filtros para ver todo."
      actions={<NeoButton variant="secondary" size="medium" label={<Tx>Limpiar filtros</Tx>} onClick={onLimpiar} />}
    />
  );
}

/* ---------- tabla (Neo no tiene tabla: se arma con tokens) ----------
   Todas las filas comparten la misma plantilla de grilla, así las columnas siempre calzan.
   Cada columna fija va de `min` a `w` (el ancho de Figma): a 1440 todas llegan a `w` y la del nombre se
   queda con el resto, como en Figma; en pantallas más angostas se achican parejo hasta su mínimo y el
   nombre conserva su mínimo (MEDIDAS.nombreMin). Los anchos de columna son datos de Figma, no tokens.
   La última columna es la del chevron: icon-size/xs. */
export function Tabla({ label, columnas, filas }) {
  const plantilla = [
    ...columnas.map((c) => (c.main ? `minmax(${c.min ?? MEDIDAS.nombreMin}px, 1fr)` : `minmax(${c.min ?? c.w}px, ${c.w}px)`)),
    ICO[16],
  ].join(' ');
  const celda = () => ({ minWidth: 0, display: 'flex', alignItems: 'center' });
  const fila = { display: 'grid', gridTemplateColumns: plantilla, alignItems: 'center', columnGap: SP.lg, px: SP.xl };
  return (
    <Box role="table" aria-label={label} sx={{
      background: v('surface--base--default'), borderRadius: RAD.lg, border: BORDE, overflow: 'hidden', width: '100%',
    }}>
      <Box role="row" sx={{ ...fila, py: SP.md, background: v('fill--base--light') }}>
        {columnas.map((c) => (
          <T key={c.label} v="bodyMdMedium" c="sec" as="span" role="columnheader" sx={celda(c)}>{c.label}</T>
        ))}
        <Box />
      </Box>
      {filas.map((f) => (
        <Box key={f.key} component="a" href={f.href} role="row" sx={{
          ...interactivo, ...fila, ...hoverFila, width: '100%', py: SP.lg, borderTop: BORDE,
          '&:focus-visible': { boxShadow: FOCO_INTERIOR },
        }}>
          {f.celdas.map((contenido, i) => (
            <T key={columnas[i].label} as="span" role="cell"
              v={columnas[i].main ? 'bodyMdMedium' : 'bodyMdRegular'} c={columnas[i].main ? 'def' : 'sec'}
              sx={celda(columnas[i])}>
              {contenido}
            </T>
          ))}
          <Box sx={{ display: 'flex' }}>
            <Icon id="system-chevron-right" size={16} tone="secondary" />
          </Box>
        </Box>
      ))}
    </Box>
  );
}

/* Tabla de artefactos (Biblioteca y Journeys): anchos de columna de Figma */
export function TablaArtefactos({ filas, desde, nombreKey = 'nombre' }) {
  return (
    <Tabla label="Artefactos"
      columnas={[
        { label: 'Nombre', main: true, min: 220 }, { label: 'Tipo', w: 140, min: 122 }, { label: 'Proyecto', w: 130, min: 118 },
        { label: 'Fecha', w: 70, min: 62 }, { label: 'Responsable', w: 100, min: 86 }, { label: 'Estado', w: 150, min: 140 },
      ]}
      filas={filas.map((a) => ({
        key: a.id, href: `#detalle-${a.id}?desde=${desde}`,
        celdas: [a[nombreKey], <Clase label={a.tipo} />, a.proyecto || 'Licencias médicas', a.fecha || 'Oct 2026', a.responsable || 'Equipo UX', <Estado estado={a.estado} />],
      }))} />
  );
}

/* ---------- tarjetas ---------- */
export const grilla = { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: SP.xl };

export function PieTarjeta({ texto }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP.md,
      pt: SP.lg, mt: 'auto', borderTop: BORDE,
    }}>
      <T c="sec" title={texto} sx={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{texto}</T>
      <Flecha />
    </Box>
  );
}

export function TextoTarjeta({ titulo, desc, gap = SP.xs }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap }}>
      <T v="bodyLgBold">{titulo}</T>
      <T c="sec">{desc}</T>
    </Box>
  );
}

export const tarjeta = {
  ...interactivo, ...hoverTarjeta,
  display: 'flex', flexDirection: 'column', overflow: 'hidden',
  background: v('surface--base--default'), border: BORDE,
};
