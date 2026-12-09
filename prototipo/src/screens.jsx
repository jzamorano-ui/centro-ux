/* Las 6 pantallas del Centro UX (Figma, sección 210:21056) y la pantalla pendiente. */
import React from 'react';
import { Box } from '@mui/material';
import { NeoButton, NeoChipsGroup, NeoEmptyState, NeoTextField } from '@neo-design/mui';
import * as D from './data.js';
import {
  v, SP, RAD, STK, BORDE, MEDIDAS, TITULO, anilloFoco, hoverTarjeta, interactivo, T, Icon, Tile, Estado, Clase,
  PageHeader, SecHead, Filtros, Buscar, Selector, Chips, Resultados, Conteo, plural, SinResultados, Tabla,
  TablaArtefactos, grilla, PieTarjeta, TextoTarjeta, tarjeta,
} from './ui.jsx';
import { Tx } from './texto-figma.js';

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export const has = (texto, q) => !q || norm(texto).includes(norm(q));

const Contenido = ({ gap = SP['2xl'], children }) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', gap, p: SP['2xl'] }}>{children}</Box>
);
const Pila = ({ gap, children, as, sx }) => (
  <Box component={as} sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, gap, ...sx }}>{children}</Box>
);

/* ==================================================================
   INICIO
   ================================================================== */
export const HERO_CHIPS = ['Todo', 'Producto', 'Servicio', 'Área', 'Método', 'Fecha', 'Equipo', 'Estado'];

export function Inicio({ scope, setScope, onBuscar }) {
  const [q, setQ] = React.useState('');
  const vigentes = D.biblioteca.filter((a) => a.estado === 'Vigente').length;
  const revision = D.biblioteca.filter((a) => a.estado === 'Requiere revisión');
  const kpis = [
    { icono: 'system-search', label: 'Investigaciones', valor: D.investigaciones.length, cap: '1 discovery + 1 antecedente' },
    { icono: 'system-lightbulb', label: 'Insights registrados', valor: 3, cap: 'Licencias médicas' },
    { icono: 'system-copy', label: 'Artefactos', valor: D.biblioteca.length, cap: 'Personas, journeys y blueprint' },
    { icono: 'system-check-box', label: 'Vigentes', valor: vigentes, cap: 'Con evidencia en entrevistas' },
    { icono: 'system-clock', label: 'Requieren revisión', valor: revision.length, cap: revision.length ? revision[0].nombre : '—' },
  ];
  const pasos = [['Research', '2 estudios'], ['Evidencia', '4 entrevistas'], ['Insights', '3 hallazgos'], ['Artefactos', '9 piezas'], ['Decisiones', 'Por registrar']];
  const sep = <Box sx={{ height: 0, flex: 'none', position: 'relative', '&::after': { content: '""', position: 'absolute', left: 0, right: 0, top: 0, height: STK.xs, background: v('border--base--secondary') } }} />;

  return (
    <Contenido gap={SP['3xl']}>
      <Pila gap={SP.xl}>
        <PageHeader sub="Conocimiento de nuestros afiliados para tomar mejores decisiones.">
          Centro de <T v={TITULO.pagina} c="brand" as="span">UX Research</T>
        </PageHeader>
        <Box component="form" role="search" onSubmit={(e) => { e.preventDefault(); onBuscar(q); }} sx={{
          display: 'flex', flexDirection: 'column', gap: SP.lg, p: SP['2xl'],
          background: v('surface--base--secondary'), borderRadius: RAD.lg,
        }}>
          <Pila gap={SP.xs}>
            <T v="bodyMdMedium" c="sec">Repositorio del equipo UX</T>
            <T v={TITULO.hero} as="h2">¿Qué quieres encontrar hoy?</T>
          </Pila>
          <Chips label="Buscar en" options={HERO_CHIPS} value={scope} onChange={setScope} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: SP.md }}>
            <NeoTextField aria-label="Buscar en el Centro de UX Research" iconLeft="system-search" type="search"
              autoComplete="off" placeholder="Busca investigaciones, insights, personas, journeys, servicios…"
              value={q} onChange={(e) => setQ(e.target.value)} sx={{ flex: '1 1 0', minWidth: 0 }} />
            {/* system/primary/medium. Brand es solo para hero, landing y campañas, no para formularios.
                Primaria: una por contenedor, sin contar la barra superior (criterio de Atlassian; decisión del
                2026-12-09). El secundario sobre el gris del bloque se perdía (relleno 1,14:1). */}
            <NeoButton type="submit" variant="primary" size="medium" label={<Tx>Buscar</Tx>} />
          </Box>
        </Box>
      </Pila>

      <Pila as="section" gap={SP.lg}>
        <SecHead title="Estado del repositorio" />
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: SP.lg, p: SP.xl, borderRadius: RAD.lg, border: BORDE }}>
          {kpis.map((k, i) => (
            <React.Fragment key={k.label}>
              {i ? <Box sx={{ width: STK.xs, alignSelf: 'stretch', flex: 'none', background: v('border--base--secondary') }} /> : null}
              <Pila gap={SP.sm} sx={{ flex: '1 1 0' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: SP.sm }}>
                  <Icon id={k.icono} size={20} tone="secondary" />
                  <T v="bodyMdMedium" c="sec" as="span">{k.label}</T>
                </Box>
                <T v={TITULO.cifra}>{k.valor}</T>
                <T v="captionSmRegular" c="sec">{k.cap}</T>
              </Pila>
            </React.Fragment>
          ))}
        </Box>
      </Pila>

      <Pila as="section" gap={SP.lg}>
        <SecHead title="Flujo de conocimiento" />
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP['2xl'], borderRadius: RAD.lg }}>
          {pasos.map(([t, s], i) => (
            <React.Fragment key={t}>
              {i ? <Box component="span" sx={{ display: 'flex' }}><Icon id="system-nav-right" size={16} tone="brand" /></Box> : null}
              <Pila sx={{ p: `${SP.md} ${SP.sm}`, borderRadius: RAD.md, background: v('fill--base--default') }}>
                <T v="bodyLgBold">{t}</T>
                <T c="sec">{s}</T>
              </Pila>
            </React.Fragment>
          ))}
        </Box>
      </Pila>

      <Box sx={{ display: 'flex', alignItems: 'stretch', gap: SP.xl }}>
        <Panel icon="brand-conversation" title="Investigaciones recientes" link={{ label: 'Ver todas', href: '#investigaciones' }}>
          <Box sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', p: `${SP.md} ${SP.xl}`, background: v('surface--base--default') }}>
            <Pila gap={SP.sm}>
              {D.investigaciones.map((r, i) => (
                <React.Fragment key={r.id}>
                  {i ? sep : null}
                  <Box component="a" href={`#detalle-${r.id}?desde=investigaciones`} sx={{
                    ...interactivo, display: 'flex', alignItems: 'flex-start', gap: SP.md, py: SP.lg, width: '100%',
                    /* sin hover (decisión del 2026-12-09): solo las filas de tabla lo tienen.
                       El foco de teclado se extiende space/sm fuera de la fila, sin mover el texto. */
                    borderRadius: RAD.md,
                    '&:focus-visible': { boxShadow: anilloFoco(SP.sm) },
                  }}>
                    <Pila gap={SP.xs} sx={{ flex: '1 1 0' }}>
                      <T v="bodyLgBold">{r.nombre}</T>
                      <T c="sec">{r.resumen}</T>
                    </Pila>
                    <Estado estado={r.estado} />
                  </Box>
                </React.Fragment>
              ))}
            </Pila>
          </Box>
        </Panel>
        <Panel icon="brand-sparkles" title="Insights destacados" link={{ label: 'Ver todos', href: '#insights' }}>
          <Box sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', px: SP.xl, background: v('surface--base--default') }}>
            <Pila gap={SP.sm}>
              {D.insights.map((s, i) => (
                <React.Fragment key={s.texto}>
                  {i ? sep : null}
                  <Box sx={{ display: 'flex', gap: SP.md, py: SP.lg }}>
                    <Box sx={{ width: STK.md, flex: 'none', alignSelf: 'stretch', borderRadius: RAD.pill, background: v('fill--deco--6--solid') }} />
                    <Pila gap={SP.xs} sx={{ flex: '1 1 0' }}>
                      <T v="bodyLgMedium">{s.texto}</T>
                      <T c="sec">{s.fuente}</T>
                    </Pila>
                  </Box>
                </React.Fragment>
              ))}
            </Pila>
          </Box>
        </Panel>
      </Box>

      <Pila as="section" gap={SP.lg}>
        <SecHead title="Artefactos reutilizables" link={{ label: 'Ver biblioteca', href: '#biblioteca' }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: `${SP.lg} ${SP.xl}` }}>
          {D.accesos.map((a) => (
            <Box key={a.nombre} component="a" href={`#${a.destino}`} sx={{
              ...interactivo, ...hoverTarjeta, display: 'flex', alignItems: 'center', gap: SP.md, p: SP.lg,
              borderRadius: RAD.md, border: BORDE, background: v('surface--base--default'),
            }}>
              <Tile deco={a.deco} icon={a.icono} />
              <T v="bodyLgMedium" as="span" sx={{ flex: '1 1 0', minWidth: 0 }}>{a.nombre}</T>
              <T v="bodyMdBold" c="sec" as="span">{a.total}</T>
              <Icon id="system-chevron-right" size={16} tone="secondary" />
            </Box>
          ))}
        </Box>
      </Pila>
    </Contenido>
  );
}

function Panel({ icon, title, link, children }) {
  return (
    <Box component="section" sx={{
      flex: '1 1 0', minWidth: 0, minHeight: MEDIDAS.panelAltoMin, display: 'flex', flexDirection: 'column',
      borderRadius: RAD.lg, overflow: 'hidden', border: BORDE,
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: SP.lg, p: `${SP.lg} ${SP.xl}`, background: v('fill--base--light') }}>
        <Icon id={icon} size={32} />
        <SecHead title={title} link={link} small />
      </Box>
      {children}
    </Box>
  );
}

/* Buscar desde Inicio: lleva a la pantalla donde está el resultado */
export function destinoBusqueda(q, scope) {
  if (!q) return 'biblioteca';
  const orden = (scope === 'Área' || scope === 'Método')
    ? ['investigaciones', 'biblioteca', 'todos-los-artefactos']
    : ['biblioteca', 'investigaciones', 'todos-los-artefactos'];
  const m = {
    'biblioteca': () => D.biblioteca.some((a) => has(`${a.nombre} ${a.tipo} ${a.estado}`, q)),
    'investigaciones': () => D.investigaciones.some((r) => has([r.nombre, r.area, r.responsable, r.metodo].join(' '), q)),
    'todos-los-artefactos': () => D.plantillas.some((p) => has(`${p.nombre} ${p.desc} ${p.etapa}`, q)),
  };
  return `${orden.find((r) => m[r]()) || 'biblioteca'}?q=${encodeURIComponent(q)}`;
}

/* ==================================================================
   INVESTIGACIONES
   ================================================================== */
const INV_METODOS = ['Todas', 'Test de usabilidad', 'Entrevistas', 'Encuesta', 'Benchmark', 'Análisis de datos'];

function Aprendimos({ tono }) {
  const cifras = [['Entrevistas', '4', 'Afiliadas (n=4)'], ['Satisfacción LM', '3,2/5', 'Licencias médicas'], ['Artefactos', '9', 'Personas, journeys y blueprint']];
  return (
    <Box component="section" sx={{
      display: 'flex', alignItems: 'flex-start', gap: SP['3xl'], py: SP.xl,
      background: v('fill--base--default'), borderRadius: RAD.lg,
    }}>
      {/* ancho de Figma; bajo 1440 cede ancho para que las cifras no partan su etiqueta */}
      <Box sx={{ flex: `0 1 ${MEDIDAS.aprendimosTexto}px`, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: SP.sm }}>
        <Clase label="Discovery · Licencias médicas" />
        <T v={TITULO.seccion} as="h2">Qué aprendimos de las entrevistas</T>
        <T v="bodyLgRegular">Cuatro afiliadas contaron su experiencia con licencias médicas. Los resultados alimentan los 6 user personas, los journeys de El primerizo y Mamá Esencial, y el service blueprint.</T>
      </Box>
      <Box sx={{ flex: '1 1 0', minWidth: MEDIDAS.aprendimosCifrasMin, alignSelf: 'stretch', display: 'flex', gap: SP.lg }}>
        {cifras.map(([l, n, c]) => (
          <Pila key={l} gap={SP.sm} sx={{ flex: '1 1 0', p: SP.md, borderRadius: RAD.md, background: v(`fill--semantic--${tono}--soft`) }}>
            <T v="bodyMdMedium" c="sec">{l}</T>
            <T v={TITULO.cifra}>{n}</T>
            <T v="captionSmRegular" c="sec">{c}</T>
          </Pila>
        ))}
      </Box>
    </Box>
  );
}

export const INV_DEF = { q: '', estado: 'Todos', area: 'Todas', metodo: 'Todas' };
export function Investigaciones({ st, set, limpiar }) {
  const filas = D.investigaciones.filter((r) =>
    has([r.nombre, r.area, r.responsable, r.metodo].join(' '), st.q) &&
    (st.estado === 'Todos' || r.estado === st.estado) &&
    (st.area === 'Todas' || r.area === st.area) &&
    (st.metodo === 'Todas' || r.metodoFiltro === st.metodo));
  return (
    <Contenido>
      <PageHeader sub="Registro de todas las investigaciones UX del equipo, con su método, área y estado.">Investigaciones</PageHeader>
      <Filtros>
        <Buscar placeholder="Nombre, área o responsable" value={st.q} onChange={(x) => set('q', x)} />
        <Selector label="Estado" options={['Todos', 'En curso', 'Antecedente']} value={st.estado} onChange={(x) => set('estado', x)} />
        <Selector label="Área" options={['Todas', 'Licencias médicas', 'Experiencia afiliado']} value={st.area} onChange={(x) => set('area', x)} />
      </Filtros>
      <Resultados>
        <Chips label="Método" options={INV_METODOS} value={st.metodo} onChange={(x) => set('metodo', x)} />
        <Resultados>
          <Conteo>{plural(filas.length, 'investigación', 'investigaciones')}</Conteo>
          {filas.length ? (
            <Tabla label="Investigaciones"
              columnas={[
                { label: 'Investigación', main: true, min: 200 }, { label: 'Método', w: 150, min: 120 }, { label: 'Área', w: 150, min: 132 },
                { label: 'Fecha', w: 110, min: 92 }, { label: 'Responsable', w: 120, min: 88 }, { label: 'Estado', w: 120, min: 112 },
              ]}
              filas={filas.map((r) => ({
                key: r.id, href: `#detalle-${r.id}?desde=investigaciones`,
                celdas: [r.nombre, r.metodo, r.area, r.fecha, r.responsable, <Estado estado={r.estado} />],
              }))} />
          ) : <SinResultados onLimpiar={limpiar} />}
        </Resultados>
      </Resultados>
      <Pila gap={SP['2xl']}>
        <Aprendimos tono="info" />
        <Box sx={{ height: STK.xs, flex: 'none', background: v('border--base--secondary') }} />
        <Aprendimos tono="success" />
      </Pila>
    </Contenido>
  );
}

/* ==================================================================
   TODOS LOS ARTEFACTOS (plantillas)
   ================================================================== */
const ETAPAS = ['Todas', 'Planificar', 'Investigar', 'Sintetizar', 'Diseñar el servicio'];
export const TODOS_DEF = { q: '', etapa: 'Todas' };
export function TodosArtefactos({ st, set, limpiar, onSnack }) {
  const items = D.plantillas.filter((p) => has(`${p.nombre} ${p.desc}`, st.q) &&
    (st.etapa === 'Todas' || p.etapa === st.etapa || p.etapa === 'Todas las etapas'));
  return (
    <Contenido>
      <PageHeader sub="Plantillas y artefactos del equipo de diseño, listos para usar en FigJam.">Todos los artefactos</PageHeader>
      <Pila gap={SP['2xl']}>
        <Filtros>
          <Buscar placeholder="Plantilla o artefacto" value={st.q} onChange={(x) => set('q', x)} />
          <Selector label="Etapa" options={ETAPAS} value={st.etapa} onChange={(x) => set('etapa', x)} />
        </Filtros>
        <Resultados>
          <Chips label="Etapa" options={ETAPAS} value={st.etapa} onChange={(x) => set('etapa', x)} />
          <Resultados>
            <Conteo>{plural(items.length, 'plantilla', 'plantillas')}</Conteo>
            {items.length ? (
              <Box sx={grilla}>
                {items.map((p) => {
                  const destino = p.destino
                    ? { component: 'a', href: `#${p.destino}` }
                    : { component: 'button', type: 'button', onClick: () => onSnack(`La plantilla «${p.nombre}» se abre en FigJam: el enlace aún no está conectado.`) };
                  return (
                    <Box key={p.id} {...destino} sx={{ ...tarjeta, gap: SP.md, minHeight: MEDIDAS.plantillaAltoMin, p: SP.xl, borderRadius: RAD.md }}>
                      <Pila gap={SP.md}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP.md }}>
                          <Tile deco={p.deco} icon={p.icono} />
                          <Clase label={p.etapa} />
                        </Box>
                        <TextoTarjeta titulo={p.nombre} desc={p.desc} />
                      </Pila>
                      <PieTarjeta texto={p.meta} />
                    </Box>
                  );
                })}
              </Box>
            ) : <SinResultados onLimpiar={limpiar} />}
          </Resultados>
        </Resultados>
      </Pila>
    </Contenido>
  );
}

/* ==================================================================
   BIBLIOTECA
   ================================================================== */
export const BIB_DEF = { q: '', estado: 'Todos', proyecto: 'Todos', tipo: 'Todos' };
export function Biblioteca({ st, set, limpiar }) {
  const filas = D.biblioteca.filter((a) => has(a.nombre, st.q) && (st.estado === 'Todos' || a.estado === st.estado) &&
    (st.proyecto === 'Todos' || a.proyecto === st.proyecto) && (st.tipo === 'Todos' || a.tipo === st.tipo));
  return (
    <Contenido>
      <PageHeader sub="Todos los artefactos y documentos creados por el equipo.">Biblioteca</PageHeader>
      <Pila gap={SP['2xl']}>
        <Filtros>
          <Buscar placeholder="Nombre del artefacto" value={st.q} onChange={(x) => set('q', x)} />
          <Selector label="Estado" options={['Todos', 'Vigente', 'Requiere revisión', 'Por completar']} value={st.estado} onChange={(x) => set('estado', x)} />
          <Selector label="Proyecto" options={['Todos', D.PROYECTO]} value={st.proyecto} onChange={(x) => set('proyecto', x)} />
        </Filtros>
        <Resultados>
          <Chips label="Tipo" options={['Todos', 'User persona', 'Journey Map', 'Service Blueprint']} value={st.tipo} onChange={(x) => set('tipo', x)} />
          <Resultados>
            <Conteo>{`${plural(filas.length, 'artefacto', 'artefactos')} · ${D.PROYECTO}`}</Conteo>
            {filas.length ? <TablaArtefactos filas={filas} desde="biblioteca" /> : <SinResultados onLimpiar={limpiar} />}
          </Resultados>
        </Resultados>
      </Pila>
    </Contenido>
  );
}

/* ==================================================================
   JOURNEYS Y BLUEPRINTS
   ================================================================== */
export const JB_DEF = { tipo: 'Todos' };
export function Journeys({ st, set, limpiar }) {
  const n = (t) => D.journeys.filter((j) => t === 'Todos' || j.tipo === t).length;
  const opts = ['Todos', 'Journey Map', 'Service Blueprint'];
  const items = D.journeys.filter((j) => st.tipo === 'Todos' || j.tipo === st.tipo);
  return (
    <Contenido>
      <PageHeader sub="Mapas de experiencia y planos de servicio del equipo.">Journeys y blueprints</PageHeader>
      <Resultados>
        <Chips label="Tipo" options={opts} labels={opts.map((o) => `${o} (${n(o)})`)} value={st.tipo} onChange={(x) => set('tipo', x)} />
        <Resultados>
          <Conteo>{`${plural(items.length, 'artefacto', 'artefactos')} · ${D.PROYECTO}`}</Conteo>
          {items.length ? (
            <Pila gap={SP.xl}>
              <Box sx={grilla}>
                {items.map((j) => {
                  const bp = j.tipo === 'Service Blueprint';
                  return (
                    <Box key={j.id} component="a" href={`#detalle-${j.id}?desde=journeys-y-blueprints`} sx={{ ...tarjeta, borderRadius: RAD.lg }}>
                      <Box sx={{
                        height: MEDIDAS.journeyPreview, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        p: `${SP.md} ${SP.xl}`, background: v(`fill--deco--${bp ? 2 : 1}--soft`),
                      }}>
                        <Tile icon={bp ? 'system-checklist' : 'system-map'} size="lg" pending={j.estado === 'Por completar'} />
                      </Box>
                      <Box sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', gap: SP.md, p: SP.xl, background: v('surface--base--default') }}>
                        <Pila gap={SP.md}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: SP.md }}>
                            <Clase label={j.tipo} />
                            <Estado estado={j.estado} />
                          </Box>
                          <TextoTarjeta titulo={j.nombre} desc={j.desc} />
                        </Pila>
                        <PieTarjeta texto={j.meta} />
                      </Box>
                    </Box>
                  );
                })}
              </Box>
              <TablaArtefactos filas={items} desde="journeys-y-blueprints" nombreKey="nombreTabla" />
            </Pila>
          ) : <SinResultados onLimpiar={limpiar} />}
        </Resultados>
      </Resultados>
    </Contenido>
  );
}

/* ==================================================================
   PERSONAS Y SEGMENTOS
   ================================================================== */
const PER_CHIPS = { 'Todos': null, 'Vigentes': 'Vigente', 'Requieren revisión': 'Requiere revisión' };
export const PER_DEF = { q: '', proyecto: 'Todos', estado: 'Todos' };
export function Personas({ st, set, limpiar }) {
  const items = D.personas.filter((p) => has(`${p.nombre} ${p.cita}`, st.q) &&
    (st.proyecto === 'Todos' || st.proyecto === D.PROYECTO) &&
    (!PER_CHIPS[st.estado] || p.estado === PER_CHIPS[st.estado]));
  return (
    <Contenido>
      <PageHeader sub="Arquetipos de afiliados construidos con evidencia de entrevistas, SAC y NPS.">Personas y segmentos</PageHeader>
      <Pila gap={SP['2xl']}>
        <Filtros>
          <Buscar placeholder="Nombre o segmento" value={st.q} onChange={(x) => set('q', x)} />
          <Selector label="Proyecto" options={['Todos', D.PROYECTO]} value={st.proyecto} onChange={(x) => set('proyecto', x)} />
        </Filtros>
        <Resultados>
          <Chips label="Estado" options={Object.keys(PER_CHIPS)} value={st.estado} onChange={(x) => set('estado', x)} />
          <Resultados>
            <Conteo>{`${plural(items.length, 'user persona', 'user personas')} · ${D.PROYECTO}`}</Conteo>
            {items.length ? (
              <Box sx={grilla}>
                {items.map((p) => (
                  <Box key={p.id} component="a" href={`#detalle-${p.id}?desde=personas-y-segmentos`} sx={{ ...tarjeta, borderRadius: RAD.lg }}>
                    <Box sx={{ position: 'relative', height: MEDIDAS.personaAlto, overflow: 'hidden', flex: 'none', background: v('fill--base--light') }}>
                      <Box component="img" src={p.img} alt="" width={MEDIDAS.personaAncho} height={MEDIDAS.personaAlto} sx={{
                        position: 'absolute', left: '50%', top: 0, width: `${MEDIDAS.personaAncho}px`, height: MEDIDAS.personaAlto, maxWidth: 'none', transform: 'translateX(-50%)',
                      }} />
                    </Box>
                    <Box sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: SP.md, p: SP.xl, background: v('surface--base--default') }}>
                      <Pila gap={SP.md}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}><Estado estado={p.estado} /></Box>
                        <T v="bodyLgBold">{p.nombre}</T>
                        <T c="sec">{p.cita}</T>
                      </Pila>
                      <PieTarjeta texto={p.validacion} />
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : <SinResultados onLimpiar={limpiar} />}
          </Resultados>
        </Resultados>
      </Pila>
    </Contenido>
  );
}

/* ==================================================================
   PANTALLA PENDIENTE (destinos sin diseño en Figma)
   ================================================================== */
export function Pendiente({ titulo }) {
  return (
    <Contenido>
      <PageHeader>{titulo}</PageHeader>
      <NeoEmptyState
        icon={<Icon id="system-clock" size={32} />}
        title="Esta pantalla aún no está diseñada"
        description="Está en la arquitectura del Centro de UX Research, pero todavía no tiene diseño en Figma."
        actions={<NeoButton variant="secondary" size="medium" label={<Tx>Volver</Tx>}
          onClick={() => { if (history.length > 1) history.back(); else location.hash = '#inicio'; }} />}
      />
    </Contenido>
  );
}
