import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractArticles, escapeXml } from './extract-articles.js';
import { marked } from 'marked';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE = 'https://freddydev.net';
const TODAY = new Date().toISOString().slice(0, 10);

/**
 * Extrae el cuerpo HTML (idioma español) de un artículo a partir de su id.
 *
 * Los cuerpos viven en src/data/blogContent/group-XX.ts, donde XX = id % 39
 * (grupos 00..38). El formato es un objeto JSON-like con claves string (id) y
 * valores { "es": "HTML...", "en": "HTML..." }. Se captura el campo "es" con
 * una regex que respeta escapes (\\", \\\\, \\n, \\uXXXX).
 *
 * Devuelve null si no se encuentra el id o el archivo no existe, de modo que
 * el build nunca se rompe por un artículo sin cuerpo.
 *
 * @param {string|number} id
 * @returns {string|null}
 */
function loadArticleBody(id) {
  const num = parseInt(id, 10);
  if (!Number.isFinite(num)) return null;
  const group = num % 39;
  const groupFile = path.join(__dirname, '..', 'src', 'data', 'blogContent', 'group-' + String(group).padStart(2, '0') + '.ts');
  if (!fs.existsSync(groupFile)) return null;
  const src = fs.readFileSync(groupFile, 'utf-8');
  const keyIdx = src.indexOf('"' + id + '"');
  if (keyIdx === -1) return null;
  const esIdx = src.indexOf('"es"', keyIdx);
  if (esIdx === -1) return null;
  // find the colon after "es"
  const colonIdx = src.indexOf(':', esIdx);
  if (colonIdx === -1) return null;
  // find the opening quote of the value
  let i = colonIdx + 1;
  while (i < src.length && (src[i] === ' ' || src[i] === '\t' || src[i] === '\n' || src[i] === '\r')) i++;
  if (src[i] !== '"') return null;
  i++; // skip opening quote
  // scan the string, handling escapes
  let result = '';
  while (i < src.length) {
    const c = src[i];
    if (c === '"') {
      // end of string
      break;
    }
    if (c === '\\') {
      const next = src[i + 1];
      if (next === 'n') { result += '\n'; i += 2; continue; }
      if (next === 't') { result += '\t'; i += 2; continue; }
      if (next === 'r') { result += '\r'; i += 2; continue; }
      if (next === '"') { result += '"'; i += 2; continue; }
      if (next === '\\') { result += '\\'; i += 2; continue; }
      if (next === 'u') {
        const hex = src.slice(i + 2, i + 6);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) {
          result += String.fromCharCode(parseInt(hex, 16));
          i += 6;
          continue;
        }
      }
      // unknown escape: keep backslash and char
      result += c;
      i++;
      continue;
    }
    result += c;
    i++;
  }
  return result;
}

// ─── Contenido estático visible sin JS ────────────────────────────────
// Estilos inline (el CSS de Tailwind se aplica vía onload; sin JS no carga).
// Texto claro sobre el fondo #050505, enlaces en dorado institucional.
const STATIC_CSS = `<style>
#static-article{max-width:760px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#e5e5e5}
#static-article h1{font-size:1.9em;line-height:1.25;margin:0 0 8px;color:#ffffff}
#static-article h2{font-size:1.35em;margin:1.4em 0 .5em;color:#ffffff}
#static-article h3{font-size:1.15em;margin:1.2em 0 .4em;color:#f0f0f0}
#static-article a{color:#D4AF37;text-decoration:underline}
#static-article a:hover{color:#e8c847}
#static-article p{margin:0 0 16px}
#static-article ul,#static-article ol{margin:0 0 16px;padding-left:24px}
#static-article li{margin-bottom:6px}
#static-article img{max-width:100%;height:auto;border-radius:8px}
#static-article figure{margin:0 0 16px}
#static-article figcaption{font-size:13px;color:#9ca3af;margin-top:6px}
#static-article table{width:100%;border-collapse:collapse;margin:0 0 16px;font-size:.95em}
#static-article th,#static-article td{border:1px solid #3f3f46;padding:8px 10px;text-align:left;color:#e5e5e5}
#static-article th{background:#18181b;color:#ffffff}
#static-article blockquote{border-left:3px solid #D4AF37;margin:0 0 16px;padding:4px 14px;color:#c9c9c9}
#static-article code{background:#18181b;padding:2px 5px;border-radius:4px;font-size:.9em}
#static-article pre{background:#18181b;padding:12px;overflow:auto;border-radius:6px;color:#e5e5e5}
#static-article hr{border:none;border-top:1px solid #3f3f46;margin:20px 0}
</style>`;

// Inyecta el contenido DENTRO de #root: al montar, React reemplaza sus hijos
// completos, así que el bloque estático nunca queda duplicado en el DOM.
function injectStatic(html, inner) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">
${STATIC_CSS}
<div id="static-article">
${inner}
</div>
  </div>`
  );
}

// Markdown → HTML igual que BlogDetail.tsx: marked con breaks:true, se elimina
// el primer H1 (el título ya va en el encabezado del bloque) y los H1 restantes
// se degradan a H2 para dejar un solo H1 por página.
function prepareBody(raw) {
  if (!raw) return '';
  const parsed = marked.parse(raw, { breaks: true });
  let html = typeof parsed === 'string' ? parsed : '';
  html = html.replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>\s*/i, '');
  html = html.replace(/<(\/?)(h1)(\s[^>]*)?>/gi, '<$1h2$2>');
  return html;
}

// Extrae el texto visible de una página React (.tsx) para reproducir su
// contenido en el HTML estático desde la misma fuente que usa React.
function extractTsxText(relPath) {
  const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'pages', relPath), 'utf-8');
  const start = src.lastIndexOf('return (');
  if (start === -1) return '';
  let body = src.slice(start);
  body = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');              // comentarios JSX
  body = body.replace(/<\/?\w[^>]*>/g, '\n');                        // tags de bloque → salto
  body = body.replace(/<[^>]*>/g, ' ');                              // tags restantes (multilínea)
  body = body.replace(/\{[^{}]*\}/g, ' ');                          // expresiones JSX
  body = body
    .replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"').replace(/&amp;/g, '&').replace(/&apos;/g, "'").replace(/&#39;/g, "'");
  return body
    .split('\n')
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(s => s.length > 60)
    .filter(s => !/[{};]|=>|^\)|^(?:export|const|import|return|let|document\.|className|href)\b/.test(s))
    .filter((s, i, arr) => arr.indexOf(s) === i)
    .map(s => `<p>${escapeXml(s)}</p>`)
    .join('\n');
}


const escapeAttr = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

/** Título <= 60 caracteres, recortado en límite de palabra. */
function fitTitle(value, max = 60) {
  const clean = String(value || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const p = cut.lastIndexOf(' ');
  return (p > 12 ? cut.slice(0, p) : cut).replace(/[\s,;:.–—-]+$/, '') + '…';
}

/** Descripción 140-155 caracteres con gancho comercial. */
function fitDescription(value, hook = ' Cotiza tus servicios audiovisuales en La Paz por WhatsApp.') {
  const min = 140;
  const max = 155;
  let s = String(value || '').replace(/\s+/g, ' ').trim();
  if (s.length >= min && s.length <= max) return s;
  if (s.length > max) {
    const cut = s.slice(0, max - 1);
    const p = cut.lastIndexOf(' ');
    return (p >= min - 1 ? cut.slice(0, p) : cut).replace(/[\s,;:.]+$/, '') + '…';
  }
  for (const extra of [hook, ' Precios claros y entrega rápida.', ' Atención personalizada en Bolivia.']) {
    if (s.length >= min) break;
    s = (s + extra).replace(/\s+/g, ' ').trim();
  }
  if (s.length > max) {
    const cut = s.slice(0, max - 1);
    const p = cut.lastIndexOf(' ');
    s = (p >= min - 1 ? cut.slice(0, p) : cut).replace(/[\s,;:.]+$/, '') + '…';
  }
  return s;
}

/** FAQPage real de una guía, a partir de sus H2/H3 y el primer párrafo posterior. */
function buildGuideFaq(title, body) {
  const clean = (s) => String(s)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
  const plain = (s) => clean(s)
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|\s)\*([^*]+)\*/g, '$1$2')
    .replace(/^[\s>*+\-]+/, '')
    .replace(/^\d+[.)]\s+/, '');
  const qa = [];
  const push = (rawQ, rawA) => {
    const q = plain(rawQ).replace(/[:：]\s*$/, '');
    let a = plain(rawA);
    if (q.length < 10 || q.length > 160 || a.length < 40) return;
    if (a.length > 600) a = a.slice(0, 597).trimEnd() + '…';
    qa.push({ name: /[?¿]$/.test(q) ? q : `¿${q}?`, text: a });
  };
  // Prioriza una sección FAQ explícita: H3 con pregunta + párrafo de respuesta.
  const faqSection = (body || '').match(/<h2[^>]*>\s*(?:Preguntas frecuentes|Frequently asked questions)\s*<\/h2>([\s\S]*?)(?=<h2[^>]*>|$)/i);
  if (faqSection) {
    const qaRe = /<h3[^>]*>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3[^>]*>|$)/gi;
    let qm;
    while ((qm = qaRe.exec(faqSection[1])) !== null && qa.length < 5) {
      const p = qm[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      push(qm[1], p ? p[1] : '');
    }
  }
  const lines = (body || '').split(/\r?\n/);
  if (qa.length === 0) {
    for (let i = 0; i < lines.length && qa.length < 5; i++) {
      const heading = lines[i].match(/^#{2,4}\s+(.+)$/);
      if (!heading) continue;
      let answer = '';
      for (let j = i + 1; j < lines.length; j++) {
        const line = lines[j].trim();
        if (/^#{1,4}\s/.test(line)) break;
        if (!line || /^[-|:]+$/.test(line) || line.startsWith('|') || line.startsWith('---')) continue;
        answer = line;
        if (plain(line).length >= 40) break;
      }
      push(heading[1], answer);
    }
  }
  if (qa.length === 0) {
    const re = /<h[23][^>]*>([\s\S]*?)<\/h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)/gi;
    let m;
    while ((m = re.exec(body || '')) !== null && qa.length < 5) {
      const p = m[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      push(m[1], p ? p[1] : '');
    }
  }
  if (qa.length === 0) {
    const t = String(title).replace(/\s*\|\s*.*$/, '').trim();
    qa.push({ name: `¿Cómo se hace ${t}?`, text: `Esta guía explica paso a paso ${t.toLowerCase()}, con requisitos, costos actualizados y enlaces oficiales.` });
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(q => ({ '@type': 'Question', name: q.name, acceptedAnswer: { '@type': 'Answer', text: q.text } })),
  };
}

function primaryPage(article) {
  if (article.categoryEs === 'Guías y Trámites') return 'guias';
  return 'blog';
}

// Conteo real de guías — se deriva de la misma fuente que los artículos.
const GUIDE_COUNT = extractArticles().filter(a => (a.categoryEs || '') === 'Guías y Trámites').length;

const pages = {
  '': {
    title: 'Freddy Ticona | Camarógrafo en La Paz, Bolivia',
    desc: 'Camarógrafo y realizador en La Paz con 15+ años en TV y documentales. Filmación Full HD, edición y cobertura con precios claros. Cotiza por WhatsApp.',
    ogTitle: 'Freddy Ticona Guzmán | Camarógrafo y Realizador Audiovisual',
    path: '/'
  },
  'inicio': {
    title: 'Freddy Ticona | Camarógrafo en La Paz, Bolivia',
    desc: 'Camarógrafo y realizador en La Paz con 15+ años en TV y documentales. Filmación Full HD, edición y cobertura con precios claros. Cotiza por WhatsApp.',
    path: '/inicio',
    canonical: 'https://freddydev.net/',
    noindex: true
  },
  'sobre-mi': {
    title: 'Sobre Mí | Freddy Ticona, Camarógrafo en Bolivia',
    desc: '15 años en televisión boliviana, premio Eduardo Abaroa 2017 y experiencia en Bolivia TV, RTP y Red Uno. Conoce mi trayectoria y contrátame hoy.',
    path: '/sobre-mi'
  },
  'portafolio': {
    title: 'Portafolio Audiovisual | Freddy Ticona',
    desc: 'Documentales, coberturas y televisión en Bolivia TV, RTP y Red Uno. 8 proyectos reales con fotos y resultados. Cotiza una producción similar.',
    path: '/portafolio'
  },
  'cv': {
    title: 'CV de Camarógrafo en Bolivia | Freddy Ticona',
    desc: 'Formación en comunicación social y cinematografía, certificaciones técnicas y 15 años en TV boliviana. Descarga mi trayectoria y cotiza proyectos.',
    path: '/cv'
  },
  'blog': {
    title: 'Blog de Filmación y Edición | Freddy Ticona',
    desc: 'Tutoriales de cámara, edición y motion graphics con IA, además de guías prácticas para creadores en Bolivia. Aprende y cotiza tus proyectos.',
    path: '/blog'
  },
  'guias': {
    title: 'Guías de Trámites Bolivia 2026 | Freddy Ticona',
    desc: `${GUIDE_COUNT} guías paso a paso para trámites en Bolivia: SEGIP, licencia, SOAT, pasaporte y NIT. Requisitos, costos 2026 y enlaces oficiales. Empieza aquí.`,
    path: '/guias',
    ogImage: '/images/OG/OG_GUIAS.jpg',
    ogImageAlt: 'Guías de trámites en Bolivia 2026',
    ogSiteName: 'Guías de Trámites Bolivia',
    keywords: 'guías de trámites Bolivia 2026, SEGIP, SERECÍ, SIN, Gestora Pública, apostilla, licencia de conducir, SOAT, NIT'
  },
  'galeria': {
    title: 'Galería de Coberturas | Freddy Ticona',
    desc: 'Fotos reales de documentales, coberturas periodísticas y televisión en Bolivia. 8 proyectos con galerías completas y resultados. Cotiza tu cobertura.',
    path: '/galeria'
  },
  'eclipse-2026': {
    title: 'Eclipse Solar 2026 | Especial y Galería',
    desc: 'Especial del eclipse solar total del 12 de agosto de 2026: noticias por país, fotos, trayectoria y horarios. Sigue la cobertura completa ahora.',
    ogTitle: 'Especial Eclipse Solar Total 2026 | 10 Noticias y Galería',
    path: '/eclipse-2026'
  },
  'reportaje-iran-furia-epica': {
    title: 'Irán 2026 | Operación Furia Épica',
    desc: 'Reportaje especial sobre la Operación Furia Épica: cronología, actores y consecuencias del conflicto que reconfiguró Oriente Medio. Léelo ahora.',
    ogTitle: 'Operación Furia Épica | Reportaje Especial Irán',
    path: '/reportaje-iran-furia-epica'
  },
  'reportaje-gaza-desarme': {
    title: 'Gaza | Desarme en Disputa',
    desc: 'Reportaje especial sobre la tregua en Gaza: desarme de Hamás, retirada israelí y el Consejo de Paz. Análisis y cronología actualizada. Léelo ahora.',
    ogTitle: 'Gaza: Desarme en Disputa | Reportaje Especial',
    path: '/reportaje-gaza-desarme'
  },
  'reportaje-ucrania-estancamiento': {
    title: 'Ucrania | Negociaciones Estancadas',
    desc: 'Reportaje especial sobre el estancamiento de las negociaciones Rusia-Ucrania y la escalada militar de 2026. Cronología y análisis. Léelo ahora.',
    ogTitle: 'Ucrania: Negociaciones Estancadas | Reportaje Especial',
    path: '/reportaje-ucrania-estancamiento'
  },
  'reportaje-malvinas-historia': {
    title: 'Malvinas | 192 Años de Disputa',
    desc: 'Reportaje especial sobre la disputa por las Islas Malvinas: de la ocupación británica de 1833 a la base naval de 2026. Historia y análisis completo.',
    ogTitle: 'Malvinas: 192 Años de Disputa | Reportaje Especial',
    path: '/reportaje-malvinas-historia'
  },
  'servicios': {
    title: 'Servicios Audiovisuales en La Paz | Freddy Ticona',
    desc: 'Filmación Full HD, edición, documentales y reels en La Paz desde Bs. 400. Precios reales, entregas en 3 a 5 días y cotización directa por WhatsApp.',
    path: '/servicios'
  },
  'tienda': {
    title: 'Tienda Digital | Recursos para Creadores',
    desc: 'Compra guiones para Reels, LUTs cinematográficos y el compendio de guías de Bolivia 2026. Descarga inmediata y pago local por WhatsApp.',
    path: '/tienda'
  },
  'reservas': {
    title: 'Reserva tu Filmación en La Paz | Freddy Ticona',
    desc: 'Agenda tu sesión de video, edición o consultoría audiovisual en La Paz. Elige fecha, recibe confirmación inmediata y cotiza tu proyecto sin compromiso.',
    path: '/reservas'
  },
  'contacto': {
    title: 'Contacto | Camarógrafo en La Paz, Bolivia',
    desc: 'Hablemos de tu proyecto: filmación, edición o documental en La Paz. Respuesta rápida por WhatsApp o formulario con presupuesto personalizado.',
    path: '/contacto'
  },
  'privacidad': {
    title: 'Política de Privacidad y Cookies | FreddyDev.net',
    desc: 'Política de privacidad de freddydev.net: cómo recopilamos, usamos y protegemos tus datos personales. Cumple GDPR y Ley N° 164 de Bolivia. Incluye cookies de terceros (Google Analytics y Google AdSense).',
    path: '/privacidad'
  },
  'terminos': {
    title: 'Términos de Uso y Descargo | FreddyDev.net',
    desc: 'Términos de uso de freddydev.net: las guías de trámites de Bolivia son informativas. freddydev.net no tiene afiliación ni representa a SEGIP, SERECÍ, Migración, Policía Boliviana ni SEPREC.',
    path: '/terminos'
  },
};

// Artículos del blog y noticias — extraídos dinámicamente de src/data/blogPosts.ts
const _rawArticles = extractArticles();
const articles = _rawArticles.map(a => ({
  id: a.id || '',
  slug: a.slug,
  title: a.titleEs,
  titleEn: a.titleEn || '',
  desc: a.excerpt,
  date: a.date || '',
  publishedAt: a.publishedAt || '',
  dateModified: a.dateModified || '',
  imageUrl: a.imageUrl || '',
  source: a.source || '',
  sourceUrl: a.sourceUrl || '',
  imageCaption: a.imageCaption || '',
  categoryEs: a.categoryEs || '',
}));

// Validación dura: el build FALLA si algún artículo queda sin cuerpo.
// El cuerpo se busca en src/data/blogContent/group-XX.ts (XX = id % 39) y,
// como respaldo, en un contentEs inline dentro de blogPosts.ts.
const _postsRaw = fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'blogPosts.ts'), 'utf-8');
function hasInlineBody(id) {
  const m = _postsRaw.match(new RegExp('id: "' + id + '",\\s*[\\s\\S]*?contentEs: `([\\s\\S]*?)`'));
  return m ? m[1] : null;
}
const missingBody = [];
for (const a of articles) {
  const body = loadArticleBody(a.id) || hasInlineBody(a.id);
  const textLen = body ? body.replace(/<[^>]+>/g, '').replace(/\s+/g, '').length : 0;
  if (textLen < 50) missingBody.push(`${a.id || '?'} (${a.slug})`);
}
if (missingBody.length) {
  throw new Error(`Artículos sin cuerpo (sin entrada en group-XX.ts ni contentEs inline): ${missingBody.join(', ')}`);
}

const distDir = path.join(__dirname, '..', 'dist');

// Catálogo real de servicios y precios — misma fuente que la app y el
// JSON-LD de cliente (src/data/servicesPricing.json → src/config.ts).
const SERVICES_PRICING = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'servicesPricing.json'), 'utf-8')
);

// Catálogo de la tienda (misma fuente JSON que la app).
const STORE_PRODUCTS = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'storeProducts.json'), 'utf-8')
);

// OG por ruta: imágenes 1200x630 WebP con nombres en mayúsculas.
const OG_BY_ROUTE = {
  '': `${SITE}/images/OG/OG_HOME.webp`,
  inicio: `${SITE}/images/OG/OG_HOME.webp`,
  servicios: `${SITE}/images/OG/OG_SERVICIOS.webp`,
  blog: `${SITE}/images/OG/OG_BLOG.webp`,
  guias: `${SITE}/images/OG/OG_GUIAS.webp`,
  tienda: `${SITE}/images/OG/OG_TIENDA.webp`,
};

if (!fs.existsSync(distDir)) {
  console.error('❌ dist/ no encontrado. Ejecuta "npm run build" primero.');
  process.exit(1);
}

// Plantilla: dist/index.html tras el build de Vite (enlaces con hash). Para
// que el script sea idempotente, #root se restablece a vacío: si una corrida
// anterior dejó contenido estático dentro de #root, todas las páginas lo
// heredarían y los injectStatic posteriores harían no-op.
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
  .replace(/<div id="root"><\/div>/, '<div id="root"></div>')
  .replace(/<div id="root">[\s\S]*?<\/div>(\s*)(?=<script|<\/body>)/, '<div id="root"></div>$1');

// Identidad editorial de la sección de noticias (debe coincidir con
// src/lib/structuredData.ts para que el HTML estático que lee Googlebot
// sea idéntico al schema inyectado en cliente).
const NEWS_PUBLICATION_NAME = 'FreddyDev Noticias';
const NEWS_ORGANIZATION_LOGO = 'https://freddydev.net/images/news-logo.png';
const NEWS_LOGO_WIDTH = 600;
const NEWS_LOGO_HEIGHT = 60;

// Mapa de dimensiones reales de las imágenes (públicas, generadas por
// generate-image-dimensions.mjs antes del build).
const imageDimsPath = path.join(__dirname, 'image-dimensions.json');
const IMAGE_DIMENSIONS = fs.existsSync(imageDimsPath)
  ? JSON.parse(fs.readFileSync(imageDimsPath, 'utf-8'))
  : {};

/** Hash determinista (djb2) para derivar hora estable por artículo del slug. */
function slugHash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

/** Deriva HH:mm:ss entre 08:00:00 y 19:59:59 a partir del slug. */
function deriveTimeFromSlug(slug) {
  const SECONDS = 12 * 3600;
  const offset = slugHash(slug || '') % SECONDS;
  const total = 8 * 3600 + offset;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

/** Convierte a datetime ISO 8601 completo (usa publishedAt si existe). */
function toFullIsoDateTime(date, slug) {
  if (!date) return '';
  if (/\d{4}-\d{2}-\d{2}T/.test(date)) return date;
  return `${date}T${deriveTimeFromSlug(slug)}-04:00`;
}

// Eliminar el schema original (Person, LocalBusiness, VideoObject, Article, BreadcrumbList)
// para que las páginas de artículos no hereden VideoObject de contenido no visible en esas URLs.
const cleanIndexHtml = indexHtml.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '');

for (const [key, meta] of Object.entries(pages)) {
  // /guias usa el HTML limpio: no debe heredar Person/LocalBusiness/OfferCatalog/Service.
  let html = key === 'guias' ? cleanIndexHtml : indexHtml;
  const pageTitle = fitTitle(meta.title);
  const pageDesc = fitDescription(meta.desc);

  // Replace title
  html = html.replace(
    /<title>.*?<\/title>/,
    `<title>${pageTitle}</title>`
  );

  // Replace meta description
  html = html.replace(
    /<meta name="description" content=".*?"/,
    `<meta name="description" content="${pageDesc}"`
  );

  // Replace OG title
  html = html.replace(
    /<meta property="og:title" content=".*?"/,
    `<meta property="og:title" content="${fitTitle(meta.ogTitle || meta.title)}"`
  );

  // Replace OG description
  html = html.replace(
    /<meta property="og:description" content=".*?"/,
    `<meta property="og:description" content="${pageDesc}"`
  );

  // Replace OG url + OG image diferenciada por ruta (1200x630 WebP)
  html = html.replace(
    /<meta property="og:url" content=".*?"/,
    `<meta property="og:url" content="${SITE}${meta.path}"`
  );
  const pageOg = meta.ogImage
    ? `${SITE}${meta.ogImage}`
    : (OG_BY_ROUTE[key] || `${SITE}/images/OG/OG_HOME.webp`);
  html = html.replace(
    /<meta property="og:image" content=".*?"/,
    `<meta property="og:image" content="${pageOg}"`
  );

  // Replace Twitter title
  html = html.replace(
    /<meta name="twitter:title" content=".*?"/,
    `<meta name="twitter:title" content="${fitTitle(meta.ogTitle || meta.title)}"`
  );

  // Replace Twitter description
  html = html.replace(
    /<meta name="twitter:description" content=".*?"/,
    `<meta name="twitter:description" content="${pageDesc}"`
  );

  html = html.replace(
    /<meta name="twitter:image" content=".*?"/,
    `<meta name="twitter:image" content="${pageOg}"`
  );

  // Replace Twitter URL
  html = html.replace(
    /<meta name="twitter:url" content=".*?"/,
    `<meta name="twitter:url" content="${SITE}${meta.path}"`
  );

  // Replace canonical URL (con override para páginas como /inicio → /)
  const canonicalUrl = meta.canonical || `${SITE}${meta.path}`;
  html = html.replace(
    /<link rel="canonical" href=".*?"/,
    `<link rel="canonical" href="${canonicalUrl}"`
  );

  // noindex para páginas duplicadas
  if (meta.noindex) {
    html = html.replace(
      /<meta name="robots" content=".*?"/,
      `<meta name="robots" content="noindex, follow"`
    );
  }

  // Add hreflang — el contenido se sirve en ambos idiomas en la misma URL (toggle), sin URLs /en
  const esUrl = canonicalUrl;
  html = html.replace(
    '</head>',
    `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`
  );

  // Home: contenido real visible sin JS (hero textual + servicios + artículos).
  if (key === '') { console.log('DEBUG home key=' + JSON.stringify(key));
    const homeInner =
      `<h1>${escapeXml(pages[''].title)}</h1>` +
      `<p>${escapeXml(pages[''].desc)}</p>` +
      `<h2>Servicios audiovisuales en La Paz</h2>` +
      `<ul>${SERVICES_PRICING.slice(0, 10).map(s =>
        `<li><a href="/servicios/${s.id}">${escapeXml(s.nameEs)}</a>${s.basePrice ? ` — desde Bs. ${s.basePrice}` : ''}</li>`).join('')}</ul>` +
      `<h2>Últimos artículos y guías</h2>` +
      `<ul>${articles.slice(0, 10).map(a =>
        `<li><a href="/${primaryPage(a)}/${a.slug}">${escapeXml(a.title)}</a></li>`).join('')}</ul>` +
      `<p><a href="/servicios">Ver todos los servicios</a> · <a href="/guias">Ver las guías de trámites</a></p>`;
    html = injectStatic(html, homeInner);
  }

  // /guias: metadatos propios, JSON-LD del índice y cuerpo estático legible
  // sin JavaScript. El bloque se oculta en cuanto la app monta (clase .js).
  if (key === 'guias') {
    html = html.replace(/<meta name="keywords" content="[^"]*"/,
      `<meta name="keywords" content="${escapeAttr(meta.keywords)}"`);
    html = html.replace(/<meta property="og:site_name" content="[^"]*"/,
      `<meta property="og:site_name" content="${escapeAttr(meta.ogSiteName)}"`);
    html = html.replace(/<meta property="og:image:alt" content="[^"]*"/,
      `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}"`);
    // Etiquetas heredadas del portafolio sin efecto en esta ruta.
    html = html.replace(/\s*<meta name="(?:geo\.region|ICBM|revisit-after|distribution|rating)"[^>]*\/>/gi, '');

    const guiaArticles = articles
      .filter(a => a.categoryEs === 'Guías y Trámites')
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const guiaGroupTitle = (post) => {
      const lower = `${post.title} ${post.titleEn || ''}`.toLowerCase();
      const has = (...terms) => terms.some(term => lower.includes(term));
      const hasWord = (word) => new RegExp(`\\b${word}\\b`).test(lower);
      if (has('bono', 'bonus', 'subsidio', 'subsidy', 'prenatal', 'azurduy', 'juancito')) return 'Bonos y Subsidios';
      if (has('segip', 'cédula', 'cedula', 'identity card', 'id card')) return 'SEGIP · Identidad';
      if (has('soat', 'ruat', 'licencia de conducir', 'vehicular', 'tránsito', 'transito', 'multa', 'placa', 'driver', 'traffic', 'vehicle', 'license plate')) return 'Vehículos y Tránsito';
      if (has('pasaporte', 'visa', 'apostilla', 'extranjero', 'passport', 'apostille', 'foreign')) return 'Migración y Documentos Internacionales';
      if (has('antecedente', 'penal', 'policial', 'background check', 'criminal record', 'police record')) return 'Antecedentes y Seguridad';
      if (has('matrimonio', 'defunción', 'defuncion', 'nacimiento', 'marriage', 'birth', 'death certificate', 'civil registry')) return 'Registro Civil (SERECÍ)';
      if (has('gestora', 'aporte', 'pensión', 'pension', 'jubilación', 'jubilacion', 'contribution', 'retirement')) return 'Pensiones y Aportes';
      if (has('discapacidad', 'salud', 'disability', 'health')) return 'Salud y Discapacidad';
      if (has('empresa', 'marca', 'senapi', 'funcionamiento', 'sep-re', 're-iva', 'impuesto', 'company', 'trademark', 'business license', 'tax') || hasWord('nit')) return 'Negocios y Tributación';
      if (has('firma digital', 'facturación electrónica', 'facturacion electronica', 'adsib', 'digital signature', 'electronic invoic')) return 'Trámites Digitales';
      return 'Otros trámites';
    };

    const guiaGroups = [];
    for (const post of guiaArticles) {
      const name = guiaGroupTitle(post);
      const group = guiaGroups.find(g => g.name === name);
      if (group) group.posts.push(post);
      else guiaGroups.push({ name, posts: [post] });
    }

    const guiaSections = guiaGroups.map(group =>
      `<section><h2>${escapeXml(group.name)}</h2><ul>` +
      group.posts.map(p => `<li><a href="/guias/${p.slug}">${escapeXml(p.title)}</a></li>`).join('') +
      `</ul></section>`).join('\n');

    const guiaBody = `<div id="prerender-guias" class="max-w-7xl mx-auto px-4 py-16">
    <h1>Guías de Trámites Bolivia</h1>
    <p>Trámites explicados paso a paso: requisitos, costos actualizados y enlaces oficiales. ${guiaArticles.length} guías disponibles.</p>
    ${guiaSections}
  </div>`;
    html = injectStatic(html, guiaBody);

    const guiaSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE}/guias#page`,
          name: 'Guías de Trámites Bolivia 2026',
          url: `${SITE}/guias`,
          mainEntity: { '@id': `${SITE}/guias#itemlist` }
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE}/guias#itemlist`,
          numberOfItems: guiaArticles.length,
          itemListElement: guiaArticles.map((post, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: post.title,
            url: `${SITE}/guias/${post.slug}`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE}/guias#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
            { '@type': 'ListItem', position: 2, name: 'Guías', item: `${SITE}/guias` }
          ]
        }
      ]
    };
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(guiaSchema)}</script>\n  </head>`);
  }

  // /blog: listado visible de artículos sin JS (mismos metadatos que React).
  if (key === 'blog') { console.log('DEBUG blog key=' + JSON.stringify(key));
    const blogInner =
      `<h1>${escapeXml(pages['blog'].title)}</h1>` +
      `<p>${escapeXml(pages['blog'].desc)}</p>` +
      `<h2>Artículos (${articles.length})</h2>` +
      `<ul>${articles.map(a =>
        `<li><a href="/${primaryPage(a)}/${a.slug}">${escapeXml(a.title)}</a> — ${escapeXml(a.date)}</li>`).join('')}</ul>`;
    html = injectStatic(html, blogInner);
  }

  // VideoObject JSON-LD para la página dedicada del showreel
  if (meta.video) {
    const videoSchema = `{
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "name": "Freddy Ticona Guzmán - Showreel Audiovisual 2026",
      "description": "Showreel profesional de Freddy Ticona Guzmán: documentales, cobertura periodística, producciones televisivas y proyectos internacionales. Más de 15 años de experiencia.",
      "thumbnailUrl": "https://img.youtube.com/vi/MK4au-qQcsw/hqdefault.jpg",
      "uploadDate": "2026-07-01T12:00:00-04:00",
      "embedUrl": "https://www.youtube.com/embed/MK4au-qQcsw",
      "contentUrl": "https://www.youtube.com/watch?v=MK4au-qQcsw",
      "author": {
        "@type": "Person",
        "name": "Freddy Ticona Guzmán",
        "url": "${SITE}/#person"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Freddy Ticona - Servicios Audiovisuales",
        "logo": {
          "@type": "ImageObject",
          "url": "${SITE}/favicon.ico"
        }
      }
    }`;
    html = html.replace('</head>', `    <script type="application/ld+json">${videoSchema}</script>\n  </head>`);
  }

  // Services + FAQ JSON-LD para la página /servicios.
  // Usa el catálogo real (src/data/servicesPricing.json) para que el schema
  // estático y el contenido visible muestren los mismos servicios y precios.
  if (key === 'servicios') {
    const servicesSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Servicios Audiovisuales',
      description: 'Servicios de filmación, edición, fotografía y animación con precios base en La Paz, Bolivia',
      itemListElement: SERVICES_PRICING.map((service, index) => ({
        '@type': 'Service',
        position: index + 1,
        name: service.nameEs,
        description: service.descriptionEs,
        serviceType: service.type,
        provider: { '@id': `${SITE}/#business` },
        areaServed: [
          { '@type': 'City', name: 'La Paz' },
          { '@type': 'City', name: 'El Alto' },
          { '@type': 'Country', name: 'Bolivia' }
        ],
        offers: {
          '@type': 'Offer',
          price: String(service.basePrice),
          priceCurrency: service.currency,
          availability: 'https://schema.org/InStock',
          url: `${SITE}/servicios`
        }
      }))
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Cuánto tiempo toma la entrega?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'El material finalizado se entrega en un plazo de 3 a 5 días hábiles posteriores a la conclusión de la grabación o recepción del material.'
          }
        },
        {
          '@type': 'Question',
          name: '¿Viajas a otras ciudades?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sí, estoy disponible para todo Bolivia con costo adicional de viáticos.'
          }
        },
        {
          '@type': 'Question',
          name: '¿Qué incluye el precio?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cada tarifa incluye preproducción, grabación multicámara Full HD (2 cámaras Nikon D5100), audio profesional inalámbrico con micrófono Rode Wireless GO 3, edición, corrección de color y entrega final en MP4 (H.264).'
          }
        }
      ]
    };

    const professionalServiceSchema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': `${SITE}/#professional-service`,
      name: 'Freddy Ticona - Servicios Audiovisuales Profesionales',
      description: 'Servicio profesional de filmación, edición, fotografía y producción audiovisual en La Paz, Bolivia, con más de 15 años de experiencia.',
      url: `${SITE}/servicios`,
      provider: { '@id': `${SITE}/#business` },
      areaServed: [
        { '@type': 'City', name: 'La Paz' },
        { '@type': 'City', name: 'El Alto' },
        { '@type': 'Country', name: 'Bolivia' }
      ],
      priceRange: '$$'
    };

    html = html.replace(
      '</head>',
      `    <script type="application/ld+json">${JSON.stringify(servicesSchema)}</script>\n` +
      `    <script type="application/ld+json">${JSON.stringify(professionalServiceSchema)}</script>\n` +
      `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n  </head>`
    );
  }

    // /servicios: listado visible del catálogo real (servicesPricing.json).
    if (key === 'servicios') {
      const serviciosInner =
        `<h1>${escapeXml(pages['servicios'].title)}</h1>` +
        `<p>${escapeXml(pages['servicios'].desc)}</p>` +
        `<h2>Catálogo de servicios (${SERVICES_PRICING.length})</h2>` +
        `<ul>${SERVICES_PRICING.map(s => {
          const price = s.basePrice === 0 ? 'Gratis' : `desde Bs. ${s.basePrice}`;
          return `<li><a href="/servicios/${s.id}">${escapeXml(s.nameEs)}</a> — ${price} · ${escapeXml(s.descriptionEs)}</li>`;
        }).join('')}</ul>`;
      html = injectStatic(html, serviciosInner);
    }

    // Resto de rutas: contenido real visible sin JS.
    if (key && !['guias', 'servicios', 'blog', 'tienda'].includes(key)) {
      let genericInner = `<h1>${escapeXml(meta.title)}</h1>` +
        `<p>${escapeXml(meta.desc)}</p>`;
      if (key === 'contacto') {
        genericInner += `
          <h2>Contacto directo</h2>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/59162408420">+591 62408420</a></li>
            <li>Email: <a href="mailto:freddyticona62@gmail.com">freddyticona62@gmail.com</a></li>
            <li>Horario: lunes a viernes 09:00–19:00, sábados 09:00–14:00 (hora Bolivia)</li>
            <li>Ubicación: La Paz, Bolivia — coberturas en todo el país</li>
          </ul>`;
      }
      if (key === 'galeria') {
        genericInner += `
          <h2>Coberturas y documentales</h2>
          <p>Fotografías reales de coberturas periodísticas, documentales y televisivas: TIPNIS, Gran Poder, Moscú, Potosí, Trinidad y más.</p>
          <p><a href="/portafolio">Ver el portafolio completo con fichas por proyecto</a></p>`;
      }
      if (key === 'privacidad' || key === 'terminos') {
        const tsxText = extractTsxText(key === 'privacidad' ? 'PrivacyPage.tsx' : 'TermsPage.tsx');
        if (tsxText) genericInner += tsxText;
      }
      html = injectStatic(html, genericInner);
    }

  // Write the file
  { const _h1 = (html.match(/<h1[^>]*>([^<]*)<\/h1>/) || [])[1] || '(ninguno)'; console.log('DEBUG write key=' + JSON.stringify(key) + ' h1=' + _h1.slice(0, 50)); }
  if (key === '') {
    // Root page — overwrite index.html
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    console.log(`✅ / → ${meta.title}`);
  } else {
    const dir = path.join(distDir, key);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
    console.log(`✅ /${key} → ${meta.title}`);
  }
}

// Generate individual article pages (cada artículo en su ruta primaria)
// Usar cleanIndexHtml sin el schema original para evitar que páginas de artículos
// hereden VideoObject de contenido no visible (causa "Video is not on a display page")
for (const article of articles) {
  const route = primaryPage(article);
  const dir = path.join(distDir, route, article.slug);
  fs.mkdirSync(dir, { recursive: true });
  let html = cleanIndexHtml;
  const articleUrl = `${SITE}/${route}/${article.slug}`;
  const imgUrl = article.imageUrl ? (article.imageUrl.startsWith('http') ? article.imageUrl : `${SITE}${article.imageUrl}`) : 'https://freddydev.net/og-image.jpg';
  const articleType = route === 'guias' ? 'TechArticle' : route === 'blog' ? 'BlogPosting' : 'NewsArticle';
  const articleTitle = fitTitle(`${article.title} | Freddy Ticona`);
  const articleDesc = fitDescription(article.desc);
  html = html.replace(/<title>.*?<\/title>/, `<title>${articleTitle}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${articleDesc}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${articleTitle}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${articleDesc}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${articleUrl}"`);
  html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${imgUrl}"`);
  html = html.replace(/<meta property="og:type" content=".*?"/, `<meta property="og:type" content="article"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${articleTitle}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${articleDesc}"`);
  html = html.replace(/<meta name="twitter:url" content=".*?"/, `<meta name="twitter:url" content="${articleUrl}"`);
  html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${imgUrl}"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${articleUrl}"`);
  // Identidad: la sección de noticias no debe heredar la marca del portafolio
  // (auditoría SEO). og:site_name refleja la sección según la ruta primaria.
  const siteName = route === 'noticias' ? 'FreddyDev - Noticias' : 'Freddy Ticona Guzmán';
  html = html.replace(/<meta property="og:site_name" content=".*?"/, `<meta property="og:site_name" content="${siteName}"`);
  // og:image:alt descriptivo del artículo (evita heredar "Camarógrafo Profesional")
  const imgAlt = escapeAttr(article.imageCaption || article.title);
  html = html.replace(/<meta property="og:image:alt" content=".*?"/, `<meta property="og:image:alt" content="${imgAlt}"`);
  // meta keywords derivados del artículo (evita keywords del portafolio en noticias)
  const keywords = [article.categoryEs, article.source, article.title.split(/\s+/).slice(0, 6).join(' ')].filter(Boolean).join(', ');
  html = html.replace(/<meta name="keywords" content=".*?"/, `<meta name="keywords" content="${escapeAttr(keywords)}"`);
  // Twitter image alt para consistencia con og:image:alt
  html = html.replace(/<meta name="twitter:image:alt" content=".*?"/, `<meta name="twitter:image:alt" content="${imgAlt}"`);
  // Article structured data (datePublished con hora, dateModified real, ImageObject con dimensiones)
  const dims = article.imageUrl ? IMAGE_DIMENSIONS[article.imageUrl] : undefined;
  const published = toFullIsoDateTime(article.publishedAt || article.date, article.slug);
  const modified = toFullIsoDateTime(article.dateModified || article.publishedAt || article.date, article.slug);

  // Construir el schema como objeto y serializar (evita problemas de escape).
  const schemaObj = {
    '@context': 'https://schema.org',
    '@type': articleType,
    headline: article.title,
    description: article.desc || '',
    image: {
      '@type': 'ImageObject',
      url: imgUrl,
      ...(article.imageCaption ? { caption: article.imageCaption } : {}),
      ...(dims?.width ? { width: dims.width } : {}),
      ...(dims?.height ? { height: dims.height } : {}),
    },
    url: articleUrl,
    datePublished: published,
    dateModified: modified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    author: {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Freddy Ticona Guzmán',
      jobTitle: 'Camarógrafo y Realizador Audiovisual',
      url: SITE,
    },
    publisher:
      route === 'noticias'
        ? {
            '@type': 'NewsMediaOrganization',
            '@id': `${SITE}/#news-organization`,
            name: NEWS_PUBLICATION_NAME,
            url: `${SITE}/noticias`,
            description: 'Redacción de noticias de FreddyDev especializada en actualidad boliviana, cobertura internacional y análisis de medios. Contenido verificado, con atribución transparente de fuentes.',
            logo: { '@type': 'ImageObject', url: NEWS_ORGANIZATION_LOGO, width: NEWS_LOGO_WIDTH, height: NEWS_LOGO_HEIGHT },
          }
        : {
            '@type': 'Organization',
            name: 'Freddy Ticona - Servicios Audiovisuales',
            logo: { '@type': 'ImageObject', url: NEWS_ORGANIZATION_LOGO, width: NEWS_LOGO_WIDTH, height: NEWS_LOGO_HEIGHT },
          },
    ...(article.categoryEs ? { articleSection: article.categoryEs } : {}),
    ...(route === 'noticias' ? { dateline: 'La Paz, Bolivia', inLanguage: 'es' } : {}),
  };

  // Un único bloque JSON-LD por página: las guías añaden el FAQPage al array
  // para cumplir la convención de un solo script también en el HTML estático.
  const schemas = [schemaObj];
  if (route === 'guias') {
    const body = loadArticleBody(article.id);
    if (body) schemas.push(buildGuideFaq(article.title, body));
  }
  const articleSchema = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
  html = html.replace('</head>', `    <script type="application/ld+json">${articleSchema}</script>\n  </head>`);
  // Meta tags de artículo (Google News, Facebook, X leen HTML estático)
  const articleMeta = `
    <meta property="article:published_time" content="${published}" />
    <meta property="article:modified_time" content="${modified}" />
    ${article.categoryEs ? `<meta property="article:section" content="${article.categoryEs.replace(/"/g, '&quot;')}" />` : ''}
  `;
  html = html.replace('</head>', `${articleMeta}\n  </head>`);
  // hreflang — el contenido se sirve en ambos idiomas en la misma URL (toggle), sin URLs /en
  const esUrl = articleUrl;
  html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`);
  // Incluir contenido VISIBLE dentro de #root para crawlers que no ejecutan
  // JS (Googlebot sin render, crawlers de IA) y para AdSense, que revisa el
  // HTML servido. El bloque vive DENTRO del div#root: al montar, React
  // (createRoot().render()) reemplaza sus hijos completos, así que el cuerpo
  // estático nunca queda duplicado junto al render de BlogDetail.
  const articleBodyHtml = prepareBody((typeof loadArticleBody === 'function') ? loadArticleBody(article.id) : null);
  const coverSrc = article.imageUrl
    ? (/^https?:\/\//i.test(article.imageUrl) ? article.imageUrl : `${SITE}${article.imageUrl}`)
    : '';
  const byline = [article.categoryEs, article.date].filter(Boolean).map(v => escapeXml(v)).join(' · ');
  const staticArticle = `
  <div id="static-article">
    ${coverSrc ? `<figure style="margin:0 0 16px"><img src="${escapeAttr(coverSrc)}" alt="${escapeAttr(article.imageCaption || article.title)}" style="width:100%;height:auto;border-radius:8px" />${article.imageCaption ? `<figcaption style="font-size:13px;color:#9ca3af;margin-top:6px">${escapeXml(article.imageCaption)}</figcaption>` : ''}</figure>` : ''}
    <h1 style="font-size:1.9em;line-height:1.25;margin:0 0 8px">${escapeXml(article.title)}</h1>
    <p style="font-size:0.95em;color:#9ca3af;margin:0 0 12px">${byline}${article.source ? ` · Fuente: ${escapeXml(article.source)}` : ''}</p>
    <p style="margin:0 0 16px"><em>${escapeXml(article.desc)}</em></p>
    ${articleBodyHtml ? `<article>${articleBodyHtml}</article>` : ''}
    ${route === 'guias' ? (() => {
      const stop = new Set(['como','sacar','bolivia','guia','guias','2026','certificado','requisitos','costos','paso','para','del','la','el','los','las','en','de','un','una','todo','sobre']);
      const words = new Set((article.title.toLowerCase().match(/[a-záéíóúñ]{4,}/g) || []).filter(w => !stop.has(w)));
      const related = articles
        .filter(a => a.slug !== article.slug && a.categoryEs === 'Guías y Trámites')
        .map(a => ({ a, score: (a.title.toLowerCase().match(/[a-záéíóúñ]{4,}/g) || []).filter(w => words.has(w) && !stop.has(w)).length }))
        .sort((x, y) => y.score - x.score)
        .slice(0, 4)
        .map(x => x.a);
      if (!related.length) return '';
      return `<section><h2>Guías relacionadas</h2><ul>${related.map(a => `<li><a href="/guias/${a.slug}">${escapeXml(a.title)}</a></li>`).join('')}</ul></section>`;
    })() : ''}
  </div>`.trim();
  html = injectStatic(html, staticArticle);
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  console.log(`✅ /${route}/${article.slug}`);
}

// Fichas individuales de servicios: URL propia, precio visible y schema
// Service + Offer + BreadcrumbList + FAQPage para búsquedas con intención
// ("cuánto cuesta X en La Paz 2026").
const servicesCatalog = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'servicesPricing.json'), 'utf-8'));
for (const service of servicesCatalog) {
  const dir = path.join(distDir, 'servicios', service.id);
  fs.mkdirSync(dir, { recursive: true });
  let html = cleanIndexHtml;
  const url = `${SITE}/servicios/${service.id}`;
  const isFree = service.basePrice === 0;
  const priceLabel = isFree ? 'Gratis' : service.currency === 'BOB' ? `Bs. ${service.basePrice}` : `${service.currency} ${service.basePrice}`;
  const title = fitTitle(`${service.nameEs} en La Paz 2026 | ${isFree ? 'Gratis' : `Desde ${priceLabel}`}`);
  const desc = fitDescription(isFree
    ? `${service.nameEs} en La Paz: gratis con registro. ${service.descriptionEs}`
    : `${service.nameEs} en La Paz desde ${priceLabel}. ${service.descriptionEs} Cotiza por WhatsApp.`);
  html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeAttr(title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${url}"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeAttr(title)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${url}"`);

  const serviceSchema = {
    '@type': 'Service', '@id': `${url}#service`,
    name: service.nameEs, description: service.descriptionEs,
    serviceType: service.id, provider: { '@id': `${SITE}/#business` },
    areaServed: [
      { '@type': 'City', name: 'La Paz' },
      { '@type': 'City', name: 'El Alto' },
      { '@type': 'Country', name: 'Bolivia' },
    ],
    url,
    offers: { '@type': 'Offer', price: String(service.basePrice), priceCurrency: service.currency, availability: 'https://schema.org/InStock', url },
  };
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Servicios', item: `${SITE}/servicios` },
      { '@type': 'ListItem', position: 3, name: service.nameEs, item: url },
    ],
  };
  const faq = {
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: `¿Cuánto cuesta ${service.nameEs}?`, acceptedAnswer: { '@type': 'Answer', text: isFree ? 'No cuesta nada. Solo deja tu correo para avisarte de nuevas publicaciones; con eso se habilita la herramienta.' : `El precio base es ${priceLabel} (${service.duration}). El costo final se confirma según el alcance del proyecto.` } },
      { '@type': 'Question', name: `¿Qué incluye ${service.nameEs}?`, acceptedAnswer: { '@type': 'Answer', text: service.featuresEs.join('. ') + '.' } },
      { '@type': 'Question', name: '¿En qué ciudades ofreces este servicio?', acceptedAnswer: { '@type': 'Answer', text: 'Trabajo en La Paz y El Alto, y viajo a cualquier departamento de Bolivia para proyectos especiales con viáticos aparte.' } },
    ],
  };
  const professionalService = {
    '@type': 'ProfessionalService', '@id': `${SITE}/#professional-service`,
    name: 'Freddy Ticona - Servicios Audiovisuales Profesionales',
    description: 'Filmación, edición y producción audiovisual profesional en La Paz, Bolivia.',
    url: `${SITE}/servicios`, provider: { '@id': `${SITE}/#business` },
    areaServed: [
      { '@type': 'City', name: 'La Paz' },
      { '@type': 'City', name: 'El Alto' },
      { '@type': 'Country', name: 'Bolivia' }
    ]
  };
   html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${SITE}/images/OG/OG_SERVICIOS.webp"`);
   html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${SITE}/images/OG/OG_SERVICIOS.webp"`);
  html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [serviceSchema, professionalService, breadcrumb, faq] })}</script>\n  </head>`);
  // hreflang en la ficha (la SPA también lo emite; aquí lo ve Googlebot sin JS)
  html = html.replace('</head>',
    `    <link rel="alternate" hreflang="es" href="${url}" />\n` +
    `    <link rel="alternate" hreflang="en" href="${url}" />\n` +
    `    <link rel="alternate" hreflang="x-default" href="${url}" />\n  </head>`);

  const bodyContent = `<div class="max-w-4xl mx-auto px-4 py-16 space-y-6">
    <h1>${escapeXml(service.nameEs)} en La Paz, Bolivia</h1>
    <p>${escapeXml(service.descriptionEs)}</p>
    <p>${isFree ? 'Costo' : 'Precio base'}: <strong>${priceLabel}</strong>${isFree ? '' : ` · ${escapeXml(service.duration)}`}</p>
    <h2>¿Qué incluye?</h2>
    <ul>${service.featuresEs.map(f => `<li>${escapeXml(f)}</li>`).join('')}</ul>
    <h2>Preguntas frecuentes</h2>
    ${faq.mainEntity.map(q => `<h3>${escapeXml(q.name)}</h3><p>${escapeXml(q.acceptedAnswer.text)}</p>`).join('')}
    ${isFree ? `<section class="cotizacion-rapida">
      <h2>Acceso gratuito</h2>
      <p>Deja tu correo para recibir nuevas publicaciones; con el registro se habilita la herramienta de lectura local.</p>
      <p><a href="https://wa.me/59162408420">Solicitar acceso gratis</a></p>
    </section>` : `<section class="cotizacion-rapida">
      <h2>Solicita una cotización rápida</h2>
      <p>Cuéntame brevemente tu proyecto y te respondo por email o WhatsApp en menos de 24 horas hábiles.</p>
      <p><a href="https://wa.me/59162408420">Cotizar por WhatsApp</a> · <a href="/contacto">Formulario completo</a></p>
    </section>`}
    <p><a href="/servicios">Ver todos los servicios</a></p>
  </div>`.trim();
  html = injectStatic(html, bodyContent);
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  console.log(`✅ /servicios/${service.id}`);
}

// Tienda digital: portada y fichas de producto con schema Product + Offer.
{
  const dir = path.join(distDir, 'tienda');
  fs.mkdirSync(dir, { recursive: true });
  let html = cleanIndexHtml;
  const title = fitTitle(pages.tienda.title);
  const desc = fitDescription(pages.tienda.desc);
  html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${title}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${OG_BY_ROUTE.tienda}"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${title}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${OG_BY_ROUTE.tienda}"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${SITE}/tienda"`);
  html = html.replace('</head>',
    `    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Tienda Digital', url: `${SITE}/tienda`, description: desc })}</script>\n  </head>`);
  const cards = STORE_PRODUCTS.map(p => `<article><h2><a href="/tienda/${p.slug}">${escapeXml(p.nameEs)}</a></h2><p>${escapeXml(p.descriptionEs)}</p><p>Bs. ${p.priceBob} / USD ${p.priceUsd}</p></article>`).join('');
  html = injectStatic(html, `<h1>Tienda Digital</h1><p>${escapeXml(desc)}</p>${cards}`);
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  console.log('✅ /tienda');
}

for (const product of STORE_PRODUCTS) {
  const dir = path.join(distDir, 'tienda', product.slug);
  fs.mkdirSync(dir, { recursive: true });
  let html = cleanIndexHtml;
  const url = `${SITE}/tienda/${product.slug}`;
  const title = fitTitle(`${product.nameEs} | Tienda Digital`);
  const desc = fitDescription(`${product.nameEs} por Bs. ${product.priceBob}. ${product.descriptionEs} Descarga inmediata.`);
  html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${title}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${SITE}${product.ogImage}"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${title}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeAttr(desc)}"`);
  html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${SITE}${product.ogImage}"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${url}"`);
  html = html.replace('</head>',
    `    <link rel="alternate" hreflang="es" href="${url}" />\n` +
    `    <link rel="alternate" hreflang="en" href="${url}" />\n` +
    `    <link rel="alternate" hreflang="x-default" href="${url}" />\n  </head>`);
  const productSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product', '@id': `${url}#product`, name: product.nameEs,
        description: product.descriptionEs, image: `${SITE}${product.preview}`,
        sku: product.id, brand: { '@type': 'Brand', name: 'Freddy Ticona' },
        offers: { '@type': 'Offer', price: String(product.priceUsd), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'Tienda', item: `${SITE}/tienda` },
          { '@type': 'ListItem', position: 3, name: product.nameEs, item: url },
        ],
      },
    ],
  };
  html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(productSchema)}</script>\n  </head>`);
  const body = `<div class="max-w-4xl mx-auto px-4 py-16 space-y-6">
    <h1>${escapeXml(product.nameEs)}</h1>
    <p>${escapeXml(product.descriptionEs)}</p>
    <p>Precio: Bs. ${product.priceBob} / USD ${product.priceUsd}</p>
    <h2>Qué incluye</h2>
    <ul>${product.deliverablesEs.map(f => `<li>${escapeXml(f)}</li>`).join('')}</ul>
    <p><a href="https://wa.me/59162408420">Comprar por WhatsApp / QR (Bolivia)</a></p>
    <p>Pago con tarjeta próximamente.</p>
  </div>`.trim();
  html = injectStatic(html, body);
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  console.log(`✅ /tienda/${product.slug}`);
}

// Rutas sin ficha en `pages`: /showreel (enlazada en la navegación) y /admin
// (privada, noindex). Sin Puppeteer en CI, generate-pages debe emitirlas para
// que la eliminación del rewrite catch-all no las convierta en 404.
{
  const showreelDir = path.join(distDir, 'showreel');
  fs.mkdirSync(showreelDir, { recursive: true });
  let html = cleanIndexHtml;
  html = html.replace(/<title>.*?<\/title>/, `<title>Showreel | Freddy Ticona, Camarógrafo en Bolivia</title>`);
  const showreelInner = `<h1>Showreel — Freddy Ticona</h1>` +
    `<p>Reel profesional de filmación y documental: coberturas para Abya Yala TV, RTP, Bolivia TV y proyectos internacionales. Más de 15 años de experiencia audiovisual en La Paz, Bolivia.</p>` +
    `<p>El reproductor del video se carga con JavaScript; también puedes verlo en <a href="https://www.youtube.com/watch?v=MK4au-qQcsw" target="_blank" rel="noopener noreferrer">YouTube</a>.</p>` +
    `<p><a href="/portafolio">Ver el portafolio completo</a></p>`;
  html = injectStatic(html, showreelInner);
  fs.writeFileSync(path.join(showreelDir, 'index.html'), html, 'utf-8');
  console.log('✅ /showreel');
}
{
  const adminDir = path.join(distDir, 'admin');
  fs.mkdirSync(adminDir, { recursive: true });
  let html = cleanIndexHtml;
  html = html.replace(/<title>.*?<\/title>/, `<title>Administración | FreddyDev.net</title>`);
  html = html.replace(/<meta name="robots" content=".*?"/, `<meta name="robots" content="noindex, nofollow"`);
  const adminInner = `<h1>Administración</h1>` + `<p>Panel privado de gestión de contenidos. Esta página no está indexada.</p>`;
  html = injectStatic(html, adminInner);
  fs.writeFileSync(path.join(adminDir, 'index.html'), html, 'utf-8');
  console.log('✅ /admin');
}

const total = Object.keys(pages).length + articles.length + servicesCatalog.length + STORE_PRODUCTS.length + 3;
console.log(`\n🎉 ${total} páginas pre-renderizadas en dist/`);
console.log(`📄 ${articles.length} artículos extraídos dinámicamente de blogPosts.ts`);
console.log(`💼 ${servicesCatalog.length} fichas de servicio con schema Service + FAQ`);
