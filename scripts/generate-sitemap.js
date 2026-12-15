/**
 * generate-sitemap.js
 *
 * Genera public/sitemap.xml dinámicamente desde src/data/blogPosts.ts.
 * Las secciones estáticas siguen definidas aquí; los slugs de artículos
 * se extraen automáticamente con extract-articles.js.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractArticles } from './extract-articles.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE = 'https://freddydev.net';
const TODAY = new Date().toISOString().slice(0, 10);

// Clamp defensivo: un lastmod nunca debe superar la fecha de generación.
// La comparación lexicográfica es segura para strings ISO YYYY-MM-DD.
const clampDate = (date) => (date && date > TODAY ? TODAY : date);

// Encontrar la fecha más reciente de artículos por sección
function maxDate(articles, route, fallback) {
  const posts = articles.filter(a => primaryPage(a) === route);
  if (posts.length === 0) return fallback;
  const dates = posts.map(a => a.date).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d));
  if (dates.length === 0) return fallback;
  dates.sort().reverse();
  return dates[0];
}

const allArticles = extractArticles();
const articles = allArticles.filter(a => !a.draft && !a.noindex);
const hasTurismoPublished = articles.some(a => a.categoryEs === 'Turismo en Bolivia');
const sections = [
  {
    path: '',
    priority: '1.0',
    changefreq: 'weekly',
    alternates: [
      { lang: 'es', href: `${SITE}/` },
      { lang: 'en', href: `${SITE}/en` },
      { lang: 'x-default', href: `${SITE}/` },
    ],
  },
  {
    path: 'en',
    priority: '0.95',
    changefreq: 'weekly',
    alternates: [
      { lang: 'es', href: `${SITE}/` },
      { lang: 'en', href: `${SITE}/en` },
      { lang: 'x-default', href: `${SITE}/` },
    ],
  },
  {
    path: 'fixer-bolivia',
    priority: '0.95',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/fixer-bolivia` },
      { lang: 'en', href: `${SITE}/en/fixer-bolivia` },
      { lang: 'x-default', href: `${SITE}/en/fixer-bolivia` },
    ],
  },
  {
    path: 'en/fixer-bolivia',
    priority: '0.95',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/fixer-bolivia` },
      { lang: 'en', href: `${SITE}/en/fixer-bolivia` },
      { lang: 'x-default', href: `${SITE}/en/fixer-bolivia` },
    ],
  },
  { path: 'sobre-mi', priority: '0.9', changefreq: 'monthly' },
  { path: 'portafolio', priority: '0.9', changefreq: 'weekly' },
  { path: 'portafolio/world-atomic-week-2025', priority: '0.85', changefreq: 'monthly' },
  { path: 'portafolio/documental-tipnis-el-placer-de-servir', priority: '0.85', changefreq: 'monthly' },
  { path: 'portafolio/documental-tipnis-arte-salvar-vidas', priority: '0.85', changefreq: 'monthly' },
  { path: 'portafolio/documental-tipnis-reconocimiento', priority: '0.85', changefreq: 'monthly' },
  { path: 'cv', priority: '0.8', changefreq: 'monthly' },
  { path: 'blog', priority: '0.8', changefreq: 'weekly' },
  { path: 'guias', priority: '0.8', changefreq: 'weekly' },
  { path: 'galeria', priority: '0.7', changefreq: 'monthly' },
  { path: 'eclipse-2026', priority: '0.9', changefreq: 'weekly' },
  {
    path: 'servicios',
    priority: '0.9',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/servicios` },
      { lang: 'en', href: `${SITE}/en/services` },
      { lang: 'x-default', href: `${SITE}/servicios` },
    ],
  },
  {
    path: 'en/services',
    priority: '0.9',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/servicios` },
      { lang: 'en', href: `${SITE}/en/services` },
      { lang: 'x-default', href: `${SITE}/servicios` },
    ],
  },
  {
    path: 'servicios/turismo',
    priority: '0.8',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/servicios/turismo` },
      { lang: 'en', href: `${SITE}/en/tourism` },
      { lang: 'x-default', href: `${SITE}/servicios/turismo` },
    ],
  },
  {
    path: 'en/tourism',
    priority: '0.8',
    changefreq: 'monthly',
    alternates: [
      { lang: 'es', href: `${SITE}/servicios/turismo` },
      { lang: 'en', href: `${SITE}/en/tourism` },
      { lang: 'x-default', href: `${SITE}/servicios/turismo` },
    ],
  },
  ...(hasTurismoPublished ? [
    {
      path: 'turismo-bolivia',
      priority: '0.7',
      changefreq: 'weekly',
      alternates: [
        { lang: 'es', href: `${SITE}/turismo-bolivia` },
        { lang: 'en', href: `${SITE}/en/bolivia-travel` },
        { lang: 'x-default', href: `${SITE}/turismo-bolivia` },
      ],
    },
    {
      path: 'en/bolivia-travel',
      priority: '0.7',
      changefreq: 'weekly',
      alternates: [
        { lang: 'es', href: `${SITE}/turismo-bolivia` },
        { lang: 'en', href: `${SITE}/en/bolivia-travel` },
        { lang: 'x-default', href: `${SITE}/turismo-bolivia` },
      ],
    },
  ] : []),
  { path: 'reservas', priority: '0.7', changefreq: 'monthly' },
  { path: 'contacto', priority: '0.7', changefreq: 'monthly' },
  { path: 'privacidad', priority: '0.5', changefreq: 'yearly' },
  { path: 'terminos', priority: '0.5', changefreq: 'yearly' },
];

// Fecha más reciente del sitio para páginas sin contenido asociado
const SITE_MAX_DATE = clampDate(articles.filter(a => /^\d{4}-\d{2}-\d{2}$/.test(a.date))
  .map(a => a.date).sort().reverse()[0]) || TODAY;

/**
 * Ruta primaria de cada artículo. La sección /noticias fue retirada del sitio
 * y no debe reaparecer en el sitemap (sus URLs redirigen 301 a /blog).
 */
function primaryPage(article) {
  if (article.categoryEs === 'Guías y Trámites') return 'guias';
  if (article.categoryEs === 'Turismo en Bolivia') return 'turismo-bolivia';
  return 'blog';
}

const RETIRED_SECTIONS = new Set(['noticias']);

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">

  <!-- Secciones Principales -->\n`;

for (const section of sections) {
  const loc = section.path === '' ? SITE : `${SITE}/${section.path}`;
  const sectionSlug = section.path || 'inicio';
  const sectionDate = (sectionSlug !== 'inicio') ? maxDate(articles, sectionSlug, SITE_MAX_DATE) : SITE_MAX_DATE;
  const clampedSectionDate = clampDate(sectionDate);
  const altXml = section.alternates
    ? section.alternates.map(a => `\n    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${a.href}"/>`).join('')
    : '';
  xml += `  <url>
    <loc>${loc}</loc>
    <lastmod>${clampedSectionDate}</lastmod>
    <changefreq>${section.changefreq}</changefreq>
    <priority>${section.priority}</priority>${altXml}
  </url>\n`;
}

xml += `\n  <!-- Artículos (cada uno en su ruta primaria) -->\n`;

for (const article of articles) {
  if (article.draft) continue;
  const route = primaryPage(article);
  if (RETIRED_SECTIONS.has(route)) continue;
  const priority = route === 'guias' ? '0.7' : (route === 'turismo-bolivia' ? '0.7' : '0.6');
  const articleDate = (article.date && /^\d{4}-\d{2}-\d{2}$/.test(article.date)) ? article.date : TODAY;
  if (route === 'turismo-bolivia') {
    xml += `  <url>
    <loc>${SITE}/turismo-bolivia/${article.slug}</loc>
    <lastmod>${clampDate(articleDate)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>\n`;
    if (article.slugEn) {
      xml += `  <url>
    <loc>${SITE}/en/bolivia-travel/${article.slugEn}</loc>
    <lastmod>${clampDate(articleDate)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>\n`;
    }
  } else {
    xml += `  <url>
    <loc>${SITE}/${route}/${article.slug}</loc>
    <lastmod>${clampDate(articleDate)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>\n`;
  }
}

xml += `\n  <!-- Fichas de servicio -->\n`;

const servicesCatalog = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'servicesPricing.json'), 'utf-8'));
for (const service of servicesCatalog) {
  xml += `  <url>
    <loc>${SITE}/servicios/${service.id}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
}

xml += `\n  <!-- Tienda digital -->\n`;
xml += `  <url>
    <loc>${SITE}/tienda</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>\n`;
const storeProducts = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'data', 'storeProducts.json'), 'utf-8'));
for (const product of storeProducts) {
  xml += `  <url>
    <loc>${SITE}/tienda/${product.slug}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>\n`;
}

xml += `</urlset>\n`;

const outputPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, xml, 'utf-8');

const total = sections.length + articles.length + servicesCatalog.length + storeProducts.length + 1;
console.log(`✅ Sitemap generado: ${outputPath}`);
console.log(`🗺  ${total} URLs incluidas (${sections.length} secciones + ${articles.length} artículos + ${servicesCatalog.length} servicios + ${storeProducts.length + 1} tienda)`);
