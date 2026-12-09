# Centro de UX Research · POC navegable

> **POC (prueba de concepto).** No es código de producción: no guarda datos ni se conecta a ningún sistema.
> Sirve para validar el flujo y las pantallas con el design system Neo.
> Verla en línea: https://jzamorano-ui.github.io/centro-ux/

Las 6 pantallas de Figma (archivo «Centro UX Research Esencial», sección `210:21056`) armadas en React
sobre el **theme Neo MUI** (`@neo-design/mui` 2.1.1). Solo desktop: de 1280 a 1920 px, con 1440 como
referencia exacta de Figma.

## Abrirlo

Doble clic en `index.html`. Funciona sin servidor y sin internet: la fuente Noto Sans, los íconos y las
ilustraciones van dentro de `dist/`, que se versiona ya compilado para que cualquiera del equipo lo abra.

## Reconstruirlo después de editar `src/`

```sh
node build.mjs          # producción
node build.mjs --dev    # desarrollo: muestra en consola los avisos de Neo
```

No hay que instalar nada. El build usa las dependencias ya instaladas en el repo de Neo
(`~/Documents/DS/neo/node_modules`): react, @mui/material, @emotion, @neo-design/* y esbuild.
Si el repo está en otra ruta: `NEO_REPO=/ruta/al/neo node build.mjs`.

## Qué hay en `src/`

| archivo | qué hace |
|---|---|
| `main.jsx` | monta el theme como pide `docs/dev/INTEGRATION.md` §2: Noto Sans 400/500/700, `ThemeProvider` + `CssBaseline` y el sprite de íconos |
| `App.jsx` | barra lateral (`NeoSidebar`), barra superior, rutas por hash y snackbar |
| `screens.jsx` | las 6 pantallas y la pantalla «aún no está diseñada» |
| `ui.jsx` | piezas compartidas: tabla, tarjetas, filtros y encabezados |
| `data.js` | textos y datos, iguales a Figma |
| `neo-ajustes.js` | los únicos ajustes al theme (ver abajo) |
| `texto-figma.js` | redondea hacia arriba el ancho de los textos, como Figma |

Los componentes de Neo se usan tal cual: `NeoSidebar`, `NeoBreadcrumbs`, `NeoLink`, `NeoButton`,
`NeoButtonIcon`, `NeoChipsGroup`, `NeoTextField`, `NeoSelect`, `NeoBadge`, `NeoTag`, `NeoEmptyState`
y `NeoSnackbar`. Neo no tiene tabla, tarjetas ni KPIs: esas piezas se arman con `Box`, las variantes
tipográficas de Neo y los tokens semánticos.

## Tokens: nada fijo

Todo valor visual sale de un token de Neo (las CSS vars que inyecta `CssBaseline`) o del theme MUI de Neo.
Los atajos están al comienzo de `ui.jsx`:

| atajo | tokens |
|---|---|
| `SP` | `--neo-space-*` (none … 6xl) |
| `RAD` | `--neo-radius-*` |
| `STK` | `--neo-stroke-*` y `focus-ring-width` |
| `ICO` | `--neo-icon-size-*`, por px como en Figma |
| `anilloFoco`, `FOCO_INTERIOR` | el mismo anillo de foco que dibujan los componentes Neo |
| `anima` | duraciones y curvas de `theme.transitions` (Neo no tiene tokens de movimiento) |

Colores: solo tokens semánticos (`surface/*`, `fill/*`, `text/*`, `icon/*`, `border/*`, `focus/*`). Sombras:
`--neo-elevation-*`. Menú y select: `--neo-menu-min-width`.

Las medidas de Figma que Neo no tiene como token están juntas y con nombre en `MEDIDAS` (alto de paneles,
vista previa de journeys, ilustración de personas, ancho mínimo de 1280). No se disfrazan con sumas de tokens.

## Escala tipográfica

Igual en Figma y en código, todos estilos de Neo: **24 · 20 · 18 · 16 · 14 · 12**.

| rol | estilo |
|---|---|
| título de página (h1) | Title/lg-Bold 24/32 |
| encabezado de sección, pregunta del hero, cifra de KPI | Title/md-Bold 20/28 |
| encabezado de panel («Investigaciones recientes», «Insights destacados») | Title/sm-Bold 18/26 |
| título de tarjeta, fila o paso | Body/lg-Bold 16/24 |
| cuerpo | Body/lg-Regular 16 · Body/md-Regular 14 |
| etiquetas, conteos, encabezados y celdas de tabla | Body/md-Medium 14 |
| caption | Caption/sm-Regular 12 |

Los roles de título viven en la tabla `TITULO` de `ui.jsx`: cambiar la escala es cambiar esa tabla.
Ningún texto lleva `fontSize`, `fontWeight` ni `lineHeight` sueltos.

## Comportamiento

- **Solo el contenido se desliza.** La barra lateral y la barra superior (migas y botones) quedan fijas.
  Al desplazar, la barra superior toma `--neo-elevation-sm`.
- **Hover, según las reglas de Neo** (`docs/MUI-RULES.md`, investigaciones 0041 y 0042). Todo hover lleva la
  guarda `(hover: hover)`.
  - Filas de tabla: fondo `fill/tertiary/hover`; presionada, `fill/tertiary/active`.
  - Tarjetas enteras clicables: suben a `elevation/sm`.
  - Lo estático, y las filas de «Investigaciones recientes», no tiene hover.
- **Botones:** una acción primaria por contenedor; la barra superior no cuenta (criterio de Atlassian).
  Por eso «Buscar» del inicio es system/primary/medium aunque la barra superior tenga «Agregar
  investigación». Brand no se usa: Neo lo reserva para hero, landing y campañas, no para formularios. El
  secundario no sirve sobre el gris del bloque de búsqueda: su relleno da 1,14:1.
- **Snackbar:** abajo a la derecha; se cierra solo a los 5 s.
- **Perfil de la barra lateral:** solo se muestra. No lleva menú ni chevron.

## Ajustes al theme (`src/neo-ajustes.js`)

En la versión 2.1.1, el theme se aparta de su propio contrato en dos puntos:

1. **Tag y badge de estado:** el contrato dice trazo interior y 28 px de alto. El theme suma el borde
   y miden 30 × (ancho + 2).
2. **Chip:** al master de Figma le faltan el mínimo de 80 px y el trazo interior. «Todas» medía 65 px en
   vez de 80 y la fila de chips quedaba 8 px corrida.

El archivo los corrige sin tocar colores ni tipografía. Cuando Neo los corrija, se borra el archivo y
`main.jsx` vuelve a importar `theme` desde `@neo-design/mui`.

## Rutas

`#inicio` · `#investigaciones` · `#todos-los-artefactos` · `#biblioteca` · `#journeys-y-blueprints` ·
`#personas-y-segmentos`. Los filtros quedan en la URL, por ejemplo
`#biblioteca?tipo=Journey%20Map&estado=Vigente`. Los destinos sin diseño en Figma (Evidencias, Insights,
el detalle de cada artefacto y «Nueva investigación») muestran una pantalla «aún no está diseñada».
