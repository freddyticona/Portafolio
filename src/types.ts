/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'inicio' | 'sobre-mi' | 'portafolio' | 'cv' | 'blog' | 'guias' | 'galeria' | 'contacto' | 'reservas' | 'servicios' | 'fixer-bolivia' | 'tienda' | 'admin' | 'privacidad' | 'terminos' | 'eclipse-2026' | 'turismo' | 'turismo-bolivia';

/**
 * Servicio preseleccionado que viaja de /servicios al formulario de
 * cotización, para que el cliente no tenga que volver a explicar qué
 * necesita y el lead llegue completo al correo.
 */
export interface QuoteRequestContext {
  serviceId: string;
  serviceName: string;
  price: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  titleEn: string;
  category: 'cultural' | 'politica' | 'documental' | 'cobertura-int';
  categoryLabelEs: string;
  categoryLabelEn: string;
  roleEs: string;
  roleEn: string;
  year: string;
  clientEs?: string;
  clientEn?: string;
  descriptionEs: string;
  descriptionEn: string;
  imageUrl: string;
  images?: string[]; // All photos for the project gallery
  videoUrl?: string; // YouTube or Vimeo embed url
  isCaseStudy?: boolean;
  caseStudyId?: string;
  techDetailsEs: string[];
  techDetailsEn: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  contextEs: string;
  contextEn: string;
  challengesEs: string;
  challengesEn: string;
  solutionsEs: string;
  solutionsEn: string;
  resultEs: string;
  resultEn: string;
  roleEs: string;
  roleEn: string;
  teamEs: string;
  teamEn: string;
  hardwareEs: string[];
  hardwareEn: string[];
  softwareEs: string[];
  softwareEn: string[];
  awardEs?: string;
  awardEn?: string;
  imageUrl: string;
  videoUrl?: string;
  btsImages: { url: string; captionEs: string; captionEn: string }[];
}

export interface TimelineEvent {
  id: string;
  period: string;
  company: string;
  roleEs: string;
  roleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  achievementsEs: string[];
  achievementsEn: string[];
  logoPlaceholder: string;
}

export type ContentType = 'news' | 'analysis' | 'opinion' | 'reportage' | 'behind-scenes' | 'culture' | 'blog';

export interface BlogPost {
  id: string;
  slug: string;
  slugEn?: string;
  titleEs: string;
  titleEn: string;
  excerptEs: string;
  excerptEn: string;
  contentEs?: string; // Markdown or HTML representation (se carga bajo demanda)
  contentEn?: string;
  date: string; // Fecha de publicación (YYYY-MM-DD)
  publishedAt?: string; // Datetime real de publicación (ISO 8601 con zona horaria). Opcional: si falta, se deriva de `date`.
  dateModified?: string; // Datetime de la última corrección/edición (ISO 8601). Si falta, se usa `date` en el schema.
  readTimeEs: string;
  readTimeEn: string;
  imageUrl: string;
  imageCaption?: string; // Fuente o pie de la fotografía
  imageCreditUrl?: string; // Enlace a la página original del crédito de la imagen (si el autor lo exige)
  images?: string[]; // Galería de imágenes adicional
  categoryEs: string;
  categoryEn: string;
  videoUrl?: string; // Video de YouTube
  topicOfDay?: string; // Tema del día (DW-inspired)
  editorialPick?: boolean; // Selección editorial destacada
  enableComments: boolean; // Habilitar/deshabilitar comentarios
  font?: string; // Fuente personalizada para este post
  breaking?: boolean; // Noticia de última hora
  featured?: boolean; // Noticia destacada en portada
  contentType?: ContentType; // Trust Project: type of work classification
  views?: number; // Número de lecturas
  location?: string; // Ubicación de la noticia
  source?: string; // Fuente de la noticia (medio)
  sourceUrl?: string; // URL de la fuente original
  region?: 'Bolivia' | 'International' | 'US';
  draft?: boolean; // Borrador: no publicar en listado/sitemap/rss/páginas hasta aprobar
  seoTitle?: string; // Título SEO manual (si existe, se usa tal cual sin pasar por fitTitle)
  noindex?: boolean; // Si true: página se genera con <meta name="robots" content="noindex,follow">, NO entra en sitemap.xml ni RSS, pero SÍ se genera (no 404)
}

export interface Testimonial {
  id: string;
  name: string;
  roleEs: string;
  roleEn: string;
  companyEs: string;
  companyEn: string;
  textEs: string;
  textEn: string;
  avatarUrl?: string;
}

export interface Certificate {
  id: string;
  titleEs: string;
  titleEn: string;
  issuer: string;
  year: string;
  isPrimary: boolean;
  credentialUrl?: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  email: string;
  content: string;
  date: string;
  status: 'pending' | 'approved';
}

export interface User {
  id: string;
  name: string;
  email: string;
  // NOTA DE SEGURIDAD: Las contraseñas NUNCA se almacenan aquí.
  // La autenticación se gestiona exclusivamente por Firebase Auth.
  registeredAt: string;
}

// ==========================================
// TIPOS DE SERVICIOS
// ==========================================

export type ServiceType = 'filmacion' | 'edicion' | 'documental' | 'consultoria' | 'cobertura' | 'paquete-completo';

export type Currency = 'BOB' | 'USD';

export interface ServicePricing {
  id: string;
  type: ServiceType;
  nameEs: string;
  nameEn: string;
  descriptionEs: string;
  descriptionEn: string;
  basePrice: number;
  currency: Currency;
  duration: string; // "2 horas", "1 día", "por proyecto"
  popular?: boolean;
  featuresEs: string[];
  featuresEn: string[];
  icon: string;
}
