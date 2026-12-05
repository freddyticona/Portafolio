import fs from 'node:fs';
const raw = fs.readFileSync('dist/index.html', 'utf8');
let idx = 0, n = 0;
while ((idx = raw.indexOf('display:none', idx)) !== -1 && n < 5) {
  console.log('...' + raw.slice(Math.max(0, idx - 120), idx + 60).replace(/\s+/g, ' ') + '...');
  console.log('---');
  idx += 10; n++;
}
// también en un artículo
const raw2 = fs.readFileSync('dist/guias/guia-soat-bolivia-2026/index.html', 'utf8');
const i2 = raw2.indexOf('display:none');
console.log('SOAT idx:', i2, '| contexto:', i2 >= 0 ? raw2.slice(Math.max(0, i2 - 100), i2 + 60).replace(/\s+/g, ' ') : '(sin)');
