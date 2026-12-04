/* Verifica estructura de los 4 archivos del lote 2026-11-13. */
const p1 = await import('./noticias-2026-11-13-part1.mjs');
const p2 = await import('./noticias-2026-11-13-part2.mjs');
const b1 = await import('./blog-edicion-2026-11-part1.mjs');
const b2 = await import('./blog-edicion-2026-11-part2.mjs');

const check = (a) => {
  for (const [lang, c] of [['ES', a.contentEs], ['EN', a.contentEn]]) {
    const ch = (c.match(/class="report-chapter"/g) || []).length;
    const h1 = (c.match(/<h1[ >]/g) || []).length;
    const fig = c.includes('class="report-figure"');
    const q = c.includes('class="expert-quote"');
    const sg = c.includes('class="stat-grid"');
    const dc = c.includes('class="doc-card"');
    console.log(a.id, lang, 'ch:', ch, 'h1:', h1, 'fig:', fig, 'quote:', q, 'stat:', sg, 'doc:', dc);
  }
};
[...p1.noticiasPart1, ...p2.noticiasPart2, ...b1.blogPart1, ...b2.blogPart2].forEach(check);
