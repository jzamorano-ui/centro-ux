/* Contenido del prototipo: textos y datos exactos de las pantallas de Figma
   (sección 210:21056 del archivo «Centro UX Research Esencial»). */
import imgPrimerizo from '../assets/personas/el-primerizo.svg';
import imgIndependiente from '../assets/personas/trabajador-independiente.svg';
import imgMama from '../assets/personas/mama-esencial.svg';
import imgCronico from '../assets/personas/paciente-cronico.svg';
import imgDesinformado from '../assets/personas/desinformado-dos-trabajos.svg';
import imgCrisis from '../assets/personas/afiliado-en-crisis.svg';

export const PROYECTO = 'Licencias médicas';

export const investigaciones = [
  {
    id: 'discovery-licencias-medicas',
    nombre: 'Discovery Licencias médicas',
    metodo: 'Entrevistas (n=4)', metodoFiltro: 'Entrevistas',
    area: 'Licencias médicas', fecha: 'Oct 2026', responsable: 'Equipo UX',
    estado: 'En curso', resumen: 'Entrevistas a afiliadas (n=4) · Oct 2026',
  },
  {
    id: 'estudio-blue-place',
    nombre: 'Estudio Blue Place',
    metodo: 'Encuesta', metodoFiltro: 'Encuesta',
    area: 'Experiencia afiliado', fecha: 'Previo a 2024', responsable: 'Blue Place',
    estado: 'Antecedente', resumen: 'Encuesta de satisfacción · previo a 2024',
  },
];

export const personas = [
  { id: 'el-primerizo', nombre: 'El primerizo', estado: 'Vigente',
    cita: '«Primera vez en el sistema: no sabe qué pasa con su licencia ni cuándo le pagan.»',
    validacion: 'Validación media', img: imgPrimerizo },
  { id: 'el-trabajador-independiente', nombre: 'El trabajador independiente (autogestor)', estado: 'Vigente',
    cita: '«Hace todo solo: sin empleador que lo respalde, cada papel depende de él.»',
    validacion: 'Validación alta', img: imgIndependiente },
  { id: 'la-afiliada-mama-esencial', nombre: 'La afiliada Mamá Esencial', estado: 'Vigente',
    cita: '«Necesita saber cuánto y cuándo le pagan para enfocarse en su bebé.»',
    validacion: 'Validación alta', img: imgMama },
  { id: 'el-paciente-cronico', nombre: 'El paciente crónico', estado: 'Requiere revisión',
    cita: '«Lleva tiempo enfermo y siente que el sistema le juega en contra.»',
    validacion: 'Sin evidencia en entrevistas', img: imgCronico },
  { id: 'el-desinformado-con-dos-trabajos', nombre: 'El desinformado con dos trabajos', estado: 'Vigente',
    cita: '«Licencia corta, muchas dudas: quiere saber si se aprobó, si entró y cuándo le depositan.»',
    validacion: 'Validación parcial', img: imgDesinformado },
  { id: 'el-afiliado-en-crisis', nombre: 'El afiliado en crisis', estado: 'Vigente',
    cita: '«En el peor momento, necesita que su Isapre no le falle.»',
    validacion: 'Validación parcial', img: imgCrisis },
];

export const journeys = [
  { id: 'journey-mama-esencial', nombre: 'Journey Mamá Esencial', nombreTabla: 'Journey Mamá Esencial',
    tipo: 'Journey Map', estado: 'Vigente',
    desc: 'La afiliada Mamá Esencial · Licencia pre y postnatal', meta: '6 etapas, de Emisión a Pago' },
  { id: 'journey-el-primerizo', nombre: 'Journey El primerizo', nombreTabla: 'Journey El primerizo',
    tipo: 'Journey Map', estado: 'Por completar',
    desc: 'El primerizo · Primera licencia', meta: 'Etapas de Emisión a Pago' },
  { id: 'service-blueprint-licencias-medicas', nombre: 'Service blueprint Licencias médicas', nombreTabla: 'Service blueprint LM',
    tipo: 'Service Blueprint', estado: 'Vigente',
    desc: 'Lo que ve el afiliado y lo que pasa por dentro', meta: 'Front stage, back stage y sistemas' },
];

/* Biblioteca: mismo orden que la tabla de Figma */
export const biblioteca = personas
  .map((p) => ({ id: p.id, nombre: p.nombre, tipo: 'User persona', estado: p.estado }))
  .concat([
    { id: 'journey-el-primerizo', nombre: 'Journey El primerizo', tipo: 'Journey Map', estado: 'Por completar' },
    { id: 'journey-mama-esencial', nombre: 'Journey Mamá Esencial', tipo: 'Journey Map', estado: 'Vigente' },
    { id: 'service-blueprint-licencias-medicas', nombre: 'Service blueprint Licencias médicas', tipo: 'Service Blueprint', estado: 'Vigente' },
  ])
  .map((a) => ({ ...a, proyecto: PROYECTO, fecha: 'Oct 2026', responsable: 'Equipo UX' }));

/* Todos los artefactos: plantillas. destino = ruta a la que lleva la tarjeta */
export const plantillas = [
  { id: 'roadmap-de-investigacion', nombre: 'Roadmap de investigación', etapa: 'Planificar', deco: 5, icono: 'system-calendar',
    desc: 'Planifica estudios, fechas y responsables del trimestre.', meta: 'Plantilla disponible' },
  { id: 'kick-off', nombre: 'Kick off', etapa: 'Planificar', deco: 5, icono: 'system-compass',
    desc: 'Tablero de inicio de proyecto: objetivos, alcance y supuestos.', meta: 'Plantilla disponible' },
  { id: 'planificacion-de-entrevistas', nombre: 'Planificación de entrevistas', etapa: 'Investigar', deco: 5, icono: 'system-list',
    desc: 'Define qué necesitas saber, perfiles y guion.', meta: 'Plantilla disponible' },
  { id: 'entrevistas', nombre: 'Entrevistas', etapa: 'Investigar', deco: 5, icono: 'system-chat',
    desc: 'Motivaciones, dolores y comportamientos de usuarios.', meta: 'Plantilla disponible' },
  { id: 'benchmark', nombre: 'Benchmark', etapa: 'Investigar', deco: 5, icono: 'system-search',
    desc: 'Comparativas con referentes nacionales e internacionales.', meta: 'Plantilla disponible' },
  { id: 'user-persona', nombre: 'User persona', etapa: 'Sintetizar', deco: 4, icono: 'system-user-circle',
    desc: 'Arquetipos de afiliados con evidencia y métricas.', meta: '6 creados', destino: 'personas-y-segmentos' },
  { id: 'customer-journey-map', nombre: 'Customer Journey Map', etapa: 'Sintetizar', deco: 1, icono: 'system-map',
    desc: 'Etapas, emociones y puntos de dolor de un trámite.', meta: '2 creados', destino: 'journeys-y-blueprints?tipo=Journey%20Map' },
  { id: 'service-blueprint', nombre: 'Service Blueprint', etapa: 'Diseñar el servicio', deco: 2, icono: 'system-checklist',
    desc: 'Lo que ve el afiliado y lo que pasa por dentro.', meta: '1 creado', destino: 'journeys-y-blueprints?tipo=Service%20Blueprint' },
  { id: 'prompts-con-ia', nombre: 'Prompts con IA', etapa: 'Todas las etapas', deco: 3, icono: 'system-chat-typing',
    desc: 'Prompts para completar cada plantilla con IA.', meta: 'Plantilla disponible' },
];

export const insights = [
  { texto: 'Evaluación es la etapa peor evaluada en los dos journeys de licencias médicas.', fuente: 'CJM El primerizo y Mamá Esencial' },
  { texto: '889 reclamos vienen de licencias que quedan en limbo administrativo.', fuente: 'Datos SAC · service blueprint' },
];

export const accesos = [
  { nombre: 'Journey Maps', deco: 1, icono: 'system-map', total: 2, destino: 'journeys-y-blueprints?tipo=Journey%20Map' },
  { nombre: 'Service Blueprints', deco: 2, icono: 'system-checklist', total: 1, destino: 'journeys-y-blueprints?tipo=Service%20Blueprint' },
  { nombre: 'Personas y segmentos', deco: 4, icono: 'system-user-circle', total: 6, destino: 'personas-y-segmentos' },
  { nombre: 'Research Reports', deco: 5, icono: 'system-dictionary', total: 0, destino: 'research-reports' },
  { nombre: 'Insights', deco: 6, icono: 'system-lightbulb', total: 3, destino: 'insights' },
  { nombre: 'Jobs to Be Done', deco: 3, icono: 'system-check-box', total: 0, destino: 'jobs-to-be-done' },
];
