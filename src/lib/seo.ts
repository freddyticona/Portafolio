/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * SEO Metadata Generator
 *
 * Genera meta tags y Open Graph dinámicos para cada página
 * para mejorar el posicionamiento en buscadores.
 *
 * Integrado con structured data para Schema.org
 */

import { updatePageStructuredData } from './structuredData';
import { trackPageView } from './analytics';

// Conteo estático para evitar arrastrar los 624 artículos de blogPosts.ts al bundle inicial
const GUIDE_COUNT = 48;

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
  ogType?: 'website' | 'article' | 'video.other';
  canonical?: string;
  noIndex?: boolean;
}

const SITE_CONFIG = {
  name: 'Freddy Ticona Guzmán',
  url: 'https://freddydev.net',
  locale: 'es_BO',
  ogImageDefault: 'https://freddydev.net/images/OG/OG_HOME.webp',
};

/** Open Graph/Twitter exigen URLs absolutas incluso si la imagen viene como /images/... */
function absoluteImageUrl(image?: string): string {
  if (!image) return SITE_CONFIG.ogImageDefault;
  if (/^https?:\/\//i.test(image)) return image;
  return `${SITE_CONFIG.url}${image.startsWith('/') ? image : `/${image}`}`;
}

/** Quita separadores, conectores y artículos+numeral colgando al final. */
function tidyTitleEnd(s: string): string {
  const stop = /^(de|del|la|el|los|las|un|una|unos|unas|y|e|o|u|en|con|para|por|a|al|que|se|si|su|sus|más|sin|sobre|no|ni|lo|le|les|te|tu|tus|mi|mis|este|esta|estos|estas|ese|esa|vs|aquí|así)$/i;
  const unit = /^(bs\.?|usd|bob|\$|€)$/i;
  let out = s.replace(/[\s,;:.–—-]+$/, '').replace(/\s+(el|la|los|las|un|una|de|del|en)\s+\d{1,2}$/i, '');
  let prev: string;
  do {
    prev = out;
    const parts = out.split(' ');
    if (parts.length <= 3) break;
    if (stop.test(parts[parts.length - 1]) || unit.test(parts[parts.length - 1])) {
      out = parts.slice(0, -1).join(' ').replace(/[\s,;:.–—-]+$/, '');
    }
  } while (out !== prev && out.length >= 30);
  return out.trim();
}

/**
 * Recorta un título a máximo 60 caracteres. Corta en límite de palabra (nunca a
 * media palabra ni con puntos suspensivos) y, si hay un separador editorial
 * cerca del límite ("—", "·", ":" o ";"), cierra ahí para que el título se lea
 * completo.
 * 
 * Si se provee seoTitle, se usa tal cual sin recortar.
 * Seguro para navegador: nunca lanza errores. Si el recorte automático produce
 * un título problemático, devuelve el mejor corte editorial o el título completo
 * sin el sufijo " | Freddy Ticona".
 */
export function fitTitle(value: string, max = 60, seoTitle?: string): string {
  // Si hay seoTitle manual, úsalo tal cual
  if (seoTitle && seoTitle.trim().length > 0) {
    return seoTitle.trim();
  }

  const clean = String(value || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  // 1) Si el exceso es solo la marca final (" | Freddy Ticona"), se quita
  //    entera y el título conserva todo su texto.
  const pipe = clean.lastIndexOf(' | ');
  if (pipe > 0) {
    const head = tidyTitleEnd(clean.slice(0, pipe));
    if (head.length >= 25 && head.length <= max) return head;
  }

  // 2) Cortes editoriales limpios (título + subtítulo) que quepan enteros y
  //    conserven al menos tres cuartos del espacio disponible.
  const minKeep = Math.round(max * 0.75);
  const best = [...clean.matchAll(/\s+[—–·]\s+|:\s|;\s/g)]
    .map((m) => tidyTitleEnd(clean.slice(0, m.index)))
    .filter((t) => t.length >= minKeep && t.length <= max)
    .sort((a, b) => b.length - a.length)[0];
  if (best) return best;

  // 3) Límite de palabra, sin dejar palabras funcionales colgando.
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(' ');
  const result = tidyTitleEnd(space > 25 ? cut.slice(0, space) : cut);

  // Seguro para navegador: si el resultado queda muy corto o problemático,
  // devuelve el título sin el sufijo como último recurso
  if (!result || result.length < 25) {
    const head = tidyTitleEnd(clean.slice(0, pipe > 0 ? pipe : clean.length));
    return head || clean.slice(0, max);
  }

  return result;
}

/** Quita conectores colgando al final de una descripción recortada. */
function tidyDescEnd(s: string): string {
  return s
    .replace(/[\s,;:.–—-]+$/, '')
    .replace(/\s+(y|e|o|u|de|del|la|el|los|las|un|una|que|con|para|por|en|a|al|se|su|sus|más|sin|ni|no|lo|le|les|como)$/i, '')
    .replace(/[\s,;:.–—-]+$/, '');
}

/**
 * Recorta una descripción larga cerrando en final de frase, punto y coma,
 * dos puntos o coma antes de partir una palabra, y sin puntos suspensivos.
 */
function shortenDescription(s: string, min: number, max: number): string {
  const cut = s.slice(0, max);
  const floor = min - 12;

  const sentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (sentence + 1 >= floor) return cut.slice(0, sentence + 1).trim();

  for (const sep of ['; ', ': ']) {
    const idx = cut.lastIndexOf(sep);
    if (idx + 1 >= floor) return tidyDescEnd(cut.slice(0, idx)) + '.';
  }

  const comma = cut.lastIndexOf(', ');
  if (comma + 1 >= floor) return tidyDescEnd(cut.slice(0, comma)) + '.';

  const p = cut.lastIndexOf(' ');
  return tidyDescEnd(p >= floor ? cut.slice(0, p) : cut) + '.';
}

/**
 * Ajusta una descripción a 140-155 caracteres. Si es corta, añade un gancho
 * comercial; si es larga, recorta cerrando en un límite natural de frase.
 */
export function fitDescription(value: string, hook = ' Cotiza tus servicios audiovisuales en La Paz por WhatsApp.'): string {
  const min = 140;
  const max = 155;
  let s = String(value || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max && s.length >= min) return s;
  if (s.length > max) return shortenDescription(s, min, max);
  for (const extra of [hook, ' Precios claros y entrega rápida.', ' Atención personalizada en Bolivia.']) {
    if (s.length >= min) break;
    s = (s + extra).replace(/\s+/g, ' ').trim();
  }
  if (s.length > max) return shortenDescription(s, min, max);
  return s;
}

/**
 * Metadatos SEO para cada página
 */
export const PAGE_METADATA: Record<string, { es: SEOMetadata; en: SEOMetadata }> = {
  inicio: {
    es: {
      title: 'Freddy Ticona | Realizador Audiovisual y Fixer en Bolivia',
      description: 'Periodista audiovisual, realizador documental y fixer en La Paz, Bolivia (+15 años). Cobertura 4K/Full HD, edición remota e IA local. Cotiza tu proyecto.',
      keywords: ['realizador audiovisual Bolivia', 'periodista audiovisual', 'fixer en Bolivia', 'camarógrafo La Paz', 'producción documental 4K', 'edición de video profesional', 'cobertura periodística Bolivia', 'flujos IA video'],
    },
    en: {
      title: 'Freddy Ticona | Filmmaker & Documentary Producer in Bolivia',
      description: 'Filmmaker, documentary producer & local fixer in La Paz, Bolivia (15+ years). 4K/HD filming, remote editing & custom local-AI workflows. Get a fast quote.',
      keywords: ['filmmaker in Bolivia', 'documentary producer La Paz', 'Bolivia fixer', 'local fixer La Paz', '4K camera crew Bolivia', 'remote video editing', 'AI media workflows'],
    }
  },
  'sobre-mi': {
    es: {
      title: 'Sobre Mí | Freddy Ticona, Camarógrafo en Bolivia',
      description: '15 años en televisión boliviana, premio Eduardo Abaroa 2017 y experiencia en Bolivia TV, RTP y Red Uno. Conoce mi trayectoria y contrátame hoy.',
      keywords: ['biografía camarógrafo', 'Freddy Ticona trayectoria', 'realizador audiovisual Bolivia', 'premio Eduardo Abaroa', 'camarógrafo prensa'],
    },
    en: {
      title: 'About Me | Freddy Ticona, Cameraman in Bolivia',
      description: '15 years in Bolivian television, 2017 Eduardo Abaroa Award and work at Bolivia TV, RTP and Red Uno. Discover my track record and hire me today.',
      keywords: ['cameraman biography', 'Freddy Ticona career', 'video producer Bolivia', 'Eduardo Abaroa award', 'news cameraman'],
    }
  },
  portafolio: {
    es: {
      title: 'Portafolio Audiovisual | Freddy Ticona',
      description: 'Documentales, coberturas y televisión en Bolivia TV, RTP y Red Uno. 8 proyectos reales con fotos y resultados. Cotiza una producción similar.',
      keywords: ['portafolio camarógrafo', 'proyectos documentales Bolivia', 'cobertura televisiva', 'trabajos edición video', 'producciones televisivas Bolivia', 'filmación eventos La Paz'],
    },
    en: {
      title: 'Audiovisual Portfolio | Freddy Ticona',
      description: 'Documentaries, coverage and TV work for Bolivia TV, RTP and Red Uno. 8 real projects with photos and results. Quote a similar production today.',
      keywords: ['cameraman portfolio', 'filming projects', 'Bolivia documentaries', 'video editing works', 'TV productions'],
    }
  },
  cv: {
    es: {
      title: 'CV de Camarógrafo en Bolivia | Freddy Ticona',
      description: 'Formación en comunicación social y cinematografía, certificaciones técnicas y 15 años en TV boliviana. Descarga mi trayectoria y cotiza proyectos.',
      keywords: ['CV camarógrafo Bolivia', 'currículum realizador audiovisual', 'formación técnica video', 'certificaciones Adobe', 'experiencia televisión', 'camarógrafo profesional La Paz'],
    },
    en: {
      title: 'Cameraman CV in Bolivia | Freddy Ticona',
      description: 'Social communication and cinematography training, technical certifications and 15 years in Bolivian TV. Review my experience and quote a project.',
      keywords: ['cameraman CV', 'video producer resume', 'video technical training', 'Adobe certifications', 'television experience'],
    }
  },
  blog: {
    es: {
      title: 'Blog de Filmación y Edición | Freddy Ticona',
      description: 'Tutoriales de cámara, edición y motion graphics con IA, además de guías prácticas para creadores en Bolivia. Aprende y cotiza tus proyectos.',
      keywords: ['blog cinematografía', 'producción video Bolivia', 'técnicas de filmación', 'edición documental', 'periodismo televisivo', 'tips camarógrafo', 'blog video profesional'],
    },
    en: {
      title: 'Filming and Editing Blog | Freddy Ticona',
      description: 'Tutorials on camera, editing and AI motion graphics, plus practical guides for creators in Bolivia. Learn the craft and quote your next project.',
      keywords: ['cinematography blog', 'video production Bolivia', 'filming techniques', 'documentary editing', 'television journalism'],
    }
  },
  contacto: {
    es: {
      title: 'Contacto | Camarógrafo en La Paz, Bolivia',
      description: 'Hablemos de tu proyecto: filmación, edición o documental en La Paz. Respuesta rápida por WhatsApp o formulario con presupuesto personalizado.',
      keywords: ['contactar camarógrafo', 'servicios filmación La Paz', 'camarógrafo Bolivia', 'cotización video', 'producción audiovisual La Paz', 'contratar editor video', 'filmación eventos', 'camarógrafo bodas'],
    },
    en: {
      title: 'Contact | Cameraman in La Paz, Bolivia',
      description: 'Tell me about your project: filming, editing or a documentary in La Paz. Fast reply by WhatsApp or form with a personalized quote. Get in touch.',
      keywords: ['contact cameraman', 'filming services La Paz', 'video quote', 'audiovisual production', 'hire editor'],
    }
  },
  reservas: {
    es: {
      title: 'Reserva tu Filmación en La Paz | Freddy Ticona',
      description: 'Agenda tu sesión de video, edición o consultoría audiovisual en La Paz. Elige fecha, recibe confirmación inmediata y cotiza tu proyecto sin compromiso.',
      keywords: ['reservar camarógrafo La Paz', 'agendar filmación Bolivia', 'cita edición video', 'sistema de reservas', 'agendar producción', 'reservar camarógrafo online'],
    },
    en: {
      title: 'Book Your Filming in La Paz | Freddy Ticona',
      description: 'Schedule your video, editing or consulting session in La Paz. Pick a date, get instant confirmation and request a no-obligation quote today.',
      keywords: ['book cameraman', 'schedule filming', 'video editing appointment', 'booking system', 'arrange production'],
    }
  },
  servicios: {
    es: {
      title: 'Servicios Audiovisuales en La Paz | Freddy Ticona',
      description: 'Filmación Full HD, edición, documentales y reels en La Paz desde Bs. 400. Precios reales, entregas en 3 a 5 días y cotización directa por WhatsApp.',
      keywords: ['servicios camarógrafo La Paz', 'filmación eventos Bolivia', 'edición video profesional', 'producción documental', 'consultoría audiovisual', 'filmación bodas La Paz', 'servicios video Bolivia'],
    },
    en: {
      title: 'Audiovisual Services in La Paz | Freddy Ticona',
      description: 'Full HD filming, editing, documentaries and reels in La Paz from BOB 400. Real prices, 3 to 5 day delivery and a direct quote on WhatsApp. Book now.',
      keywords: ['cameraman services', 'event filming Bolivia', 'professional video editing', 'documentary production', 'audiovisual consulting'],
    }
  },
  guias: {
    es: {
      title: 'Guías de Trámites Bolivia 2026 | Freddy Ticona',
      description: `${GUIDE_COUNT} guías paso a paso para trámites en Bolivia: SEGIP, licencia, SOAT, pasaporte y NIT. Requisitos, costos 2026 y enlaces oficiales. Empieza aquí.`,
      keywords: ['guías trámites Bolivia', 'SEGIP cédula identidad', 'SOAT Bolivia 2026', 'licencia conducir Bolivia', 'pasaporte boliviano', 'NIT Bolivia', 'RUAT transferencia vehicular', 'certificado nacimiento Bolivia', 'antecedentes policiales REAP', 'visa Bolivia'],
    },
    en: {
      title: 'Bolivia Procedures Guides 2026 | Freddy Ticona',
      description: `${GUIDE_COUNT} step-by-step guides for procedures in Bolivia: SEGIP, license, SOAT, passport and NIT. Requirements, 2026 costs and official links. Start now.`,
      keywords: ['Bolivia procedures guide', 'SEGIP ID card', 'SOAT Bolivia 2026', 'Bolivia driver license', 'Bolivia passport', 'NIT Bolivia', 'Bolivia visa', 'police records Bolivia', 'birth certificate Bolivia'],
    }
  },
  'turismo-bolivia': {
    es: {
      title: 'Turismo en Bolivia | Guías y fotos de viaje | Freddy Ticona',
      description: 'Guías prácticas para viajar por Bolivia: lugares para fotos en La Paz, consejos y recomendaciones. Artículos de turismo con fotos y rutas.',
      keywords: ['turismo Bolivia', 'fotos La Paz', 'lugares turísticos La Paz', 'guía de viaje Bolivia', 'fotografía de viaje Bolivia'],
    },
    en: {
      title: 'Bolivia Travel | Guides and photo spots | Freddy Ticona',
      description: 'Practical guides to travel in Bolivia: photo spots in La Paz, tips and recommendations. Travel articles with photos and routes.',
      keywords: ['Bolivia travel', 'La Paz photo spots', 'tourism Bolivia', 'travel guide Bolivia', 'travel photography Bolivia'],
    }
  },
  tienda: {
    es: {
      title: 'Tienda Digital | Recursos para Creadores',
      description: 'Compra guiones para Reels, LUTs cinematográficos y el compendio de guías de Bolivia 2026. Descarga inmediata y pago local por WhatsApp.',
      keywords: ['tienda digital Bolivia', 'guiones reels', 'LUTs cinematográficos', 'guías trámites Bolivia PDF', 'recursos para creadores'],
    },
    en: {
      title: 'Digital Store | Creator Resources',
      description: 'Buy Reels scripts, cinematic LUTs and the Bolivia 2026 procedures compendium. Instant download and local WhatsApp payment.',
      keywords: ['digital store Bolivia', 'reels scripts', 'cinematic LUTs', 'Bolivia procedures PDF', 'creator resources'],
    }
  },

};

/** Open Graph diferenciado por sección (1200x630 WebP, nombres en mayúsculas). */
const OG_BY_PAGE: Record<string, string> = {
  inicio: 'https://freddydev.net/images/OG/OG_HOME.webp',
  servicios: 'https://freddydev.net/images/OG/OG_SERVICIOS.webp',
  blog: 'https://freddydev.net/images/OG/OG_BLOG.webp',
  guias: 'https://freddydev.net/images/OG/OG_GUIAS.webp',
  'turismo-bolivia': 'https://freddydev.net/images/OG/OG_BLOG.webp',
  tienda: 'https://freddydev.net/images/OG/OG_TIENDA.webp',
};

/**
 * Actualiza los meta tags del documento dinámicamente
 */
export function updateMetaTags(pageId: string, lang: 'es' | 'en', additionalData?: any): void {
  const metadata = PAGE_METADATA[pageId]?.[lang] || PAGE_METADATA.inicio[lang];
  // Límites estrictos: título <= 60, descripción 140-155 con gancho comercial.
  const title = fitTitle(metadata.title);
  const description = fitDescription(metadata.description);
  const ogImage = absoluteImageUrl(OG_BY_PAGE[pageId] || metadata.ogImage);

  // Actualizar título
  document.title = title;

  // Actualizar o crear meta description
  updateOrCreateMetaTag('name', 'description', description);

  // Actualizar o crear meta keywords
  updateOrCreateMetaTag('name', 'keywords', metadata.keywords.join(', '));

  // Actualizar Open Graph
  updateOrCreateMetaTag('property', 'og:title', title);
  updateOrCreateMetaTag('property', 'og:description', description);
  updateOrCreateMetaTag('property', 'og:type', metadata.ogType || 'website');
  updateOrCreateMetaTag('property', 'og:image', ogImage);
  updateOrCreateMetaTag('property', 'og:locale', lang === 'es' ? 'es_BO' : 'en_US');
  updateOrCreateMetaTag('property', 'og:site_name', SITE_CONFIG.name);

  // Actualizar Twitter Card
  updateOrCreateMetaTag('name', 'twitter:card', 'summary_large_image');
  updateOrCreateMetaTag('name', 'twitter:title', title);
  updateOrCreateMetaTag('name', 'twitter:description', description);
  updateOrCreateMetaTag('name', 'twitter:image', ogImage);

  // Actualizar canonical y Open Graph URL
  const currentPathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isEnHome = pageId === 'inicio' && (currentPathname === '/en' || currentPathname === '/en/');
  const pagePath = isEnHome ? '/en' : (pageId === 'inicio' ? '/' : (pageId === 'turismo-bolivia' || pageId === 'servicios' ? currentPathname : `/${pageId}`));
  const canonicalUrl = metadata.canonical || `${SITE_CONFIG.url}${pagePath.startsWith('/') ? pagePath : `/${pagePath}`}`;
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;
  updateOrCreateMetaTag('property', 'og:url', canonicalUrl);

  // hreflang
  if (pageId === 'inicio') {
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'es', `${SITE_CONFIG.url}/`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'en', `${SITE_CONFIG.url}/en`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'x-default', `${SITE_CONFIG.url}/`);
  } else if (pageId === 'turismo-bolivia') {
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'es', `${SITE_CONFIG.url}/turismo-bolivia`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'en', `${SITE_CONFIG.url}/en/bolivia-travel`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'x-default', `${SITE_CONFIG.url}/turismo-bolivia`);
  } else if (pageId === 'servicios') {
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'es', `${SITE_CONFIG.url}/servicios`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'en', `${SITE_CONFIG.url}/en/services`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'x-default', `${SITE_CONFIG.url}/servicios`);
  } else {
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'es', `${SITE_CONFIG.url}${pagePath}`);
    updateOrCreateLinkTag('link', 'alternate', 'hreflang', 'x-default', `${SITE_CONFIG.url}${pagePath}`);
  }

  // robots tag
  if (metadata.noIndex) {
    updateOrCreateMetaTag('name', 'robots', 'noindex, nofollow');
  }

  // Actualizar structured data (JSON-LD)
  updatePageStructuredData(pageId, additionalData);

  // Medición: una sola vista de página por ruta+título. Se emite aquí, y no
  // en el click del enlace, porque aquí el <title> ya es el definitivo: en una
  // SPA React actualiza el título DESPUÉS del pushState, así que medir en el
  // click registraba todas las vistas con el título de la sección anterior.
  trackPageView(window.location.pathname || '/', document.title);
}

/**
 * Determina la ruta primaria de un artículo según su origen
 */
function primaryRoute(post: { source?: string; categoryEs?: string }): string {
  if (post.categoryEs === 'Guías y Trámites') return 'guias';
  if (post.categoryEs === 'Turismo en Bolivia') return 'turismo-bolivia';
  return 'blog';
}

/**
 * Actualiza los meta tags para la vista detalle de un artículo
 */
export function updateArticleMetaTags(
  post: { titleEs: string; titleEn: string; excerptEs: string; excerptEn: string; imageUrl?: string; imageCaption?: string; slug: string; source?: string; categoryEs?: string; seoTitle?: string },
  lang: 'es' | 'en',
  pagePath?: string
): void {
  const rawTitle = lang === 'es' ? post.titleEs : post.titleEn;
  const rawDescription = lang === 'es' ? post.excerptEs : post.excerptEn;
  const seoTitle = lang === 'es' ? (post as any).seoTitleEs : (post as any).seoTitleEn || post.seoTitle;
  const title = fitTitle(`${rawTitle} | Freddy Ticona`, 60, seoTitle);
  const description = fitDescription(rawDescription);
  const ogImage = absoluteImageUrl(post.imageUrl);
  const route = primaryRoute(post);
  const canonicalUrl = (route === 'turismo-bolivia') ? `${SITE_CONFIG.url}${window.location.pathname}` : `${SITE_CONFIG.url}/${route}/${post.slug}`;

  document.title = title;

  updateOrCreateMetaTag('name', 'description', description);
  const keywords = [post.categoryEs, post.source, title.split(/\s+/).slice(0, 6).join(' ')].filter(Boolean).join(', ');
  updateOrCreateMetaTag('name', 'keywords', keywords);
  updateOrCreateMetaTag('property', 'og:title', title);
  updateOrCreateMetaTag('property', 'og:description', description);
  updateOrCreateMetaTag('property', 'og:type', 'article');
  updateOrCreateMetaTag('property', 'og:image', ogImage);
  updateOrCreateMetaTag('property', 'og:image:alt', post.imageCaption || title);
  updateOrCreateMetaTag('property', 'og:locale', lang === 'es' ? 'es_BO' : 'en_US');
  const siteName = SITE_CONFIG.name;
  updateOrCreateMetaTag('property', 'og:site_name', siteName);
  updateOrCreateMetaTag('name', 'twitter:card', 'summary_large_image');
  updateOrCreateMetaTag('name', 'twitter:title', title);
  updateOrCreateMetaTag('name', 'twitter:description', description);
  updateOrCreateMetaTag('name', 'twitter:image', ogImage);

  const canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement || document.createElement('link');
  if (!canonicalLink.parentNode) {
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  updateOrCreateMetaTag('property', 'og:url', canonicalUrl);

  // Medición: la vista del artículo se cuenta con su título real (ver nota en
  // updateMetaTags). La ruta sale del propio artículo para no depender del
  // pushState, que en una SPA puede venir desfasado.
  trackPageView(`/${route}/${post.slug}`, document.title);
}

/**
 * Helper para actualizar o crear un meta tag
 */
function updateOrCreateMetaTag(attrName: string, attrValue: string, content: string): void {
  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement;

  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }

  meta.content = content;
}

/**
 * Helper para actualizar o crear un link tag (para hreflang, canonical, etc.)
 */
function updateOrCreateLinkTag(
  tagName: string,
  rel: string,
  attrName: string,
  attrValue: string,
  href: string
): void {
  const selector = `${tagName}[rel="${rel}"][${attrName}="${attrValue}"]`;
  let link = document.querySelector(selector) as HTMLLinkElement;

  if (!link) {
    link = document.createElement(tagName) as HTMLLinkElement;
    link.rel = rel;
    link.setAttribute(attrName, attrValue);
    document.head.appendChild(link);
  }

  link.href = href;
}

