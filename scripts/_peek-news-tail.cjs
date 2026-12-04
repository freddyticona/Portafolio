const fs = require('fs');
const s = fs.readFileSync('src/data/blogContent/group-24.ts', 'utf8');
const i = s.indexOf('"1350"');
const j = s.indexOf('"en":', i);
console.log(s.slice(j - 900, j + 50));
