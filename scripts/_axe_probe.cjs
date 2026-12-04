/* Sondeo axe-core local: imprime los nodos infractores críticos/serios de una página. */
const { chromium } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const base = process.env.PROBE_BASE || 'http://localhost:3000';
  const pages = ['/', '/sobre-mi', '/portafolio', '/servicios', '/contacto'];
  let bad = 0;
  for (const path of pages) {
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: 'networkidle', timeout: 60000 });
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    if (blocking.length === 0) {
      console.log(`OK ${path}`);
    } else {
      bad++;
    }
    for (const v of blocking) {
      console.log(`\n[${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nodos) en ${path}`);
      for (const n of v.nodes) {
        console.log('  target:', n.target.join(' >> '));
        console.log('  html  :', n.html.slice(0, 250).replace(/\s+/g, ' '));
      }
    }
    await page.close();
  }
  console.log(bad === 0 ? 'TODAS LAS PAGINAS OK' : `PAGINAS CON PROBLEMAS: ${bad}`);
  await browser.close();
})().catch((e) => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
