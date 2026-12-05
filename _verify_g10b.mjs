import fs from 'node:fs';
const s = fs.readFileSync('src/data/blogContent/group-10.ts', 'utf8');
console.log('ids restaurados:', [...s.matchAll(/"(\d+)": \{/g)].map(m => m[1]).join(','));
console.log('contiene 1531 (ITV):', s.includes('"1531": {'));
console.log('contiene 88 (visa):', s.includes('"88": {'));
