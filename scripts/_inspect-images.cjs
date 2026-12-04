const fs = require('fs');
const s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const blocks = s.split(/\n  \{\n/).slice(1);
const arr = blocks.map(b => {
  const get = (k) => {
    const m = b.match(new RegExp('^\\s*' + k + ':\\s*("(?:[^"\\\\]|\\\\.)*"|true|false|\\d+)', 'm'));
    return m ? m[1] : '';
  };
  return { id: get('id'), cat: get('categoryEs'), type: get('contentType'), img: get('imageUrl'), date: get('date'), slug: get('slug'), source: get('source') };
});
console.log('--- last 15 ---');
for (const a of arr.slice(-15)) console.log(a.id, a.type, a.cat, a.date, a.source, a.img);
console.log('--- sample news 2026 images ---');
for (const a of arr.filter(x => x.id >= '1330').slice(0, 20)) console.log(a.id, a.type, a.img);
