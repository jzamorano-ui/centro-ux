/* Centro UX Research · prototipo navegable sobre el theme Neo MUI.
   Navegación por hash con nombres legibles (#inicio, #biblioteca…). Los filtros viven en la URL
   (#biblioteca?q=…&tipo=…), así «Volver» los conserva. */
import React from 'react';
import { Box, GlobalStyles } from '@mui/material';
import { NeoSidebar, NeoSnackbar } from '@neo-design/mui';
import logoFull from '@neo-design/foundations/logos/esencial.svg';
import logoCompact from '@neo-design/foundations/logos/esencial-isotype.svg';
import * as D from './data.js';
import { v, SP, RAD, MEDIDAS, Topbar } from './ui.jsx';
import {
  Inicio, destinoBusqueda, Investigaciones, INV_DEF, TodosArtefactos, TODOS_DEF, Biblioteca, BIB_DEF,
  Journeys, JB_DEF, Personas, PER_DEF, Pendiente,
} from './screens.jsx';

const NOMBRES = {
  'inicio': 'Inicio',
  'investigaciones': 'Investigaciones',
  'evidencias': 'Evidencias',
  'insights': 'Insights',
  'todos-los-artefactos': 'Todos los artefactos',
  'journeys-y-blueprints': 'Journeys y blueprints',
  'personas-y-segmentos': 'Personas y segmentos',
  'biblioteca': 'Biblioteca',
  'research-reports': 'Research Reports',
  'jobs-to-be-done': 'Jobs to Be Done',
  'nueva-investigacion': 'Nueva investigación',
};
/* ítem activo de la barra lateral para rutas que no están en ella */
const NAV_PADRE = { 'research-reports': 'todos-los-artefactos', 'jobs-to-be-done': 'todos-los-artefactos', 'nueva-investigacion': 'investigaciones' };
const PRIMARIA = {
  'inicio': 'Agregar investigación',
  'investigaciones': 'Agregar investigación',
  'todos-los-artefactos': 'Agregar artefacto',
  'biblioteca': 'Agregar artefacto',
  'journeys-y-blueprints': 'Agregar journey o blueprint',
  'personas-y-segmentos': 'Agregar user persona',
};
/* pantallas con filtros: estado inicial y componente */
const LISTAS = {
  'investigaciones': { def: INV_DEF, C: Investigaciones },
  'todos-los-artefactos': { def: TODOS_DEF, C: TodosArtefactos },
  'biblioteca': { def: BIB_DEF, C: Biblioteca },
  'journeys-y-blueprints': { def: JB_DEF, C: Journeys },
  'personas-y-segmentos': { def: PER_DEF, C: Personas },
};

const NAV = [
  { title: 'Principal', items: [
    { label: 'Inicio', icon: 'system-navigate', href: '#inicio' },
    { label: 'Investigaciones', icon: 'system-search', href: '#investigaciones' },
    { label: 'Evidencias', icon: 'system-clipboard-check', href: '#evidencias' },
    { label: 'Insights', icon: 'system-lightbulb', href: '#insights' },
  ] },
  { title: 'Artefactos', items: [
    { label: 'Todos los artefactos', icon: 'system-copy', href: '#todos-los-artefactos' },
    { label: 'Journeys y blueprints', icon: 'system-map', href: '#journeys-y-blueprints' },
    { label: 'Personas y segmentos', icon: 'system-user-circle', href: '#personas-y-segmentos' },
    { label: 'Biblioteca', icon: 'system-dictionary', href: '#biblioteca' },
  ] },
];

/* ---------------- rutas ---------------- */
function leerHash() {
  const h = location.hash.replace(/^#/, '') || 'inicio';
  const i = h.indexOf('?');
  return { route: decodeURIComponent(i < 0 ? h : h.slice(0, i)), params: new URLSearchParams(i < 0 ? '' : h.slice(i + 1)) };
}
const estadoDesde = (params, def) => Object.fromEntries(Object.keys(def).map((k) => [k, params.has(k) ? params.get(k) : def[k]]));
function escribirURL(route, st, def) {
  const p = new URLSearchParams();
  Object.keys(def).forEach((k) => { if (st[k] !== def[k]) p.set(k, st[k]); });
  const s = p.toString();
  try { history.replaceState(null, '', `#${route}${s ? `?${s}` : ''}`); } catch { /* sin historial */ }
}
function buscarNombre(id) {
  const todo = [...D.investigaciones, ...D.personas, ...D.journeys, ...D.biblioteca];
  return (todo.find((x) => x.id === id) || {}).nombre || id;
}

/* Pantalla con filtros: su estado nace de la URL y se refleja en ella */
function Lista({ route, params, onSnack }) {
  const { def, C } = LISTAS[route];
  const [st, setSt] = React.useState(() => estadoDesde(params, def));
  React.useEffect(() => { escribirURL(route, st, def); }, [route, st, def]);
  const set = (k, val) => setSt((s) => ({ ...s, [k]: val }));
  return <C st={st} set={set} limpiar={() => setSt({ ...def })} onSnack={onSnack} />;
}

export default function App() {
  const [nav, setNav] = React.useState(() => ({ ...leerHash(), n: 0 }));
  const [scope, setScope] = React.useState('Todo');
  const [expandida, setExpandida] = React.useState(true);
  const [snack, setSnack] = React.useState({ open: false, msg: '' });
  const onSnack = React.useCallback((msg) => setSnack({ open: true, msg }), []);

  React.useEffect(() => {
    const f = () => setNav((x) => ({ ...leerHash(), n: x.n + 1 }));
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);

  const { route, params } = nav;
  const esDetalle = route.startsWith('detalle-');
  const desde = params.get('desde') || 'biblioteca';
  const navKey = esDetalle ? desde : (NAV_PADRE[route] || route);

  /* migas */
  let migas = [{ label: 'Centro de UX Research', href: 'inicio' }];
  let titulo;
  if (esDetalle) {
    titulo = buscarNombre(route.slice(8));
    migas.push({ label: NOMBRES[desde] || 'Biblioteca', href: desde }, { label: titulo });
  } else if (NOMBRES[route]) {
    titulo = NOMBRES[route];
    if (route === 'nueva-investigacion') migas.push({ label: 'Investigaciones', href: 'investigaciones' });
    migas.push({ label: titulo, href: route });
  } else {
    titulo = 'Página no encontrada';
    migas.push({ label: titulo });
  }

  /* el contenido es lo único que se desliza: la barra lateral y la barra superior quedan fijas */
  const scrollRef = React.useRef(null);
  const [desplazado, setDesplazado] = React.useState(false);

  /* título del documento, scroll y foco al cambiar de pantalla */
  React.useEffect(() => {
    document.title = `${titulo} · Centro de UX Research`;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    setDesplazado(false);
    const h1 = document.querySelector('[data-page-title]');
    if (h1 && document.activeElement && document.activeElement !== document.body) h1.focus({ preventScroll: true });
  }, [nav.n, route, titulo]);

  const onPrimary = (label) => {
    if (label === 'Agregar investigación') location.hash = '#nueva-investigacion';
    else onSnack(`«${label}» aún no está diseñado en Figma.`);
  };

  let pantalla;
  if (route === 'inicio') {
    pantalla = <Inicio scope={scope} setScope={setScope} onBuscar={(q) => { location.hash = `#${destinoBusqueda(q.trim(), scope)}`; }} />;
  } else if (LISTAS[route]) {
    pantalla = <Lista key={nav.n} route={route} params={params} onSnack={onSnack} />;
  } else {
    pantalla = <Pendiente titulo={titulo} />;
  }

  return (
    <>
      <GlobalStyles styles={{ body: { background: v('surface--base--secondary'), minWidth: MEDIDAS.anchoMinimo } }} />
      {/* la base no se desliza: ocupa el alto de la ventana y solo el contenido tiene scroll */}
      <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        {/* barra lateral: columna con space/lg alrededor de la tarjeta de Neo. No fija ancho: lo toma de
            NeoSidebar (expandida o compacta) y sigue su propia animación. */}
        <Box sx={{ flex: 'none', height: '100%', p: SP.lg }}>
          <NeoSidebar
            type="group"
            items={NAV}
            currentPath={`#${navKey}`}
            expanded={expandida}
            onExpandedChange={setExpandida}
            /* width/height = tamaño propio de cada svg del logo de Neo (no se escala) */
            logo={{ full: <img src={logoFull} width="133" height="28" alt="Esencial" />, compact: <img src={logoCompact} width="28" height="28" alt="Esencial" /> }}
            /* Perfil solo de visualización: sin `menu`, NeoSidebar no dibuja el chevron ni abre opciones
               (el chevron se usa solo cuando hay acciones ejecutables). */
            profile={{ name: 'Equipo UX', role: 'UX Research', initials: 'UX' }}
            aria-label="Navegación principal"
            sx={{ height: '100%' }}
          />
        </Box>

        <Box sx={{ flex: '1 1 0', minWidth: 0, height: '100%', p: `${SP.lg} ${SP.lg} ${SP.lg} ${SP.none}` }}>
          <Box component="main" sx={{
            position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden',
            /* sin trazo (decisión del 2026-12-09): el blanco sobre surface/base/secondary ya separa la tarjeta */
            background: v('surface--base--default'), borderRadius: RAD.lg,
          }}>
            {/* barra superior fija: migas y acciones */}
            <Topbar migas={migas} primaria={PRIMARIA[navKey] || 'Agregar investigación'} onPrimary={onPrimary} onSnack={onSnack} separada={desplazado} />
            {/* el contenido se desliza debajo de la barra superior */}
            <Box ref={scrollRef} onScroll={(e) => setDesplazado(e.currentTarget.scrollTop > 0)}
              sx={{ flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overscrollBehavior: 'contain' }}>
              {pantalla}
            </Box>
          </Box>
        </Box>
      </Box>

      {snack.msg ? (
        <NeoSnackbar open={snack.open} message={snack.msg} closable autoHideDuration={5000}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          onClose={(_, reason) => { if (reason !== 'clickaway') setSnack((s) => ({ ...s, open: false })); }} />
      ) : null}
    </>
  );
}
