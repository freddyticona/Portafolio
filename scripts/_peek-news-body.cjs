const fs = require('fs');
for (const g of ['24','31','04','05']) {
  const p = `src/data/blogContent/group-${g}.ts`;
  const s = fs.readFileSync(p, 'utf8');
  const i = s.indexOf('"1350"');
  if (i >= 0) { console.log('FOUND', p); console.log(s.slice(i, i + 3000)); break; }
}
