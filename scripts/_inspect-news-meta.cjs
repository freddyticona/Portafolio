const fs = require('fs');
const s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const start = s.search(/\n  \{\n    id: "1350"/);
const blocks = s.split(/\n  \{\n/);
for (const b of blocks) {
  if (b.includes('id: "1350"') || b.includes('id: "1380"') || b.includes('id: "1300"')) {
    console.log('----');
    console.log(b.slice(0, 1400));
  }
}
