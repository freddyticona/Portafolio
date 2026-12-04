const fs = require('fs');
const s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const regions = {};
for (const m of s.matchAll(/^\s*region:\s*"([^"]+)"/gm)) regions[m[1]] = (regions[m[1]] || 0) + 1;
console.log(regions);
const rb = s.split(/\n  \{\n/);
const n = rb.filter(b => b.includes('contentType: "news"'));
console.log('news count', n.length);
