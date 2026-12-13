/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Casos de estudio audiovisuales con análisis periodístico, contexto editorial
 * y ficha técnica completa para respaldar autoridad (E-E-A-T) y enriquecer
 * los proyectos de video con contenido escrito de valor.
 */

import type { CaseStudy } from '../types';

export const caseStudies: Record<string, CaseStudy> = {
  'world-atomic-week-2025': {
    id: 'world-atomic-week-2025',
    title: 'World Atomic Week 2025 — Foro Internacional de la Industria Nuclear (Moscú)',
    titleEn: 'World Atomic Week 2025 — International Nuclear Industry Forum (Moscow)',
    subtitleEs: 'Cobertura periodística internacional para Bolivia TV desde el complejo VDNKh, Moscú',
    subtitleEn: 'International journalistic coverage for Bolivia TV from the VDNKh complex, Moscow',
    contextEs:
      'Del 25 al 28 de septiembre de 2025, Moscú albergó el foro internacional World Atomic Week en el recinto histórico VDNKh, conmemorando los 80 años de la industria nuclear rusa y reuniendo a delegaciones estatales, científicos y directivos energéticos de más de 50 países.\n\nComo enviado especial de Bolivia TV, el objetivo editorial fue traducir una agenda altamente técnica —reactores modulares, medicina nuclear, investigación aplicada y cooperación energética con Latinoamérica— en despachos y reportajes televisivos claros, rigurosos y con identidad propia para la audiencia boliviana.',
    contextEn:
      'From September 25 to 28, 2025, Moscow hosted the World Atomic Week international forum at the historic VDNKh exhibition center, marking the 80th anniversary of the Russian nuclear industry with state delegations, scientists, and energy leaders from over 50 countries.\n\nAs Bolivia TV special envoy, the editorial mission was to translate a highly technical agenda —small modular reactors, nuclear medicine, applied research, and energy cooperation with Latin America— into clear, rigorous broadcast reports tailored for Bolivian audiences.',
    challengesEs:
      '1. Operación unipersonal en entorno multilingüe de alta seguridad: coordinar acreditaciones, accesos a pabellones restringidos y entrevistas contrarreloj sin equipo técnico auxiliar.\n2. Condiciones de luz mixta en recintos feriales (pantallas LED gigantes, focos cálidos y luz natural fría) que exigían balance manual constante para evitar parpadeo (flicker) y dominantes de color.\n3. Entrega diaria con diferencia horaria de 7 horas respecto a La Paz: ingesta, respaldo en campo, selección de cuñas, edición y envío de paquetes listos para emisión en noticieros centrales.',
    challengesEn:
      '1. Solo field operation in a high-security multilingual venue: managing press credentials, restricted pavilion access, and tight-turnaround interviews without a support crew.\n2. Mixed exhibition lighting (giant LED walls, warm spotlights, and cool daylight) requiring manual white balance and shutter control to eliminate flicker.\n3. Daily broadcast delivery across a 7-hour time difference with La Paz: field ingest, backup, soundbite selection, editing, and uplinking ready-to-air news packages.',
    solutionsEs:
      'Se estructuró un flujo móvil de cobertura basado en Sony FX9 con ópticas rápidas, captación dual de audio (micrófono lavalier para entrevistas limpias y ambiental direccional para atmósfera del foro) y perfiles de color consistentes para acelerar la corrección en postproducción.\n\nCada jornada cerraba con un protocolo de doble respaldo en SSD NVMe, guionización rápida a partir de las declaraciones clave y exportación optimizada en H.264 de alto bitrate para transmisión directa hacia la redacción en La Paz.',
    solutionsEn:
      'A mobile coverage pipeline was built around the Sony FX9 with fast prime glass, dual-channel audio capture (lavalier for clean interviews plus directional ambient audio), and consistent picture profiles to speed up post-production color matching.\n\nEach day ended with dual NVMe SSD backups, rapid scripting from key soundbites, and high-bitrate H.264 broadcast exports uploaded directly to the La Paz newsroom.',
    resultEs:
      'Cobertura completa emitida por la señal nacional de Bolivia TV y archivada en formato digital, acercando al público boliviano los avances de medicina nuclear, energía limpia y cooperación tecnológica internacional con rigor periodístico y factura cinematográfica.',
    resultEn:
      'Complete broadcast coverage aired nationwide on Bolivia TV and archived digitally, bringing nuclear medicine, clean energy, and international technology cooperation closer to Bolivian viewers with journalistic rigor and cinematic craft.',
    roleEs: 'Camarógrafo, Corresponsal y Editor Post Productor',
    roleEn: 'Cameraman, Correspondent & Post-Production Editor',
    teamEs: 'Enviado especial unipersonal — Bolivia TV',
    teamEn: 'Solo special envoy — Bolivia TV',
    hardwareEs: [
      'Cámara Sony FX9 (Full Frame)',
      'Lentes Prime luminosos',
      'Micrófonos Lavalier y de ambiente direccional',
      'Estación móvil de ingesta y respaldo SSD NVMe',
    ],
    hardwareEn: [
      'Sony FX9 Full-Frame Camera',
      'Fast Prime Lenses',
      'Lavalier & Directional Ambient Microphones',
      'Mobile NVMe SSD Ingest & Backup Rig',
    ],
    softwareEs: [
      'DaVinci Resolve (corrección de color y masterización)',
      'Adobe Premiere Pro (montaje periodístico rápido)',
      'Normalización de audio broadcast (-23 LUFS)',
    ],
    softwareEn: [
      'DaVinci Resolve (color grading & mastering)',
      'Adobe Premiere Pro (fast broadcast editing)',
      'Broadcast loudness normalization (-23 LUFS)',
    ],
    imageUrl: '/images/portfolio/world-atomic-week-2025/PORTADA_WORLD_ATOMIC_WEEK_2025.WEBP',
    videoUrl: 'https://www.youtube-nocookie.com/embed/6CL4rVpVOYU?rel=0&modestbranding=1',
    btsImages: [
      {
        url: '/images/portfolio/world-atomic-week-2025/PORTADA_WORLD_ATOMIC_WEEK_2025.WEBP',
        captionEs: 'Cobertura oficial en el complejo VDNKh de Moscú durante World Atomic Week 2025.',
        captionEn: 'Official press coverage at Moscow VDNKh complex during World Atomic Week 2025.',
      },
    ],
  },

  'documental-tipnis-el-placer-de-servir': {
    id: 'documental-tipnis-el-placer-de-servir',
    title: 'El placer de servir | Médico Elvis Corini Luna (Serie Médicos en el TIPNIS)',
    titleEn: 'The Pleasure of Serving | Dr. Elvis Corini Luna (Doctors in the TIPNIS Series)',
    subtitleEs: 'Documental de campo en territorio indígena Isiboro Sécure para Abya Yala Televisión',
    subtitleEn: 'Field documentary in the Isiboro Sécure Indigenous Territory for Abya Yala Television',
    contextEs:
      'Rodado en 2018 en las profundidades del Territorio Indígena y Parque Nacional Isiboro Sécure (TIPNIS), este documental sigue durante una semana la rutina real del médico Elvis Corini Luna, integrante del programa "Mi Salud".\n\nMás allá del registro institucional, la pieza busca documentar la dimensión humana del acceso a la salud primaria en comunidades amazónicas donde no existen carreteras: trayectos fluviales, caminatas de cinco a siete horas por sendas de selva y consultas casa por casa.',
    contextEn:
      'Filmed in 2018 deep inside the Isiboro Sécure Indigenous Territory and National Park (TIPNIS), this documentary follows one week in the real routine of Dr. Elvis Corini Luna from the "Mi Salud" healthcare program.\n\nBeyond an institutional record, the film captures the human dimension of primary healthcare in roadless Amazonian communities: river crossings, five-to-seven-hour jungle hikes, and door-to-door medical visits.',
    challengesEs:
      '1. Humedad tropical extrema (>85%) y lluvias súbitas que amenazaban sensores, ópticas y grabadoras de audio.\n2. Desplazamientos a pie de 5 a 7 horas diarias cargando cámara cinematográfica, trípode, lentes y baterías sin acceso a red eléctrica convencional.\n3. Construir confianza genuina con las familias indígenas para filmar consultas médicas cotidianas con respeto ético y sin invadir la intimidad.',
    challengesEn:
      '1. Extreme tropical humidity (>85%) and sudden downpours threatening sensors, lenses, and audio recorders.\n2. Daily 5-to-7-hour treks on foot carrying cinema camera, tripod, lenses, and batteries without conventional grid power.\n3. Building genuine trust with indigenous families to film everyday medical visits ethically without intruding on privacy.',
    solutionsEs:
      'Se empleó una Sony FS7 con lentes Sigma Cine Prime protegida con bolsas estancas, sílica gel y fundas de lluvia durante los traslados. La energía se planificó con baterías de alta capacidad rotadas por jornada y tarjetas de respaldo duplicadas cada noche.\n\nEn lo narrativo, se priorizó la cámara observacional al hombro y el sonido directo de la selva —pasos en el barro, diálogos espontáneos, lluvia y río— para sostener un ritmo contemplativo sin depender de locución excesiva.',
    solutionsEn:
      'We deployed a Sony FS7 with Sigma Cine Prime lenses protected by dry bags, silica gel, and rain covers during transit. Power was managed with high-capacity battery rotation and nightly dual-card backups.\n\nNarratively, handheld observational framing and direct jungle sound —footsteps in mud, spontaneous dialogue, rain, and river— carried a contemplative pace without relying on heavy voice-over.',
    resultEs:
      'Primer capítulo de la trilogía documental emitida por Abya Yala Televisión y conservada como archivo testimonial sobre la medicina rural en la Amazonía boliviana.',
    resultEn:
      'First installment of the documentary trilogy broadcast on Abya Yala Television and preserved as a testimonial archive on rural medicine in the Bolivian Amazon.',
    roleEs: 'Camarógrafo, Documentalista y Editor Post Productor',
    roleEn: 'Cinematographer, Documentarian & Post-Production Editor',
    teamEs: 'Producción de campo — Abya Yala Televisión',
    teamEn: 'Field production crew — Abya Yala Television',
    hardwareEs: [
      'Cámara Sony FS7 (Super 35mm)',
      'Lentes Sigma Cine Prime',
      'Grabadora de audio portátil y micrófonos de ambiente',
      'Protección impermeable y sílica para clima selvático',
    ],
    hardwareEn: [
      'Sony FS7 Super 35mm Cinema Camera',
      'Sigma Cine Prime Lenses',
      'Portable Audio Recorder & Ambient Microphones',
      'Waterproof & Silica Protection for Jungle Climate',
    ],
    softwareEs: [
      'Adobe Premiere Pro (edición documental)',
      'DaVinci Resolve (color grading orgánico)',
      'Diseño sonoro con atmósfera directa de campo',
    ],
    softwareEn: [
      'Adobe Premiere Pro (documentary editing)',
      'DaVinci Resolve (organic color grading)',
      'Sound design built from direct field ambience',
    ],
    imageUrl: '/images/portfolio/documental-tipnis/GUIA_TIPNIS_EL_PLACER_DE_SERVIR.WEBP',
    videoUrl: 'https://www.youtube-nocookie.com/embed/cXAhMb1f1W8?rel=0&modestbranding=1',
    btsImages: [
      {
        url: '/images/portfolio/documental-tipnis/71892910_102277004515964_7113338652544991232_n.jpg',
        captionEs: 'Desplazamiento del equipo documental por sendas del TIPNIS.',
        captionEn: 'Documentary crew moving along TIPNIS jungle trails.',
      },
      {
        url: '/images/portfolio/documental-tipnis/71280215_102276897849308_17463186701680640_n.jpg',
        captionEs: 'Registro fotográfico de campo junto a brigadas médicas.',
        captionEn: 'Field documentation alongside medical brigades.',
      },
    ],
  },

  'documental-tipnis-arte-salvar-vidas': {
    id: 'documental-tipnis-arte-salvar-vidas',
    title: 'El arte de salvar vidas | Médico Max Choque (Serie Médicos en el TIPNIS)',
    titleEn: 'The Art of Saving Lives | Dr. Max Choque (Doctors in the TIPNIS Series)',
    subtitleEs: 'Segundo documental de la trilogía en el Parque Nacional Isiboro Sécure',
    subtitleEn: 'Second documentary in the Isiboro Sécure National Park trilogy',
    contextEs:
      'Segundo capítulo de la serie "Médicos en el Tipnis" (2018), centrado en el trabajo del médico Max Choque en comunidades ribereñas y de bosque denso del Isiboro Sécure.\n\nEl enfoque periodístico profundiza en la relación entre medicina científica, saberes locales y logística extrema en zonas donde una emergencia médica depende de la prevención oportuna.',
    contextEn:
      'Second chapter of the "Doctors in the TIPNIS" series (2018), focusing on Dr. Max Choque\'s work across riverside and dense-forest communities of Isiboro Sécure.\n\nThe journalistic angle explores the bridge between modern medicine, local knowledge, and extreme logistics where emergencies depend on timely prevention.',
    challengesEs:
      '1. Contrastes extremos de exposición bajo dosel selvático (sombras densas frente a claros de sol tropical directo).\n2. Capturar entrevistas claras en espacios abiertos con ruido constante de fauna, insectos y corrientes de agua.\n3. Mantener continuidad visual con el primer episodio pese a condiciones meteorológicas cambiantes cada hora.',
    challengesEn:
      '1. Extreme exposure contrast under dense jungle canopy (deep shadows next to harsh tropical sunlight).\n2. Capturing intelligible interviews outdoors amid constant wildlife, insect, and river noise.\n3. Keeping visual continuity with episode one despite weather shifting every hour.',
    solutionsEs:
      'Grabación en curva logarítmica para preservar detalle en altas luces del cielo y sombras del follaje, combinada con posicionamiento cercano de micrófonos direccionales y filtros antiviento.\n\nEn postproducción se aplicó una paleta coherente para toda la trilogía, equilibrando pieles naturales y verdes profundos de la selva sin saturación artificial.',
    solutionsEn:
      'Log-curve recording preserved highlight detail in skies and deep foliage shadows, paired with close directional mic placement and wind protection.\n\nIn post-production, a unified color pipeline across the trilogy balanced natural skin tones against deep jungle greens without artificial oversaturation.',
    resultEs:
      'Emitido en señal abierta por Abya Yala Televisión como parte de la cobertura especial sobre salud intercultural en áreas protegidas de Bolivia.',
    resultEn:
      'Broadcast nationwide on Abya Yala Television as part of the special series on intercultural healthcare in Bolivia\'s protected areas.',
    roleEs: 'Camarógrafo, Documentalista y Editor Post Productor',
    roleEn: 'Cinematographer, Documentarian & Post-Production Editor',
    teamEs: 'Producción de campo — Abya Yala Televisión',
    teamEn: 'Field production crew — Abya Yala Television',
    hardwareEs: [
      'Cámara Sony FS7 (Super 35mm)',
      'Lentes Sigma Cine Prime',
      'Grabadora de audio y micrófono direccional con blimp',
    ],
    hardwareEn: [
      'Sony FS7 Super 35mm Cinema Camera',
      'Sigma Cine Prime Lenses',
      'Audio Recorder & Blimp-Mounted Directional Mic',
    ],
    softwareEs: [
      'Adobe Premiere Pro',
      'DaVinci Resolve',
      'Mezcla y limpieza espectral de diálogos',
    ],
    softwareEn: [
      'Adobe Premiere Pro',
      'DaVinci Resolve',
      'Spectral dialogue cleanup & mixing',
    ],
    imageUrl: '/images/portfolio/documental-tipnis/GUIA_TIPNIS_ARTE_SALVAR_VIDAS.WEBP',
    videoUrl: 'https://www.youtube-nocookie.com/embed/xXP-gGndbmo?rel=0&modestbranding=1',
    btsImages: [
      {
        url: '/images/portfolio/documental-tipnis/71261838_102276721182659_2827440935904739328_n.jpg',
        captionEs: 'Jornada de rodaje en comunidades del Isiboro Sécure.',
        captionEn: 'Filming day across Isiboro Sécure communities.',
      },
      {
        url: '/images/portfolio/documental-tipnis/55908432_1192210604293708_6030766474568663040_n.jpg',
        captionEs: 'Preparación de cámara y audio en entorno amazónico.',
        captionEn: 'Camera and audio setup in the Amazon environment.',
      },
    ],
  },

  'documental-tipnis-reconocimiento': {
    id: 'documental-tipnis-reconocimiento',
    title: 'Reconocimiento al sacrificio | Médicos Mi Salud en el TIPNIS',
    titleEn: 'Recognizing the Sacrifice | Mi Salud in the TIPNIS',
    subtitleEs: 'Cierre analítico de la serie con voces comunitarias, médicas y organismos internacionales',
    subtitleEn: 'Analytical finale featuring community, medical, and international organization voices',
    contextEs:
      'Tercer y último documental de la serie "Médicos en el Tipnis" (2018). Mientras los dos primeros episodios se sumergen en el terreno, esta entrega articula la mirada estructural: cómo se planifica y sostiene la atención primaria en territorios de difícil acceso.\n\nReúne testimonios directos de comunarios del Isiboro Sécure junto con declaraciones de profesionales médicos, representantes de la OPS/OMS y autoridades sanitarias del período.',
    contextEn:
      'Third and final documentary of the "Doctors in the TIPNIS" series (2018). While the first two episodes immerse viewers in field logistics, this chapter examines the structural side: how primary healthcare is planned and sustained in hard-to-reach territories.\n\nIt brings together direct testimonies from Isiboro Sécure community members alongside doctors, PAHO/WHO representatives, and health authorities of the period.',
    challengesEs:
      '1. Integrar dos universos visuales muy distintos —entrevistas institucionales en ciudad y material vivo de selva— sin romper la unidad narrativa.\n2. Condensar decenas de horas de entrevistas y B-roll en un cierre periodístico ágil, equilibrado y verificable.',
    challengesEn:
      '1. Bridging two very different visual worlds —urban institutional interviews and raw jungle footage— without breaking narrative cohesion.\n2. Distilling dozens of hours of interviews and B-roll into an agile, balanced, verifiable journalistic finale.',
    solutionsEs:
      'Se diseñó una estructura de montaje coral donde cada afirmación técnica o institucional se contrasta inmediatamente con imágenes observacionales reales del terreno.\n\nLa edición de sonido unificó niveles de voces de estudio y campo bajo estándares broadcast, cerrando la trilogía con una identidad sonora y visual homogénea.',
    solutionsEn:
      'We crafted a choral editing structure where every institutional or technical statement is immediately grounded in real observational field footage.\n\nSound post-production unified studio and field dialogue levels to broadcast standards, closing the trilogy with cohesive visual and sonic identity.',
    resultEs:
      'Cierre de la trilogía emitida en televisión nacional, consolidando un registro documental completo de valor histórico y social sobre la salud pública en territorios indígenas de Bolivia.',
    resultEn:
      'Concluding broadcast of the trilogy on national television, establishing a comprehensive documentary archive on public health in Bolivia\'s indigenous territories.',
    roleEs: 'Camarógrafo, Documentalista y Editor Post Productor',
    roleEn: 'Cinematographer, Documentarian & Post-Production Editor',
    teamEs: 'Producción de campo y postproducción — Abya Yala Televisión',
    teamEn: 'Field production & post-production — Abya Yala Television',
    hardwareEs: [
      'Cámara Sony FS7 (Super 35mm)',
      'Lentes Sigma Cine Prime',
      'Kit de iluminación portátil para entrevistas institucionales',
      'Grabadora de audio multipista',
    ],
    hardwareEn: [
      'Sony FS7 Super 35mm Cinema Camera',
      'Sigma Cine Prime Lenses',
      'Portable Lighting Kit for Institutional Interviews',
      'Multi-Track Audio Recorder',
    ],
    softwareEs: [
      'Adobe Premiere Pro',
      'DaVinci Resolve',
      'Masterización broadcast HD',
    ],
    softwareEn: [
      'Adobe Premiere Pro',
      'DaVinci Resolve',
      'HD Broadcast Mastering',
    ],
    imageUrl: '/images/portfolio/documental-tipnis/GUIA_TIPNIS_RECONOCIMIENTO_SACRIFICIO.WEBP',
    videoUrl: 'https://www.youtube-nocookie.com/embed/cSn7tSMop9o?rel=0&modestbranding=1',
    btsImages: [
      {
        url: '/images/portfolio/documental-tipnis/55717476_1192210687627033_8583848958349017088_n.jpg',
        captionEs: 'Registro testimonial en comunidad durante el cierre de rodaje.',
        captionEn: 'Community testimonial recording during the wrap of field filming.',
      },
    ],
  },
};
