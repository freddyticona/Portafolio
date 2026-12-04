const fs = require('fs');
const s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const blocks = s.split(/\n  \{\n/);
const nuevo = blocks.filter(b => /id: "14[01]\d"/.test(b));
console.log('nuevos', nuevo.length);
for (const b of nuevo) {
  const id = b.match(/id: "(\d+)"/)[1];
  const ct = b.match(/contentType: "(\w+)"/)[1];
  const sl = b.match(/slug: "([^"]+)"/)[1];
  const src = b.includes('sourceUrl:') ? 'source' : '-';
  const date = b.match(/date: "([^"]+)"/)[1];
  const pub = b.match(/publishedAt: "([^"]+)"/)[1];
  console.log(id, ct, src, date, pub, sl);
}
const all = [...s.matchAll(/id: "(\d+)"/g)].map(m => Number(m[1]));
console.log('total posts', all.length, 'max', Math.max(...all));
