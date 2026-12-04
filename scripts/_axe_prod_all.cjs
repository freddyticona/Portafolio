/* Diagnóstico: lista TODAS las violaciones axe (cualquier impacto) de una página contra el build de producción. */
const { chromium } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright');

(async () => {
  const base = process.env.PROBE_BASE || 'http://localhost:4173';
  const path = process.env.PROBE_PATH || '/';
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const page = await context.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 60000 });
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  console.log(`Violaciones en ${path} (producción): ${results.violations.length}`);
  for (const v of results.violations) {
    console.log(`[${v.impact}] ${v.id}: ${v.nodes.length} nodos`);
  }
  await browser.close();
})().catch((e) => {
  console.error('ERROR:', e.message);
  process.exit(1);
});
