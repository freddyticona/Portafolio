/**
 * bentoProjects.ts — Fuente del BentoShowcase de la home.
 *
 * Los casos de audiovisual y diseño se derivan de las fuentes ya existentes
 * (`translations.ts` y `proyectos.ts`) para no duplicar textos ni perder
 * títulos, descripciones, etiquetas ni enlaces. Los casos de desarrollo e IA
 * son artículos reales del sitio, con su ruta canónica.
 *
 * `replacementImage` indica dónde colocar la exportación definitiva WebP de
 * Ultramock. Mientras ese archivo no exista, `image` apunta al recurso real
 * que ya sirve el sitio, así la home no muestra imágenes rotas.
 */
import { IMAGE_DIMENSIONS } from '../lib/imageDimensions';
import { portfolioItems } from '../translations';
import { proyectos } from './proyectos';

/** Metadatos mínimos de los 4 artículos destacados en Bento para evitar arrastrar
 *  los 624 artículos de blogPosts.ts al bundle inicial de la home. */
const BENTO_BLOG_META: Record<string, { titleEs: string; excerptEs: string; categoryEs: string; date: string; imageUrl: string }> = {
  'photocraft-vs-photoshop-editar-imagenes-ia': {
    titleEs: 'PhotoCraft: editar un PSD como en Photoshop, sin suscripción y con IA al lado',
    excerptEs: 'PhotoCraft abre PSD y PSB, trabaja con capas, máscaras, 16 capas de ajuste y más de 70 filtros, y está escrito en Rust. Guía paso a paso y flujo con ArtCraft Studio.',
    categoryEs: 'Tecnología y Creación',
    date: '2026-11-04',
    imageUrl: '/images/blog/tutoriales-ia-2026/photocraft-vs-photoshop-editar-imagenes-ia.jpg',
  },
  'smartsub-subtitulos-traduccion-doblaje-ia-open-source': {
    titleEs: 'SmartSub: la cadena completa de subtítulos, traducción y doblaje con IA en una sola app open source',
    excerptEs: 'Aplicación de escritorio gratuita y multiplataforma que integra transcripción con modelos locales, traducción en 20 servicios, doblaje con clonación de voz y quemado de subtítulos.',
    categoryEs: 'Análisis y Tecnología',
    date: '2026-07-31',
    imageUrl: '/images/blog/smartsub/home-en.webp',
  },
  'motion-graphics-con-agentes-ia-guia-inicio': {
    titleEs: 'Motion graphics con agentes de IA: por dónde empezar',
    excerptEs: 'Un agente de IA no anima por arte de magia: traduce una intención en capas, keyframes y una exportación. Guía práctica para integrar agentes en producción audiovisual.',
    categoryEs: 'Tutoriales',
    date: '2026-11-21',
    imageUrl: '/images/blog/tutoriales-ia-2026/artcraft-estudio-ia-guia-completa.jpg',
  },
  'artcraft-estudio-ia-guia-completa': {
    titleEs: 'ArtCraft: la suite de IA que cabe en tu escritorio y no te cobra por abrirla',
    excerptEs: 'ArtCraft Studio y las 16 Crafting Apps: cabina de generación 2D/3D y herramientas open source en Rust para imagen, video y motion graphics.',
    categoryEs: 'Tecnología y Creación',
    date: '2026-11-04',
    imageUrl: '/images/blog/tutoriales-ia-2026/artcraft-estudio-ia-guia-completa.jpg',
  },
};

export type BentoGroup = 'audiovisual' | 'branding' | 'ia';
export type BentoDetail = 'video' | 'document' | 'image' | 'article';

export interface BentoProject {
  id: string;
  group: BentoGroup;
  featured: boolean;
  title: string;
  description: string;
  longDescription: string;
  categoryLabel: string;
  tags: string[];
  facts: string[];
  year: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  surfaceColor: string;
  /** Color tomado de la paleta real del proyecto para borde y resplandor. */
  accentColor: string;
  href: string;
  detail: BentoDetail;
  videoUrl?: string;
  gallery?: string[];
  replacementImage: string;
}

export const BENTO_FILTERS = [
  { id: 'all', labelEs: 'Todos', labelEn: 'All' },
  { id: 'audiovisual', labelEs: 'Audiovisual & Motion', labelEn: 'Audiovisual & Motion' },
  { id: 'branding', labelEs: 'Diseño & Branding', labelEn: 'Design & Branding' },
  { id: 'ia', labelEs: 'Desarrollo & IA', labelEn: 'Development & AI' },
] as const;

export type BentoFilterId = (typeof BENTO_FILTERS)[number]['id'];

const FALLBACK_DIMENSIONS = { width: 1200, height: 630 };

/** Acentos tomados del contenido real de cada caso, no de una paleta decorativa. */
const GROUP_ACCENTS: Record<BentoGroup, string> = {
  audiovisual: '#D4AF37',
  branding: '#D4AF37',
  ia: '#8AB4F8',
};

const ACCENTS_BY_ID: Record<string, string> = {
  'world-atomic-week-2025': '#B19CFF',
  'documental-tipnis-el-placer-de-servir': '#7DD3A0',
  'gestion-residuos-la-paz': '#5AD1B6',
  'hampaturi-yungas-origen-agua': '#7CC8FF',
  'photocraft-vs-photoshop-editar-imagenes-ia': '#F0A878',
  'smartsub-subtitulos-traduccion-doblaje-ia-open-source': '#A78BFA',
  'motion-graphics-con-agentes-ia-guia-inicio': '#F0A0C0',
  'artcraft-estudio-ia-guia-completa': '#7DE2EA',
};

function channelLuminance(channel: number) {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string) {
  const value = hex.replace('#', '');
  if (!/^[0-9a-f]{6}$/i.test(value)) return 0;
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

/** Elige el color más cromático y legible de la paleta declarada del proyecto. */
function pickAccent(palette: string[]) {
  const candidates = palette
    .map((color) => {
      const value = color.replace('#', '');
      if (!/^[0-9a-f]{6}$/i.test(value)) return null;
      const channels = [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
      const saturation = (Math.max(...channels) - Math.min(...channels)) / (Math.max(...channels) || 1);
      const luminance = relativeLuminance(color);
      return { color, saturation, luminance };
    })
    .filter((candidate): candidate is { color: string; saturation: number; luminance: number } =>
      Boolean(candidate && candidate.saturation > 0.25 && candidate.luminance > 0.12)
    )
    .sort((a, b) => b.saturation - a.saturation || b.luminance - a.luminance);

  return candidates[0]?.color ?? GROUP_ACCENTS.branding;
}

function dimensionsOf(src: string) {
  return IMAGE_DIMENSIONS[src] ?? FALLBACK_DIMENSIONS;
}

function fromPortfolioItem(
  id: string,
  options: { featured: boolean; replacementImage: string }
): BentoProject {
  const item = portfolioItems.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Proyecto de portafolio no encontrado: ${id}`);
  if (!item.imageUrl) throw new Error(`Sin portada para el proyecto: ${id}`);

  const { width, height } = dimensionsOf(item.imageUrl);
  return {
    id: `bento-${item.id}`,
    group: 'audiovisual',
    featured: options.featured,
    title: item.title,
    description: item.descriptionEs,
    longDescription: item.descriptionEs,
    categoryLabel: item.categoryLabelEs,
    tags: [item.categoryLabelEs, ...item.techDetailsEs.slice(0, 2)],
    facts: [
      item.roleEs,
      item.clientEs ?? '',
      ...item.techDetailsEs,
    ].filter(Boolean),
    year: item.year,
    image: item.imageUrl,
    imageAlt: `${item.title}. ${item.descriptionEs}`,
    imageWidth: width,
    imageHeight: height,
    surfaceColor: '#0a0a0a',
    accentColor: ACCENTS_BY_ID[id] ?? GROUP_ACCENTS.audiovisual,
    href: item.videoUrl ?? '/portafolio',
    detail: item.videoUrl ? 'video' : 'image',
    videoUrl: item.videoUrl,
    replacementImage: options.replacementImage,
  };
}

function fromDesignProject(
  id: string,
  options: { featured: boolean; replacementImage: string }
): BentoProject {
  const project = proyectos.find((candidate) => candidate.id === id);
  if (!project) throw new Error(`Proyecto de diseño no encontrado: ${id}`);

  const { width, height } = dimensionsOf(project.portada_webp);
  return {
    id: `bento-${project.id}`,
    group: 'branding',
    featured: options.featured,
    title: project.titulo,
    description: project.subtitulo,
    longDescription: project.resumen_proyecto,
    categoryLabel: project.categoria,
    tags: [project.categoria, ...project.herramientas.slice(0, 2)],
    facts: project.herramientas,
    year: String(project.anio),
    image: project.portada_webp,
    imageAlt: `${project.titulo}. ${project.subtitulo}. ${project.resumen_proyecto}`,
    imageWidth: width,
    imageHeight: height,
    surfaceColor: project.paleta_colores[0] ?? '#0a0a0a',
    accentColor: pickAccent(project.paleta_colores),
    href: project.pdf_descargable ?? project.galeria_webp[0] ?? '/portafolio',
    detail: project.pdf_descargable ? 'document' : 'image',
    videoUrl: project.video_mp4 ?? undefined,
    gallery: project.galeria_webp,
    replacementImage: options.replacementImage,
  };
}

interface BlogBentoInput {
  slug: string;
  featured: boolean;
  tags: string[];
  facts: string[];
  /** WebP alternativo cuando el artículo publica PNG/JPG. */
  image?: string;
  replacementImage: string;
}

function fromBlogPost(input: BlogBentoInput): BentoProject {
  const post = BENTO_BLOG_META[input.slug];
  if (!post) throw new Error(`Artículo no encontrado en BENTO_BLOG_META: ${input.slug}`);

  const image = input.image ?? post.imageUrl;
  const { width, height } = dimensionsOf(image);
  const title = post.titleEs;
  const description = post.excerptEs;

  return {
    id: `bento-${input.slug}`,
    group: 'ia',
    featured: input.featured,
    title,
    description,
    longDescription: description,
    categoryLabel: post.categoryEs,
    tags: [...new Set([post.categoryEs, ...input.tags])],
    facts: input.facts,
    year: post.date.slice(0, 4),
    image,
    imageAlt: `${title}. ${description}`,
    imageWidth: width,
    imageHeight: height,
    surfaceColor: '#0a0a0a',
    accentColor: ACCENTS_BY_ID[input.slug] ?? GROUP_ACCENTS.ia,
    href: `/blog/${input.slug}`,
    detail: 'article',
    replacementImage: input.replacementImage,
  };
}

/**
 * El orden alterna 2 columnas + 1 columna para que la grilla de escritorio
 * cierre en filas completas sin huecos, también al aplicar un filtro.
 */
export const bentoProjects: BentoProject[] = [
  fromPortfolioItem('world-atomic-week-2025', {
    featured: true,
    replacementImage: '/images/bento/BENTO_WORLD_ATOMIC_WEEK_2025.WEBP',
  }),
  fromDesignProject('bienal-arquitectura', {
    featured: false,
    replacementImage: '/images/bento/BENTO_BIENAL_ARQUITECTURA.WEBP',
  }),
  fromDesignProject('aura-botanica', {
    featured: true,
    replacementImage: '/images/bento/BENTO_AURA_BOTANICA.WEBP',
  }),
  fromBlogPost({
    slug: 'photocraft-vs-photoshop-editar-imagenes-ia',
    featured: false,
    tags: ['PhotoCraft', 'Rust'],
    facts: ['PSD y PSB', 'Capas y máscaras', '16 capas de ajuste', 'Más de 70 filtros'],
    replacementImage: '/images/bento/BENTO_FOTOCRAFT_IA.WEBP',
  }),
  fromBlogPost({
    slug: 'smartsub-subtitulos-traduccion-doblaje-ia-open-source',
    featured: true,
    tags: ['Open source', 'Whisper'],
    facts: ['Transcripción local', '20 servicios de traducción', 'Clonación de voz', 'Subtítulos quemados'],
    image: '/images/blog/smartsub/home-en.webp',
    replacementImage: '/images/bento/BENTO_SMARTSUB_IA.WEBP',
  }),
  fromPortfolioItem('documental-tipnis-el-placer-de-servir', {
    featured: false,
    replacementImage: '/images/bento/BENTO_TIPNIS_PLACER_SERVIR.WEBP',
  }),
  fromPortfolioItem('gestion-residuos-la-paz', {
    featured: true,
    replacementImage: '/images/bento/BENTO_GESTION_RESIDUOS_LA_PAZ.WEBP',
  }),
  fromDesignProject('kova-studio', {
    featured: false,
    replacementImage: '/images/bento/BENTO_KOVA_STUDIO.WEBP',
  }),
  fromDesignProject('apex-night-run', {
    featured: true,
    replacementImage: '/images/bento/BENTO_APEX_NIGHT_RUN.WEBP',
  }),
  fromBlogPost({
    slug: 'motion-graphics-con-agentes-ia-guia-inicio',
    featured: false,
    tags: ['Motion graphics', 'Agentes de IA'],
    facts: ['Brief estructurado', 'Keyframes', 'Exportación'],
    replacementImage: '/images/bento/BENTO_MOTION_GRAPHICS_IA.WEBP',
  }),
  fromBlogPost({
    slug: 'artcraft-estudio-ia-guia-completa',
    featured: true,
    tags: ['ArtCraft Studio', 'Rust'],
    facts: ['Canvas 2D', 'Escenas 3D', '16 Crafting Apps', 'Open source'],
    replacementImage: '/images/bento/BENTO_ARTCRAFT_IA.WEBP',
  }),
  fromPortfolioItem('hampaturi-yungas-origen-agua', {
    featured: false,
    replacementImage: '/images/bento/BENTO_HAMPATURI_YUNGAS.WEBP',
  }),
];
