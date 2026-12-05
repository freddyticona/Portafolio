import fs from 'node:fs';
// Recupera group-10 desde el último commit.
fs.writeFileSync('_g10_before.txt', (() => {
  const s = fs.readFileSync('src/data/blogContent/group-10.ts', 'utf8');
  return [...s.matchAll(/"(\d+)": \{/g)].map(m => m[1]).join(',');
})(), 'utf8');
console.log('ids dañados (antes):', fs.readFileSync('_g10_before.txt', 'utf8'));
