const fs = require('fs');
let s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const before = (s.match(/"region": "Internacional"/g) || []).length;
s = s.replace(/region: "Internacional"/g, 'region: "International"');
fs.writeFileSync('src/data/blogPosts.ts', s, 'utf8');
console.log('reemplazados:', before);
