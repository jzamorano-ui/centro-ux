# Centro UX Research — Isapre Esencial · POC

> **Esto es una POC (prueba de concepto), no un producto.** El prototipo navegable sirve para validar el
> flujo y las pantallas del Centro de UX Research con el design system Neo. No guarda datos, no se conecta a
> ningún sistema y sus contenidos son de ejemplo. Los destinos que aún no tienen diseño muestran una pantalla
> «aún no está diseñada».
>
> **Ver la POC:** https://jzamorano-ui.github.io/centro-ux/ · solo desktop, de 1280 a 1920 px.
> Código y detalles en [`prototipo/`](prototipo/).

Proyecto interno del equipo UX para centralizar el conocimiento sobre nuestros usuarios y ponerlo al servicio de las decisiones de producto y negocio.

## Objetivo general

Centralizar, estandarizar y democratizar el conocimiento sobre nuestros usuarios (afiliados, beneficiarios, ejecutivos y canales) para que las células de producto y las áreas de negocio de Esencial tomen decisiones basadas en evidencia, evitando duplicar esfuerzos y reduciendo el riesgo de construir lo equivocado.

## Objetivos específicos

1. **Consolidar.** Reunir en un único repositorio los estudios, hallazgos e insights existentes (research, analítica, SAC, feedback de Sucursal Virtual) con una taxonomía común que permita encontrarlos en minutos.
2. **Estandarizar.** Definir protocolo, plantillas y criterios de calidad para que cualquier célula planifique, ejecute y documente research con el mismo nivel de rigor.
3. **Automatizar.** Automatizar las etapas repetitivas del proceso (registro, etiquetado, síntesis inicial y difusión) para liberar tiempo de análisis y criterio.
4. **Conectar con decisiones.** Vincular cada insight con las iniciativas del roadmap (Cambio de plan, Conecta, Reembolsos, Licencias médicas) y hacer trazable qué evidencia respalda cada decisión.
5. **Instalar cultura.** Crear rituales de difusión y capacitación para POs, designers y negocio que instalen el hábito de «entender antes de decidir».

## Qué es

- Un repositorio vivo y buscable de conocimiento sobre usuarios.
- Un sistema: proceso + plantillas + taxonomía + rituales.
- Una fuente de evidencia compartida por POs, diseño y negocio.
- Un servicio transversal que habilita a las células a investigar con autonomía.
- El puente entre insights y decisiones del roadmap.
- La memoria institucional del equipo UX.

## Qué no es

- Un archivo de informes y PDFs que nadie vuelve a abrir.
- Un equipo que hace todo el research por las células (cuello de botella).
- Un reemplazo de la analítica o BI: los complementa con el «por qué».
- Un trámite o aprobación obligatoria antes de diseñar.
- Una herramienta: es una práctica (la herramienta es solo el medio).
- Research para validar decisiones ya tomadas.

## Alcance

### Usuarios
Las células de producto y las áreas de negocio de Esencial: POs, designers y negocio.

### Modelo de contenido
Cuatro tipos de contenido: **Investigación**, **Evidencia**, **Insight** y **Artefacto**.

### Arquitectura de información

Según el diagrama del FigJam (cada pantalla con la pantalla de la que sale):

| Nivel | Pantalla | Sale de |
|---|---|---|
| Inicio | Inicio / Dashboard | — |
| 1 · Secciones principales | Investigaciones (lista) · Insights · Todos los artefactos · Evidencias · Administración | Inicio |
| 2 · Subpáginas | Nueva investigación (formulario) | Investigaciones |
| | Journeys & Blueprints · Personas & Segmentos | Todos los artefactos |
| | Biblioteca | Evidencias |
| 3 · Detalle | Detalle de investigación | Nueva investigación |
| 4 · Vista con pestañas | Resumen · Evidencia · Insights · Artefactos | Detalle de investigación |

### Flujo de uso

1. Surge una necesidad de conocimiento y se busca en el Centro.
2. Si existe conocimiento vigente y es suficiente, se usa para tomar la decisión.
3. Si no existe o no basta: se define el problema y el objetivo, se elige el método, se ejecuta la investigación, se documenta la evidencia y se sintetizan los insights.
4. Si genera un artefacto reutilizable, se crea o actualiza; luego se publica en el Centro con estado **Vigente**.
5. Un ciclo de revisión periódica marca el contenido como **Requiere actualización** cuando corresponde, lo que dispara una nueva revisión.

El flujo marca un **Agente IA** en seis pasos: revisar si existe conocimiento vigente, documentar evidencia, crear o actualizar el artefacto, publicar en el Centro, el ciclo de revisión periódica y marcar como «Requiere actualización».

### Automatización
- Automatizar las etapas repetitivas del proceso: registro, etiquetado, síntesis inicial y difusión.
- Idea en exploración: un agente o skill que tome un user persona de FigJam, lo convierta en un archivo .md y revise un flujo diseñado en Figma para responder qué fricciones tendría ese persona y si el flujo cubre sus necesidades. El resultado es un informe .md. Falta crear el listado de preguntas.

## Medición del éxito

| Dimensión | Métricas |
|---|---|
| **Adopción** | % de células que consultan el Centro al iniciar una iniciativa (meta: 80 % a 6 meses) · usuarios activos mensuales (designers, POs y negocio) · % de estudios con plantilla estándar |
| **Eficiencia y reutilización** | Tiempo para encontrar evidencia (meta: menos de 5 min) · tasa de reutilización de insights en más de una iniciativa · research duplicado evitado · tiempo de ciclo desde la planificación hasta el insight publicado |
| **Impacto en decisiones** | % de iniciativas con evidencia vinculada en su brief, Lean Inception o roadmap · decisiones respaldadas o cambiadas por insights · % de recomendaciones de research que llegan a producción |
| **Calidad y satisfacción** | Satisfacción de stakeholders (CSAT interno o encuesta trimestral sobre la utilidad del Centro) · completitud de insights (fuente, fecha, segmento y nivel de confianza) · frescura: % de insights revisados en los últimos 12 meses |

## Etapas (2026)

El roadmap va de octubre a diciembre en dos etapas: **Etapa 1 · Estrategia y Discovery** (octubre) y **Etapa 2 · Ideación y Diseño** (noviembre–diciembre).

- **Octubre:** flujo de procesos + sitemap · reunión con ciberseguridad por la conexión con Loop · inventario semilla del research existente en Loop · matriz manual vs. automatizado (Agente IA) · modelo de contenido.
- **Entre fines de octubre e inicios de noviembre:** wireframes nivel 1–3 del Centro · liberación de los artefactos User persona + CJM.
- **Noviembre:** liberación del artefacto Service Blueprint.
- **De fines de octubre a inicios de diciembre:** ejercicios prácticos con diseñadores.
- **De noviembre a mediados de diciembre:** automatización del Centro de Research (pruebas en Obsidian).
- **Diciembre:** APOC Centro UX con Claude · definición de la carga del piloto · piloto con 3–5 investigaciones reales · test con usuarios internos · iterar y especificar automatizaciones · ficha de proyecto + métricas de éxito · validación del MVP con UX Lead · readout a stakeholders + plan 2027.

## Fuentes

- FigJam «Centro de UXR» (objetivos, arquitectura de información, flujo de uso y roadmap): https://www.figma.com/board/4HDk0Apl3Tp3jEYV0zxwkL/Centro-de-UXR
- Figma «Centro UX Research Esencial» (pantallas): https://www.figma.com/design/P6Bf9DOJDielT5eFrUut8n/Centro-UX-Research-Esencial
