/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Catálogo de proyectos reales de Desarrollo Web Moderno y Flujos con IA
 * aplicados a producción audiovisual, periodismo y negocios digitales.
 */

export interface WebAiProject {
  id: string;
  num: string;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  problemEs: string;
  problemEn: string;
  solutionEs: string;
  solutionEn: string;
  impactEs: string;
  impactEn: string;
  stack: string[];
  articlePath: string;
  articleLabelEs: string;
  articleLabelEn: string;
  liveUrl?: string;
}

export const WEB_AI_PROJECTS: WebAiProject[] = [
  {
    id: 'freddydev-platform',
    num: '01',
    badgeEs: 'Web & SEO Técnico',
    badgeEn: 'Web & Technical SEO',
    titleEs: 'Plataforma Editorial y Portafolio freddydev.net',
    titleEn: 'Editorial Platform & Portfolio freddydev.net',
    problemEs:
      'Las páginas SPA tradicionales en React entregan HTML vacío a los buscadores, cargan lento en móvil y obligan a depender de WordPress pesado para posicionar artículos.',
    problemEn:
      'Traditional React SPAs serve empty HTML to search crawlers, load slowly on mobile, and force teams into bloated WordPress stacks to rank articles.',
    solutionEs:
      'Arquitectura propia en React 19, TypeScript, Vite y Tailwind CSS con prerendering estático (152 páginas HTML generadas en build), datos estructurados JSON-LD, sitemap/RSS dinámicos, modo claro/oscuro editorial y carga diferida de video.',
    solutionEn:
      'Custom React 19, TypeScript, Vite, and Tailwind CSS architecture with build-time static prerendering (152 HTML pages), JSON-LD structured data, dynamic sitemap/RSS, light/dark editorial mode, and lite video embeds.',
    impactEs:
      'Primera página orgánica en Google Bolivia, indexación completa sin JS bloqueante y arquitectura lista para monetización con Core Web Vitals optimizados.',
    impactEn:
      'First-page organic rankings in Google Bolivia, full crawler indexability without render-blocking JS, and monetization-ready Core Web Vitals.',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Tailwind CSS 4', 'SSG / SEO', 'Vercel'],
    articlePath: '/servicios',
    articleLabelEs: 'Ver servicios Web & IA',
    articleLabelEn: 'View Web & AI services',
    liveUrl: 'https://freddydev.net',
  },
  {
    id: 'smartsub-ai',
    num: '02',
    badgeEs: 'IA para Video · Open Source',
    badgeEn: 'Video AI · Open Source',
    titleEs: 'SmartSub — Subtitulado, Traducción y Doblaje con IA',
    titleEn: 'SmartSub — AI Subtitling, Translation & Dubbing Pipeline',
    problemEs:
      'Subtitular y traducir entrevistas, documentales y reels manualmente consume horas de edición o exige pagar suscripciones mensuales costosas en dólares.',
    problemEn:
      'Manually subtitling and translating interviews, documentaries, and reels burns hours of editing time or requires expensive monthly SaaS subscriptions.',
    solutionEs:
      'Pipeline automatizado open-source que transcribe audio con precisión, genera archivos SRT sincronizados, traduce a múltiples idiomas y prepara pistas de doblaje listas para edición.',
    solutionEn:
      'Automated open-source pipeline that transcribes audio accurately, exports synced SRT files, translates across languages, and prepares dubbing tracks ready for NLEs.',
    impactEs:
      'Reduce en más de 80 % el tiempo de subtitulado de entrevistas y piezas para redes sociales manteniendo control total sobre el material.',
    impactEn:
      'Cuts interview and social-media subtitling time by over 80% while keeping full control over raw footage.',
    stack: ['Python', 'Whisper IA', 'SRT / VTT', 'Traducción IA', 'Pipeline Local'],
    articlePath: '/blog/smartsub-subtitulos-traduccion-doblaje-ia-open-source',
    articleLabelEs: 'Leer artículo técnico completo',
    articleLabelEn: 'Read full technical breakdown',
  },
  {
    id: 'consola-video-assets',
    num: '03',
    badgeEs: 'Software Audiovisual · Offline-First',
    badgeEn: 'Media Software · Offline-First',
    titleEs: 'Consola de Gestión de Activos de Video (Offline-First)',
    titleEn: 'Offline-First Video Asset Management Console',
    problemEs:
      'Productoras, canales de TV y documentalistas acumulan terabytes de tarjetas y discos duros donde encontrar una toma específica en campo —sin internet— se vuelve un caos.',
    problemEn:
      'Production houses, TV stations, and documentarians accumulate terabytes of drives where locating a specific field clip —without internet— becomes chaotic.',
    solutionEs:
      'Aplicación de gestión local con arquitectura offline-first para catalogar metraje, extraer metadatos técnicos, organizar proyectos por etiquetas y asegurar respaldos verificables.',
    solutionEn:
      'Local-first media management console to catalog footage, extract technical metadata, tag projects, and maintain verifiable field backups.',
    impactEs:
      'Búsqueda inmediata de tomas y control de respaldo en rodajes remotos (Altiplano, selva o coberturas internacionales) sin depender de la nube.',
    impactEn:
      'Instant clip lookup and backup tracking on remote shoots without relying on cloud connectivity.',
    stack: ['TypeScript', 'React', 'Offline-First', 'Metadatos Video', 'Hash / Backup'],
    articlePath: '/blog/consola-gestion-activos-video-arquitectura-offline-first',
    articleLabelEs: 'Leer arquitectura del proyecto',
    articleLabelEn: 'Read architecture breakdown',
  },
  {
    id: 'mcp-whisper-workflows',
    num: '04',
    badgeEs: 'Agentes IA · Privacidad Local',
    badgeEn: 'AI Agents · Local Privacy',
    titleEs: 'Flujos de Transcripción Privada y Agentes IA (Whisper + MCP)',
    titleEn: 'Private Local Transcription & AI Agent Workflows (Whisper + MCP)',
    problemEs:
      'Periodistas, instituciones y abogados manejan entrevistas y audios sensibles que no pueden subirse a servicios externos en la nube por confidencialidad.',
    problemEn:
      'Journalists, institutions, and legal teams handle sensitive interviews that cannot be uploaded to third-party cloud platforms.',
    solutionEs:
      'Instalación y configuración de transcripción local gratuita con Whisper + protocolos MCP para estandarizar guiones, catálogos de metraje y resúmenes editoriales directamente en la PC del equipo.',
    solutionEn:
      'Setup of free local Whisper transcription + MCP agent protocols to standardize scripts, footage catalogs, and editorial summaries directly on local hardware.',
    impactEs:
      '100 % privacidad de datos, costo cero por minuto transcrito y entregas más rápidas para redacciones y estudios de edición.',
    impactEn:
      '100% data privacy, zero per-minute cloud cost, and faster turnaround for newsrooms and editing suites.',
    stack: ['MCP', 'Whisper Local', 'Agentes IA', 'Premiere / DaVinci', 'Automatización'],
    articlePath: '/servicios/transcripcion-ia-local-gratis',
    articleLabelEs: 'Ver ficha de servicio y guía',
    articleLabelEn: 'View service & guide',
  },
];
