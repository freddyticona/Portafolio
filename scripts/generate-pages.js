import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractArticles, escapeXml } from './extract-articles.js';
import { marked } from 'marked';
import { build as esbuildBuild } from 'esbuild';
import { pathToFileURL } from 'url';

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
  const colonIdx = src.indexOf(':', esIdx);
  if (colonIdx === -1) return null;
  let i = colonIdx + 1;
  while (i < src.length && (src[i] === ' ' || src[i] === '\t' || src[i] === '\n' || src[i] === '\r')) i++;
  if (src[i] !== '"') return null;
  i++;
  let result = '';
  while (i < src.length) {
    const c = src[i];
    if (c === '"') break;
    if (c === '\\') {
      const next = src[i + 1];
      if (next === 'n') { result += '\n'; i += 2; continue; }
      if (next === 't') { result += '\t'; i += 2; continue; }
      if (next === 'r') { result += '\r'; i += 2; continue; }
      if (next === '"') { result += '"'; i += 2; continue; }
      if (next === '\\') { result += '\\'; i += 2; continue; }
      if (next === 'u') {
        const hex = src.slice(i + 2, i + 6);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) { result += String.fromCharCode(parseInt(hex, 16)); i += 6; continue; }
      }
      result += c; i++; continue;
    }
    result += c; i++;
  }
  return result;
}
function loadArticleBodyEn(id) {
  const num = parseInt(id, 10);
  if (!Number.isFinite(num)) return null;
  const group = num % 39;
  const groupFile = path.join(__dirname, '..', 'src', 'data', 'blogContent', 'group-' + String(group).padStart(2, '0') + '.ts');
  if (!fs.existsSync(groupFile)) return null;
  const src = fs.readFileSync(groupFile, 'utf-8');
  const keyIdx = src.indexOf('"' + id + '"');
  if (keyIdx === -1) return null;
  const enIdx = src.indexOf('"en"', keyIdx);
  if (enIdx === -1) return null;
  const colonIdx = src.indexOf(':', enIdx);
  if (colonIdx === -1) return null;
  let i = colonIdx + 1;
  while (i < src.length && (src[i] === ' ' || src[i] === '\t' || src[i] === '\n' || src[i] === '\r')) i++;
  if (src[i] !== '"') return null;
  i++;
  let result = '';
  while (i < src.length) {
    const c = src[i];
    if (c === '"') break;
    if (c === '\\') {
      const next = src[i + 1];
      if (next === 'n') { result += '\n'; i += 2; continue; }
      if (next === 't') { result += '\t'; i += 2; continue; }
      if (next === 'r') { result += '\r'; i += 2; continue; }
      if (next === '"') { result += '"'; i += 2; continue; }
      if (next === '\\') { result += '\\'; i += 2; continue; }
      if (next === 'u') {
        const hex = src.slice(i + 2, i + 6);
        if (/^[0-9a-fA-F]{4}$/.test(hex)) { result += String.fromCharCode(parseInt(hex, 16)); i += 6; continue; }
      }
      result += c; i++; continue;
    }
    result += c; i++;
  }
  return result;
}

// ─── Contenido estático visible sin JS ────────────────────────────────
// Estilos inline (el CSS de Tailwind se aplica vía onload; sin JS no carga).
// Texto claro sobre el fondo #050505, enlaces en dorado institucional.
const STATIC_CSS = `<style>
/* El bloque SEO solo debe verse cuando NO hay JS. En navegadores con JS se
   oculta antes del primer paint para evitar el flash de precios/servicios
   mientras React monta y reemplaza #root. */
html.js #static-article{display:none!important}
#static-article{max-width:760px;margin:0 auto;padding:24px 20px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#e5e5e5;overflow-wrap:anywhere}
#static-article .table-wrap{overflow-x:auto;width:100%}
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
    `<script>document.documentElement.classList.add('js')</script>
<div id="root">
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
  // Pasada defensiva: **negrita** que marked no procesa dentro de bloques HTML.
  html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  // Tablas envueltas para que no generen scroll horizontal en móvil.
  html = html.replace(/<table(\s[^>]*)?>/gi, (m) => `<div class="table-wrap">${m}`);
  html = html.replace(/<\/table>/gi, '</table></div>');
  return html;
}

// Renderiza páginas React (.tsx) a HTML estático con react-dom/server vía
// esbuild. Los módulos que tocan document/window (seo, structuredData,
// analytics) se sustituyen por stubs: sus efectos corren solo en el cliente,
// así que el HTML servidor no los necesita.
const TSX_TMP_DIR = path.join(__dirname, '..', '.tmp-static');

async function renderTsxPage(relPath) {
  const outfile = path.join(TSX_TMP_DIR, relPath.replace(/[^\w.-]/g, '_') + '.mjs');
  const stubBrowserLibs = {
    name: 'stub-browser-libs',
    setup(build) {
      build.onResolve({ filter: /lib\/(seo|structuredData|analytics)$/ }, args => ({ path: args.path, namespace: 'stub' }));
      build.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
        contents: 'export const updateMetaTags=()=>{};export const injectStructuredData=()=>{};' +
          'export const generateContactStructuredData=()=>{};export const trackPageView=()=>{};' +
          'export const updatePageStructuredData=()=>{};',
        loader: 'js',
      }));
    },
  };
  await esbuildBuild({
    entryPoints: [path.join(__dirname, '..', 'src', 'pages', relPath)],
    outfile,
    bundle: true,
    format: 'esm',
    platform: 'node',
    jsx: 'automatic',
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    banner: { js: 'import { createRequire } from "module"; const require = createRequire(import.meta.url);' },
    logLevel: 'silent',
    loader: { '.css': 'empty' },
    plugins: [stubBrowserLibs],
  });
  const { default: Page } = await import(pathToFileURL(outfile).href);
  const React = (await import('react')).default;
  const { renderToStaticMarkup } = await import('react-dom/server');
  return renderToStaticMarkup(React.createElement(Page));
}


const escapeAttr = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

/** Quita separadores, conectores y artículos+numeral colgando al final. */
function tidyTitleEnd(s) {
  const stop = /^(de|del|la|el|los|las|un|una|unos|unas|y|e|o|u|en|con|para|por|a|al|que|se|si|su|sus|más|sin|sobre|no|ni|lo|le|les|te|tu|tus|mi|mis|este|esta|estos|estas|ese|esa|vs|aquí|así)$/i;
  const unit = /^(bs\.?|usd|bob|\$|€)$/i;
  let out = s.replace(/[\s,;:.–—-]+$/, '').replace(/\s+(el|la|los|las|un|una|de|del|en)\s+\d{1,2}$/i, '');
  // Quita palabras funcionales que quedaron colgando ("… y no te").
  let prev;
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
 * Título <= 60 caracteres. Corta en límite de palabra (nunca a media palabra ni
 * con puntos suspensivos) y, si hay un separador editorial cerca del límite
 * ("—", "·", ":" o ";"), cierra ahí para que el título se lea completo.
 */
function fitTitle(value, max = 60) {
  const clean = String(value || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  // 1) Si el exceso es solo la marca final ("… | Freddy Ticona"), se quita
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
  return tidyTitleEnd(space > 25 ? cut.slice(0, space) : cut);
}

/** Quita conectores colgando al final de una descripción recortada. */
function tidyDescEnd(s) {
  return s
    .replace(/[\s,;:.–—-]+$/, '')
    .replace(/\s+(y|e|o|u|de|del|la|el|los|las|un|una|que|con|para|por|en|a|al|se|su|sus|más|sin|ni|no|lo|le|les|como)$/i, '')
    .replace(/[\s,;:.–—-]+$/, '');
}

/**
 * Recorta una descripción larga cerrando en final de frase, punto y coma,
 * dos puntos o coma antes de partir una palabra, y sin puntos suspensivos.
 */
function shortenDescription(s, min, max) {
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

/** Descripción 140-155 caracteres con gancho comercial. */
function fitDescription(value, hook = ' Cotiza tus servicios audiovisuales en La Paz por WhatsApp.') {
  const min = 140;
  const max = 155;
  let s = String(value || '').replace(/\s+/g, ' ').trim();
  if (s.length >= min && s.length <= max) return s;
  if (s.length > max) return shortenDescription(s, min, max);
  for (const extra of [hook, ' Precios claros y entrega rápida.', ' Atención personalizada en Bolivia.']) {
    if (s.length >= min) break;
    s = (s + extra).replace(/\s+/g, ' ').trim();
  }
  if (s.length > max) return shortenDescription(s, min, max);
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
  if (article.categoryEs === 'Turismo en Bolivia') return 'turismo-bolivia';
  return 'blog';
}

// Conteo real de guías — se deriva de la misma fuente que los artículos.
const GUIDE_COUNT = extractArticles().filter(a => (a.categoryEs || '') === 'Guías y Trámites').length;

const pages = {
  '': {
    title: 'Freddy Ticona | Realizador Audiovisual y Fixer en Bolivia',
    desc: 'Periodista audiovisual, realizador documental y fixer en La Paz, Bolivia (+15 años). Cobertura 4K/Full HD, edición remota e IA local. Cotiza tu proyecto.',
    ogTitle: 'Freddy Ticona | Realizador Audiovisual y Fixer en Bolivia',
    path: '/'
  },
  'inicio': {
    title: 'Freddy Ticona | Realizador Audiovisual y Fixer en Bolivia',
    desc: 'Periodista audiovisual, realizador documental y fixer en La Paz, Bolivia (+15 años). Cobertura 4K/Full HD, edición remota e IA local. Cotiza tu proyecto.',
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
    desc: 'Especial del eclipse solar total del 12 de agosto de 2026: crónicas por país, fotos, trayectoria y horarios. Sigue la cobertura completa ahora.',
    ogTitle: 'Especial Eclipse Solar Total 2026 | 10 Crónicas y Galería',
    path: '/eclipse-2026'
  },




  'servicios': {
    title: 'Servicios Audiovisuales en La Paz | Freddy Ticona',
    desc: 'Filmación Full HD, edición, documentales y reels en La Paz desde Bs. 400. Precios reales, entregas en 3 a 5 días y cotización directa por WhatsApp.',
    path: '/servicios'
  },
  'servicios/turismo': {
    title: 'Turistas y creadores de contenido en Bolivia | Freddy Ticona',
    desc: 'Sesiones de foto y video para turistas y creadores en La Paz: photo walks, reels y contenido con o sin dron. Escríbeme con tu fecha.',
    path: '/servicios/turismo'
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

// Artículos del blog y guías — extraídos dinámicamente de src/data/blogPosts.ts
const _rawArticles = extractArticles().filter(a => !a.draft);
const articles = _rawArticles.map(a => ({
  id: a.id || '',
  slug: a.slug,
  slugEn: a.slugEn || '',
  title: a.titleEs,
  titleEn: a.titleEn || '',
  desc: a.excerpt,
  excerptEn: a.excerptEn || '',
  date: a.date || '',
  publishedAt: a.publishedAt || '',
  dateModified: a.dateModified || '',
  imageUrl: a.imageUrl || '',
  imageCaption: a.imageCaption || '',
  categoryEs: a.categoryEs || '',
  categoryEn: a.categoryEn || '',
  seoTitle: a.seoTitle || '',
  seoTitleEn: a.seoTitleEn || '',
  noindex: a.noindex || false,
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

// Render estático de las páginas legales (una sola vez, antes del bucle).
const TSX_STATIC = {};
try {
  TSX_STATIC['privacidad'] = await renderTsxPage('PrivacyPage.tsx');
  TSX_STATIC['terminos'] = await renderTsxPage('TermsPage.tsx');
  console.log('✅ privacidad y términos renderizados con react-dom/server');
} catch (e) {
  console.warn('⚠️ No se pudo renderizar privacidad/términos:', e.message);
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
  // Quita el guard de corridas anteriores para no acumular <script> duplicados.
  .replace(/<script>document\.documentElement\.classList\.add\('js'\)<\/script>\s*/g, '')
  .replace(/<div id="root"><\/div>/, '<div id="root"></div>')
  .replace(/<div id="root">[\s\S]*?<\/div>(\s*)(?=<script|<\/body>)/, '<div id="root"></div>$1');

// Identidad del publisher del sitio para el JSON-LD de los artículos.
const PUBLISHER_NAME = 'Freddy Ticona - Servicios Audiovisuales';
const PUBLISHER_LOGO = `${SITE}/icon-512.png`;
const PUBLISHER_LOGO_WIDTH = 512;
const PUBLISHER_LOGO_HEIGHT = 512;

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

  // Add hreflang
  if (key === 'turismo-bolivia') {
    html = html.replace(
      '</head>',
      `    <link rel="alternate" hreflang="es" href="${SITE}/turismo-bolivia" />
    <link rel="alternate" hreflang="en" href="${SITE}/en/bolivia-travel" />
    <link rel="alternate" hreflang="x-default" href="${SITE}/turismo-bolivia" />
  </head>`
    );
  } else if (key === 'en/bolivia-travel') {
    html = html.replace(
      '</head>',
      `    <link rel="alternate" hreflang="es" href="${SITE}/turismo-bolivia" />
    <link rel="alternate" hreflang="en" href="${SITE}/en/bolivia-travel" />
    <link rel="alternate" hreflang="x-default" href="${SITE}/turismo-bolivia" />
  </head>`
    );
  } else {
    const esUrl = canonicalUrl;
    html = html.replace(
      '</head>',
      `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`
    );
  }

  // Home: contenido real visible sin JS (hero textual + servicios + artículos).
    if (key === '') {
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
    if (key === 'blog') {
    const blogInner =
      `<h1>${escapeXml(pages['blog'].title)}</h1>` +
      `<p>${escapeXml(pages['blog'].desc)}</p>` +
      `<h2>Artículos (${articles.length})</h2>` +
      `<ul>${articles.map(a =>
        `<li><a href="/${primaryPage(a)}/${a.slug}">${escapeXml(a.title)}</a> — ${escapeXml(a.date)}</li>`).join('')}</ul>`;
    html = injectStatic(html, blogInner);
  }

  // Turismo listados
  if (key === 'turismo-bolivia') {
    const turismoArticles = articles.filter(a => a.categoryEs === 'Turismo en Bolivia');
    const inner = `<h1>Turismo en Bolivia</h1><p>Guías y consejos para viajar y tomar fotos en La Paz y Bolivia.</p>` +
      (turismoArticles.length
        ? `<ul>${turismoArticles.map(a => `<li><a href="/turismo-bolivia/${a.slug}">${escapeXml(a.title)}</a></li>`).join('')}</ul>`
        : `<p>Próximamente: guías de foto y viaje en Bolivia.</p>`);
    html = injectStatic(html, inner);
  }
  if (key === 'en/bolivia-travel') {
    const turismoArticles = articles.filter(a => a.categoryEs === 'Turismo en Bolivia');
    const inner = `<h1>Bolivia travel</h1><p>Travel and photo guides for La Paz and Bolivia.</p>` +
      (turismoArticles.length
        ? `<ul>${turismoArticles.map(a => `<li><a href="/en/bolivia-travel/${a.slugEn || a.slug}">${escapeXml(a.titleEn || a.title)}</a></li>`).join('')}</ul>`
        : `<p>Coming soon: photo and travel guides in Bolivia.</p>`);
    html = injectStatic(html, inner);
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
      if (key === 'servicios/turismo') {
        genericInner += `
          <p><strong>Disponible para sesiones en todo Bolivia. Escríbeme con tu fecha.</strong></p>
          <h2>Paquetes (desde)</h2>
          <ul>
            <li><strong>Foto Paseo La Paz</strong> (principal): Desde Bs 450 / US$ 38 (referencial). Precio en dólares referencial; se confirma al reservar. 3 horas, 40 fotos editadas, teleférico y centro.</li>
            <li><strong>Reel de Viajero</strong>: Desde Bs 750 / US$ 62 (referencial). Precio en dólares referencial; se confirma al reservar. Medio día, 1 reel vertical y 20 fotos.</li>
            <li><strong>Influencer sin dron</strong>: Desde Bs 1500 / US$ 125 (referencial). Precio en dólares referencial; se confirma al reservar. 1 día, 3 reels, 50 fotos y material en bruto.</li>
            <li><strong>Influencer con dron</strong>: Desde Bs 2100 / US$ 175 (referencial). Precio en dólares referencial; se confirma al reservar. 1 día, 3 reels, 50 fotos y material en bruto. Tomas aéreas sujetas a autorización DGAC.</li>
            <li><strong>Expedición Titicaca o Uyuni</strong>: a cotizar.</li>
          </ul>
          <h2>Lugares</h2>
          <p>Sesiones y fotografía en todo Bolivia; coordinamos destinos y cotización según tu viaje.</p>
          <h2>Notas</h2>
          <ul>
            <li>Transporte, entradas y alimentación no están incluidos.</li>
            <li>Las tomas con dron están sujetas a autorización de la DGAC, ubicación y clima.</li>
          </ul>
          <p><a href="https://wa.me/59162408420?text=Hola%20Freddy%2C%20visito%20Bolivia%20el%20___%20y%20me%20interesa%20el%20paquete%20___.">Contactar por WhatsApp</a></p>`;
      }
      if (key === 'contacto') {
        genericInner += `
          <h2>Contacto directo</h2>
          <ul>
            <li>WhatsApp: <a href="https://wa.me/59162408420">+591 62408420</a></li>
            <li>Email: <a href="mailto:contacto@freddydev.net">contacto@freddydev.net</a></li>
            <li>Horario: lunes a viernes 09:00-19:00, sábados 09:00-14:00 (hora Bolivia)</li>
            <li>Ubicación: La Paz, Bolivia - coberturas en todo el país</li>
          </ul>`;
      }
      if (key === 'galeria') {
        genericInner += `
          <h2>Coberturas y documentales</h2>
          <p>Fotografías reales de coberturas periodísticas, documentales y televisivas: TIPNIS, Gran Poder, Moscú, Potosí, Trinidad y más.</p>
          <p><a href="/portafolio">Ver el portafolio completo con fichas por proyecto</a></p>`;
      }
      if (TSX_STATIC[key]) {
        // El componente real ya incluye su H1 y toda la estructura: se inyecta
        // tal cual dentro del contenedor estático.
        genericInner = TSX_STATIC[key];
      }
      html = injectStatic(html, genericInner);
    }

  // Canonical + hreflang for tourism pages (robust, single block)
  if (key === 'servicios/turismo') {
    html = html.replace(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
    html = html.replace(/<link[^>]+hreflang=["'][^"']+["'][^>]*rel=["']alternate["'][^>]*>\s*/gi, '');
    html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, '');
    const alternatesBlock = [
      `<link rel="canonical" href="${SITE}/servicios/turismo" />`,
      `<link rel="alternate" hreflang="es" href="${SITE}/servicios/turismo" />`,
      `<link rel="alternate" hreflang="en" href="${SITE}/en/tourism" />`,
      `<link rel="alternate" hreflang="x-default" href="${SITE}/servicios/turismo" />`,
    ].join('\n    ');
    if (html.includes('</head>')) {
      html = html.replace('</head>', `    ${alternatesBlock}\n  </head>`);
    } else {
      html = html.replace(/<head([^>]*)>/i, (m) => `${m}\n    ${alternatesBlock}`);
    }
  }

  // Write the file
  if (key === '') {
    // Root page - overwrite index.html
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf-8');
    console.log(`✅ / → ${meta.title}`);
  } else {
    const dir = path.join(distDir, key);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
    console.log(`✅ /${key} → ${meta.title}`);
  }
}

// Generar listados de turismo solo si hay artículos publicados de turismo
{
  const turismoArticles = articles.filter(a => a.categoryEs === 'Turismo en Bolivia');
  if (turismoArticles.length > 0) {
    {
      const meta = {
        title: 'Turismo en Bolivia | Guías y fotos en La Paz | Freddy Ticona',
        desc: 'Guías prácticas para viajar y tomar fotos en La Paz y Bolivia: lugares, consejos y rutas. Artículos de turismo con fotos reales.',
        path: '/turismo-bolivia'
      };
      let html = cleanIndexHtml;
      html = html.replace(/<title>.*?<\/title>/, `<title>${fitTitle(meta.title)}</title>`);
      html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${fitDescription(meta.desc)}"`);
      html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${fitTitle(meta.title)}"`);
      html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${fitDescription(meta.desc)}"`);
      html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}${meta.path}"`);
      const ogPage = `${SITE}/images/OG/OG_HOME.webp`;
      html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${ogPage}"`);
      html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${ogPage}"`);
      html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${SITE}${meta.path}"`);
      html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${SITE}/turismo-bolivia" />
    <link rel="alternate" hreflang="en" href="${SITE}/en/bolivia-travel" />
    <link rel="alternate" hreflang="x-default" href="${SITE}/turismo-bolivia" />
  </head>`);
      const inner = `<h1>Turismo en Bolivia</h1><p>Guías y consejos para viajar y tomar fotos en La Paz y Bolivia.</p>` +
        `<ul>${turismoArticles.map(a => `<li><a href="/turismo-bolivia/${a.slug}">${escapeXml(a.title)}</a></li>`).join('')}</ul>`;
      html = injectStatic(html, inner);
      const dir = path.join(distDir, 'turismo-bolivia');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
      console.log(`✅ /turismo-bolivia → ${meta.title}`);
    }
    {
      const meta = {
        title: 'Bolivia Travel Guides | Photo spots in La Paz | Freddy Ticona',
        desc: 'Practical travel guides for La Paz and Bolivia: photo spots, tips and routes. Travel articles with real photos.',
        path: '/en/bolivia-travel'
      };
      let html = cleanIndexHtml;
      html = html.replace(/<title>.*?<\/title>/, `<title>${fitTitle(meta.title)}</title>`);
      html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${fitDescription(meta.desc)}"`);
      html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${fitTitle(meta.title)}"`);
      html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${fitDescription(meta.desc)}"`);
      html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}${meta.path}"`);
      const ogPage = `${SITE}/images/OG/OG_HOME.webp`;
      html = html.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${ogPage}"`);
      html = html.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${ogPage}"`);
      html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${SITE}${meta.path}"`);
      html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${SITE}/turismo-bolivia" />
    <link rel="alternate" hreflang="en" href="${SITE}/en/bolivia-travel" />
    <link rel="alternate" hreflang="x-default" href="${SITE}/turismo-bolivia" />
  </head>`);
      const inner = `<h1>Bolivia travel</h1><p>Travel and photo guides for La Paz and Bolivia.</p>` +
        `<ul>${turismoArticles.filter(a=>a.slugEn).map(a => `<li><a href="/en/bolivia-travel/${a.slugEn}">${escapeXml(a.titleEn || a.title)}</a></li>`).join('')}</ul>`;
      html = injectStatic(html, inner);
      const dir = path.join(distDir, 'en', 'bolivia-travel');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
      console.log(`✅ /en/bolivia-travel → ${meta.title}`);
    }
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
  const articleType = route === 'guias' ? 'TechArticle' : 'BlogPosting';
  // Si existe seoTitle manual, úsalo tal cual (sin pasar por fitTitle)
  const articleTitle = article.seoTitle ? article.seoTitle.trim() : fitTitle(`${article.title} | Freddy Ticona`);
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
  // Identidad: todas las páginas de artículo conservan la marca del sitio.
  const siteName = 'Freddy Ticona Guzmán';
  html = html.replace(/<meta property="og:site_name" content=".*?"/, `<meta property="og:site_name" content="${siteName}"`);
  // og:image:alt descriptivo del artículo (evita heredar "Camarógrafo Profesional")
  const imgAlt = escapeAttr(article.imageCaption || article.title);
  html = html.replace(/<meta property="og:image:alt" content=".*?"/, `<meta property="og:image:alt" content="${imgAlt}"`);
  // meta keywords derivados del artículo (evita heredar las del portafolio)
  const keywords = [article.categoryEs, article.title.split(/\s+/).slice(0, 6).join(' ')].filter(Boolean).join(', ');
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
    publisher: {
      '@type': 'Organization',
      name: PUBLISHER_NAME,
      logo: { '@type': 'ImageObject', url: PUBLISHER_LOGO, width: PUBLISHER_LOGO_WIDTH, height: PUBLISHER_LOGO_HEIGHT },
    },
    ...(article.categoryEs ? { articleSection: article.categoryEs } : {}),
  };

  // Un único bloque JSON-LD por página: las guías añaden el FAQPage como segundo script.
  // Schema.org permite múltiples scripts cuando son tipos diferentes (TechArticle + FAQPage).
  const schemas = [schemaObj];
  if (route === 'guias') {
    const body = loadArticleBody(article.id);
    if (body) schemas.push(buildGuideFaq(article.title, body));
  }
  const articleSchema = schemas.map(s => JSON.stringify(s)).join('</script>\n    <script type="application/ld+json">');
  html = html.replace('</head>', `    <script type="application/ld+json">${articleSchema}</script>\n  </head>`);
  // Meta tags de artículo (Google News, Facebook, X leen HTML estático)
  const articleMeta = `
    <meta property="article:published_time" content="${published}" />
    <meta property="article:modified_time" content="${modified}" />
    ${article.categoryEs ? `<meta property="article:section" content="${article.categoryEs.replace(/"/g, '&quot;')}" />` : ''}
  `;
  html = html.replace('</head>', `${articleMeta}\n  </head>`);
  // hreflang
  if (route === 'turismo-bolivia') {
    const esUrl = `${SITE}/turismo-bolivia/${article.slug}`;
    if (article.slugEn) {
      const enUrl = `${SITE}/en/bolivia-travel/${article.slugEn}`;
      html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="en" href="${enUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`);
    } else {
      html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`);
    }
  } else {
    const esUrl = articleUrl;
    html = html.replace('</head>', `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`);
  }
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
    ${coverSrc ? `<figure style="margin:0 0 16px"><img src="${escapeAttr(coverSrc)}" alt="${escapeAttr(article.imageCaption || article.title)}" style="width:100%;height:auto;border-radius:8px" />${article.imageCaption ? `<figcaption style="font-size:13px;color:#9ca3af;margin-top:6px">${escapeXml(article.imageCaption)}</figcaption>` : ''}</figure>` : ''}
    <h1 style="font-size:1.9em;line-height:1.25;margin:0 0 8px">${escapeXml(article.title)}</h1>
    <p style="font-size:0.95em;color:#9ca3af;margin:0 0 12px">${byline}</p>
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
    })() : ''}`.trim();
  // injectStatic ya envuelve el contenido en <div id="static-article">: aquí no
  // se repite el id para no duplicarlo en el DOM.
  // Añadir noindex,nofollow para posts en borrador (draft: true)
  // noindex=true: página se genera con noindex,follow (no en sitemap/RSS, pero SÍ se genera)
  // draft=true: página NO se genera en listados/sitemap/RSS, pero SÍ se genera su HTML con noindex,nofollow
  const robotsMetaRegex = /<meta name="robots" content="[^"]*"/;
  if (article.draft) {
    html = html.replace(robotsMetaRegex, `<meta name="robots" content="noindex, nofollow"`);
    if (!/<meta name="robots"/.test(html)) {
      html = html.replace('</head>', `    <meta name="robots" content="noindex, nofollow"\n  </head>`);
    }
  } else if (article.noindex) {
    html = html.replace(robotsMetaRegex, `<meta name="robots" content="noindex, follow"`);
    if (!/<meta name="robots"/.test(html)) {
      html = html.replace('</head>', `    <meta name="robots" content="noindex, follow"\n  </head>`);
    }
  }
  html = injectStatic(html, staticArticle);
  fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  console.log(`✅ /${route}/${article.slug}`);

  // Generar también versión EN para artículos de turismo
  if (route === 'turismo-bolivia' && article.slugEn) {
    const dirEn = path.join(distDir, 'en', 'bolivia-travel', article.slugEn);
    fs.mkdirSync(dirEn, { recursive: true });
    let htmlEn = cleanIndexHtml;
    const articleUrlEn = `${SITE}/en/bolivia-travel/${article.slugEn}`;
    const imgUrlEn = article.imageUrl ? (article.imageUrl.startsWith('http') ? article.imageUrl : `${SITE}${article.imageUrl}`) : 'https://freddydev.net/og-image.jpg';
    // Si existe seoTitleEn manual, úsalo tal cual
    const enTitle = article.seoTitleEn ? article.seoTitleEn.trim() : fitTitle(`${article.titleEn || article.title} | Freddy Ticona`);
    const enDesc = fitDescription(article.excerptEn || article.desc || '');
    htmlEn = htmlEn.replace(/<title>.*?<\/title>/, `<title>${enTitle}</title>`);
    htmlEn = htmlEn.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeAttr(enDesc)}"`);
    htmlEn = htmlEn.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeAttr(enTitle)}"`);
    htmlEn = htmlEn.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeAttr(enDesc)}"`);
    htmlEn = htmlEn.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${articleUrlEn}"`);
    htmlEn = htmlEn.replace(/<meta property="og:image" content=".*?"/, `<meta property="og:image" content="${imgUrlEn}"`);
    htmlEn = htmlEn.replace(/<meta property="og:type" content=".*?"/, `<meta property="og:type" content="article"`);
    htmlEn = htmlEn.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeAttr(enTitle)}"`);
    htmlEn = htmlEn.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeAttr(enDesc)}"`);
    htmlEn = htmlEn.replace(/<meta name="twitter:url" content=".*?"/, `<meta name="twitter:url" content="${articleUrlEn}"`);
    htmlEn = htmlEn.replace(/<meta name="twitter:image" content=".*?"/, `<meta name="twitter:image" content="${imgUrlEn}"`);
    htmlEn = htmlEn.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${articleUrlEn}"`);
    htmlEn = htmlEn.replace(/<meta property="og:site_name" content=".*?"/, `<meta property="og:site_name" content="Freddy Ticona Guzmán"`);
    const imgAltEn = escapeAttr(article.imageCaption || article.titleEn || article.title);
    htmlEn = htmlEn.replace(/<meta property="og:image:alt" content=".*?"/, `<meta property="og:image:alt" content="${imgAltEn}"`);
    const keywordsEn = [article.categoryEn || 'Bolivia Travel', (article.titleEn || '').split(/\s+/).slice(0, 6).join(' ')].filter(Boolean).join(', ');
    htmlEn = htmlEn.replace(/<meta name="keywords" content=".*?"/, `<meta name="keywords" content="${escapeAttr(keywordsEn)}"`);
    htmlEn = htmlEn.replace(/<meta name="twitter:image:alt" content=".*?"/, `<meta name="twitter:image:alt" content="${imgAltEn}"`);
    const dims = article.imageUrl ? IMAGE_DIMENSIONS[article.imageUrl] : undefined;
    const published = toFullIsoDateTime(article.publishedAt || article.date, article.slug);
    const modified = toFullIsoDateTime(article.dateModified || article.publishedAt || article.date, article.slug);
    const schemaObjEn = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.titleEn || article.title,
      description: enDesc,
      image: { '@type': 'ImageObject', url: imgUrlEn, ...(article.imageCaption ? { caption: article.imageCaption } : {}), ...(dims?.width ? { width: dims.width } : {}), ...(dims?.height ? { height: dims.height } : {}) },
      url: articleUrlEn,
      datePublished: published,
      dateModified: modified,
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrlEn },
      author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Freddy Ticona Guzmán', jobTitle: 'Cameraman and audiovisual creator', url: SITE },
      publisher: { '@type': 'Organization', name: PUBLISHER_NAME, logo: { '@type': 'ImageObject', url: PUBLISHER_LOGO, width: PUBLISHER_LOGO_WIDTH, height: PUBLISHER_LOGO_HEIGHT } },
      ...(article.categoryEn ? { articleSection: article.categoryEn } : {}),
    };
    htmlEn = htmlEn.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(schemaObjEn)}</script>\n  </head>`);
    htmlEn = htmlEn.replace('</head>', `    <meta property="article:published_time" content="${published}" />
    <meta property="article:modified_time" content="${modified}" />
    ${article.categoryEn ? `<meta property="article:section" content="${article.categoryEn.replace(/"/g, '&quot;')}" />` : ''}
  </head>`);
    const esUrl = `${SITE}/turismo-bolivia/${article.slug}`;
    htmlEn = htmlEn.replace('</head>', `    <link rel="alternate" hreflang="es" href="${esUrl}" />
    <link rel="alternate" hreflang="en" href="${articleUrlEn}" />
    <link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </head>`);
    // Cuerpo estático EN si existe en group files (loadArticleBody carga solo 'es' en generate-pages actual; pero el contenido EN está en los mismos archivos)
    // Para simplificar, reutilizamos el cuerpo ES como fallback visible? No ideal, pero mejor que nada. O intentamos extraer EN.
    const bodyEn = (typeof loadArticleBodyEn === 'function') ? loadArticleBodyEn(article.id) : null; // no existe
    const bodyHtmlEn = bodyEn ? prepareBody(bodyEn) : prepareBody(loadArticleBody(article.id)); // fallback a ES
    const coverSrcEn = article.imageUrl ? (/^https?:\/\//i.test(article.imageUrl) ? article.imageUrl : `${SITE}${article.imageUrl}`) : '';
    const bylineEn = [article.categoryEn || 'Bolivia Travel', article.date].filter(Boolean).map(v => escapeXml(v)).join(' · ');
    const staticArticleEn = `
    ${coverSrcEn ? `<figure style="margin:0 0 16px"><img src="${escapeAttr(coverSrcEn)}" alt="${escapeAttr(article.imageCaption || article.titleEn || article.title)}" style="width:100%;height:auto;border-radius:8px" />${article.imageCaption ? `<figcaption style="font-size:13px;color:#9ca3af;margin-top:6px">${escapeXml(article.imageCaption)}</figcaption>` : ''}</figure>` : ''}
    <h1 style="font-size:1.9em;line-height:1.25;margin:0 0 8px">${escapeXml(article.titleEn || article.title)}</h1>
    <p style="font-size:0.95em;color:#9ca3af;margin:0 0 12px">${bylineEn}</p>
    <p style="margin:0 0 16px"><em>${escapeXml(enDesc)}</em></p>
    ${bodyHtmlEn ? `<article>${bodyHtmlEn}</article>` : ''}`.trim();
    htmlEn = injectStatic(htmlEn, staticArticleEn);
    fs.writeFileSync(path.join(dirEn, 'index.html'), htmlEn, 'utf-8');
    console.log(`✅ /en/bolivia-travel/${article.slugEn || article.slug}`);
  }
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
        '@type': 'CreativeWork', '@id': `${url}#work`, name: product.nameEs,
        description: product.descriptionEs, image: `${SITE}${product.preview}`,
        identifier: product.id, author: { '@type': 'Person', name: 'Freddy Ticona Guzmán', url: SITE },
        offers: {
          '@type': 'Offer',
          price: String(product.priceUsd),
          priceCurrency: 'USD',
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
          url,
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
            shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'BO' },
            deliveryTime: {
              '@type': 'ShippingDeliveryTime',
              handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
              transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
            },
          },
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'BO',
            returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
          },
        },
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
// /en/tourism (página estática en inglés)
{
  const enDir = path.join(distDir, 'en', 'tourism');
  fs.mkdirSync(enDir, { recursive: true });
  let html = cleanIndexHtml;
  const title = fitTitle('Tourists and content creators in Bolivia | Freddy Ticona');
  const desc = fitDescription('Photo and video sessions for tourists and creators in La Paz: photo walks, reels and content with or without drone. Message me with your date.');
  html = html.replace(/<html lang="es"/, '<html lang="en"');
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeXml(title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}/en/tourism"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeXml(desc)}"`);
  // Remove existing hreflang links, then add canonical + hreflang block (single canonical, exactly 3 alternates)
  html = html.replace(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+hreflang=["'][^"']+["'][^>]*rel=["']alternate["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, '');
  const alternatesBlock = [
    `<link rel="canonical" href="${SITE}/en/tourism" />`,
    `<link rel="alternate" hreflang="es" href="${SITE}/servicios/turismo" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/en/tourism" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/servicios/turismo" />`,
  ].join('\n    ');
  if (html.includes('</head>')) {
    html = html.replace('</head>', `    ${alternatesBlock}\n  </head>`);
  } else {
    html = html.replace(/<head([^>]*)>/i, (m) => `${m}\n    ${alternatesBlock}`);
  }
  const inner = `<h1>${escapeXml('Tourists and content creators in Bolivia')}</h1>` +
    `<p><strong>Available for sessions across Bolivia. Message me with your date.</strong></p>` +
    `<h2>Packages (from)</h2>` +
    `<ul>` +
    `<li><strong>La Paz Photo Walk</strong> (featured): From US$ 38 / Bs 450 (approximate). USD price is approximate; confirmed at booking. 3 hours, 40 edited photos, cable car and downtown.</li>` +
    `<li><strong>Traveler Reel</strong>: From US$ 62 / Bs 750 (approximate). USD price is approximate; confirmed at booking. Half day, 1 vertical reel and 20 photos.</li>` +
    `<li><strong>Creator Day</strong>: From US$ 125 / Bs 1500 (approximate). USD price is approximate; confirmed at booking. 1 day, 3 reels, 50 photos and raw footage/material.</li>` +
    `<li><strong>Creator Day + Drone</strong>: From US$ 175 / Bs 2100 (approximate). USD price is approximate; confirmed at booking. 1 day, 3 reels, 50 photos and raw footage/material. Aerial shots subject to DGAC authorization.</li>` +
    `<li><strong>Titicaca or Uyuni Expedition</strong>: quote on request.</li>` +
    `</ul>` +
    `<h2>Places</h2>` +
    `<p>Sessions and photography across Bolivia; we coordinate destinations and pricing based on your trip.</p>` +
    `<h2>Notes</h2>` +
    `<ul>` +
    `<li>Transport, entrance fees and meals are not included.</li>` +
    `<li>Drone shots are subject to DGAC authorization, location and weather.</li>` +
    `</ul>` +
    `<p>I speak Spanish. We can chat in English by WhatsApp using a translator.</p>` +
    `<p><a href="https://wa.me/59162408420?text=${encodeURIComponent("Hi Freddy, I'm visiting Bolivia on ___ and I'm interested in the ___ package.")}">Message on WhatsApp</a></p>`;
  html = injectStatic(html, inner);
  fs.writeFileSync(path.join(enDir, 'index.html'), html, 'utf-8');
  console.log('✅ /en/tourism');
}

// /en/services (página estática en inglés para clientes internacionales)
{
  const enServicesDir = path.join(distDir, 'en', 'services');
  fs.mkdirSync(enServicesDir, { recursive: true });
  let html = cleanIndexHtml;
  const title = fitTitle('Video Production in Bolivia & Remote Editing | Freddy Ticona');
  const desc = fitDescription('Documentaries, field production in Bolivia, and remote video editing for international producers, NGOs, and brands. USD rates, Zoom calls (GMT-4).');
  html = html.replace(/<html lang="es"/, '<html lang="en"');
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeXml(title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}/en/services"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+hreflang=["'][^"']+["'][^>]*rel=["']alternate["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, '');
  const alternatesBlock = [
    `<link rel="canonical" href="${SITE}/en/services" />`,
    `<link rel="alternate" hreflang="es" href="${SITE}/servicios" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/en/services" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/servicios" />`,
  ].join('\n    ');
  if (html.includes('</head>')) {
    html = html.replace('</head>', `    ${alternatesBlock}\n  </head>`);
  } else {
    html = html.replace(/<head([^>]*)>/i, (m) => `${m}\n    ${alternatesBlock}`);
  }
  const listHtml = SERVICES_PRICING.map(s => {
    const price = s.basePrice === 0
      ? 'Free'
      : s.currency === 'BOB'
        ? `From US$ ${Math.round(s.basePrice / 12)} (Bs. ${s.basePrice})`
        : `From ${s.currency} ${s.basePrice}`;
    return `<li><a href="/servicios/${s.id}">${escapeXml(s.nameEn)}</a> — ${escapeXml(price)} · ${escapeXml(s.descriptionEn)}</li>`;
  }).join('');
  const inner = `<h1>${escapeXml('Audiovisual Production in Bolivia & Remote Video Editing')}</h1>` +
    `<p>${escapeXml(desc)}</p>` +
    `<h2>Services Catalog (USD & BOB)</h2>` +
    `<ul>${listHtml}</ul>` +
    `<h2>International Clients & Payments</h2>` +
    `<p>Remote video editing worldwide via Frame.io / Google Drive and local cameraman/fixer crew across Bolivia. Calls in GMT-4 (Zoom/Google Meet). Payments accepted via Wise, Payoneer, PayPal, or SWIFT wire.</p>` +
    `<p><a href="https://wa.me/59162408420?text=${encodeURIComponent("Hi Freddy, I'm reaching out from abroad about an audiovisual production / editing project.")}">Quote on WhatsApp</a></p>`;
  html = injectStatic(html, inner);
  fs.writeFileSync(path.join(enServicesDir, 'index.html'), html, 'utf-8');
  console.log('✅ /en/services');
}

// /en (home estática en inglés para búsquedas internacionales: filmmaker in Bolivia, documentary producer La Paz)
{
  const enHomeDir = path.join(distDir, 'en');
  fs.mkdirSync(enHomeDir, { recursive: true });
  let html = cleanIndexHtml;
  const title = fitTitle('Freddy Ticona | Filmmaker & Documentary Producer in Bolivia');
  const desc = fitDescription('Filmmaker, documentary producer & local fixer in La Paz, Bolivia (15+ years). 4K/HD filming, remote editing & custom local-AI workflows. Get a fast quote.');
  html = html.replace(/<html lang="es"/, '<html lang="en"');
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeXml(title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}/en"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+hreflang=["'][^"']+["'][^>]*rel=["']alternate["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, '');
  const alternatesBlock = [
    `<link rel="canonical" href="${SITE}/en" />`,
    `<link rel="alternate" hreflang="es" href="${SITE}/" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/en" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
  ].join('\n    ');
  html = html.replace('</head>', `    ${alternatesBlock}\n  </head>`);
  const inner = `<h1>Documentary Producer, 4K Filmmaker &amp; Local Fixer in Bolivia</h1>` +
    `<p>Freddy Ticona Guzmán — 15+ years in broadcast TV and documentaries across La Paz, the Altiplano, Uyuni, and the Bolivian Amazon (Bolivia TV, Abya Yala TV, Red Uno, RTP). National Journalism Award winner and custom local-AI workflow builder.</p>` +
    `<p><a href="/en/fixer-bolivia">Local Fixer in Bolivia (USD Rates)</a> · <a href="/en/services">Audiovisual Services</a> · <a href="/portafolio">Portfolio</a></p>`;
  html = injectStatic(html, inner);
  fs.writeFileSync(path.join(enHomeDir, 'index.html'), html, 'utf-8');
  console.log('✅ /en');
}

// /fixer-bolivia y /en/fixer-bolivia (landings bilingües de Fixer y Producción Documental)
for (const cfg of [
  {
    dir: path.join(distDir, 'fixer-bolivia'),
    url: `${SITE}/fixer-bolivia`,
    lang: 'es',
    title: fitTitle('Fixer en Bolivia y Producción Documental 4K | Freddy Ticona'),
    desc: fitDescription('Local fixer y periodista audiovisual en La Paz, Bolivia (+15 años). Permisos, logística en Altiplano y Amazonía, cobertura 4K/Full HD y flujos IA locales.'),
    h1: 'Fixer en Bolivia, Productor Documental y Cobertura 4K',
    body: 'Soporte integral en terreno para productoras extranjeras, documentales y medios internacionales en La Paz, Uyuni, Altiplano y Amazonía (TIPNIS). Tarifas claras en USD y pagos vía Wise, Payoneer, PayPal o SWIFT.',
    log: '✅ /fixer-bolivia',
  },
  {
    dir: path.join(distDir, 'en', 'fixer-bolivia'),
    url: `${SITE}/en/fixer-bolivia`,
    lang: 'en',
    title: fitTitle('Bolivia Fixer, Documentary Producer & 4K Filmmaker | Freddy Ticona'),
    desc: fitDescription('Local fixer, documentary producer & 4K/HD filmmaker in La Paz, Bolivia (15+ years). Permits, Altiplano & Amazon logistics, press coverage & local-AI workflows.'),
    h1: 'Local Fixer in Bolivia, Documentary Producer & 4K Filmmaker',
    body: 'Field-tested fixing, permits, location scouting, high-altitude (La Paz, Altiplano, Uyuni) and Amazon (TIPNIS) logistics, 4K/Full HD camera unit, and private local-AI transcription workflows. International USD payments via Wise, Payoneer, PayPal, or SWIFT.',
    log: '✅ /en/fixer-bolivia',
  },
]) {
  fs.mkdirSync(cfg.dir, { recursive: true });
  let html = cleanIndexHtml;
  html = html.replace(/<html lang="es"/, `<html lang="${cfg.lang}"`);
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeXml(cfg.title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(cfg.desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeXml(cfg.title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(cfg.desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${cfg.url}"`);
  html = html.replace(/<meta name="twitter:title" content=".*?"/, `<meta name="twitter:title" content="${escapeXml(cfg.title)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeXml(cfg.desc)}"`);
  html = html.replace(/<link[^>]+rel=["']alternate["'][^>]*hreflang=["'][^"']+["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+hreflang=["'][^"']+["'][^>]*rel=["']alternate["'][^>]*>\s*/gi, '');
  html = html.replace(/<link[^>]+rel=["']canonical["'][^>]*>\s*/gi, '');
  const alternatesBlock = [
    `<link rel="canonical" href="${cfg.url}" />`,
    `<link rel="alternate" hreflang="es" href="${SITE}/fixer-bolivia" />`,
    `<link rel="alternate" hreflang="en" href="${SITE}/en/fixer-bolivia" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}/en/fixer-bolivia" />`,
  ].join('\n    ');
  html = html.replace('</head>', `    ${alternatesBlock}\n  </head>`);
  html = injectStatic(html, `<h1>${escapeXml(cfg.h1)}</h1><p>${escapeXml(cfg.body)}</p><p><a href="/portafolio">Ver portafolio / Portfolio</a> · <a href="/contacto">Contacto / Contact</a></p>`);
  fs.writeFileSync(path.join(cfg.dir, 'index.html'), html, 'utf-8');
  console.log(cfg.log);
}

// Casos de estudio individuales (/portafolio/:slug) para evitar 404 directo en Vercel
const staticCaseStudies = [
  {
    slug: 'world-atomic-week-2025',
    title: 'World Atomic Week 2025 — Cobertura en Moscú | Freddy Ticona',
    desc: 'Cobertura periodística internacional para Bolivia TV desde el complejo VDNKh en Moscú. Caso de estudio completo con retos, flujo técnico y video.',
  },
  {
    slug: 'documental-tipnis-el-placer-de-servir',
    title: 'El placer de servir — Médicos en el TIPNIS | Freddy Ticona',
    desc: 'Documental de campo en el Territorio Indígena Isiboro Sécure (TIPNIS) para Abya Yala Televisión. Caso de estudio y ficha técnica.',
  },
  {
    slug: 'documental-tipnis-arte-salvar-vidas',
    title: 'El arte de salvar vidas — Médicos en el TIPNIS | Freddy Ticona',
    desc: 'Segundo documental de la trilogía en el Parque Nacional Isiboro Sécure (TIPNIS). Retos de rodaje en selva, postproducción y video completo.',
  },
  {
    slug: 'documental-tipnis-reconocimiento',
    title: 'Reconocimiento al sacrificio — TIPNIS | Freddy Ticona',
    desc: 'Tercer documental de la trilogía Médicos en el TIPNIS con testimonios comunitarios, médicos y OPS/OMS. Caso de estudio y ficha técnica.',
  },
];
for (const cs of staticCaseStudies) {
  const csDir = path.join(distDir, 'portafolio', cs.slug);
  fs.mkdirSync(csDir, { recursive: true });
  let html = cleanIndexHtml;
  const title = fitTitle(cs.title);
  const desc = fitDescription(cs.desc);
  const url = `${SITE}/portafolio/${cs.slug}`;
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeXml(title)}</title>`);
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:title" content=".*?"/, `<meta property="og:title" content="${escapeXml(title)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(desc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${url}"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${url}"`);
  html = injectStatic(html, `<h1>${escapeXml(cs.title)}</h1><p>${escapeXml(cs.desc)}</p><p><a href="/portafolio">Volver al portafolio</a> · <a href="/fixer-bolivia">Contratar producción / Fixer</a></p>`);
  fs.writeFileSync(path.join(csDir, 'index.html'), html, 'utf-8');
  console.log(`✅ /portafolio/${cs.slug}`);
}

// que la eliminación del rewrite catch-all no las convierta en 404.
{
  const showreelDir = path.join(distDir, 'showreel');
  fs.mkdirSync(showreelDir, { recursive: true });
  let html = cleanIndexHtml;
  html = html.replace(/<title>.*?<\/title>/, `<title>Showreel | Freddy Ticona, Camarógrafo en Bolivia</title>`);
  const showreelDesc = fitDescription('Showreel profesional de Freddy Ticona Guzmán: documentales, cobertura periodística y producciones televisivas en Bolivia. Más de 15 años de experiencia en filmación Full HD.');
  html = html.replace(/<meta name="description" content=".*?"/, `<meta name="description" content="${escapeXml(showreelDesc)}"`);
  html = html.replace(/<meta property="og:description" content=".*?"/, `<meta property="og:description" content="${escapeXml(showreelDesc)}"`);
  html = html.replace(/<meta name="twitter:description" content=".*?"/, `<meta name="twitter:description" content="${escapeXml(showreelDesc)}"`);
  html = html.replace(/<meta property="og:url" content=".*?"/, `<meta property="og:url" content="${SITE}/showreel"`);
  html = html.replace(/<link rel="canonical" href=".*?"/, `<link rel="canonical" href="${SITE}/showreel"`);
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
