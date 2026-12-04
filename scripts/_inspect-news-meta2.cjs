const fs = require('fs');
const s = fs.readFileSync('src/data/blogPosts.ts', 'utf8');
const blocks = s.split(/\n  \{\n/);
for (const b of blocks) {
  if (b.includes('id: "1350"')) {
    console.log(b.slice(1200, 2600));
  }
}
