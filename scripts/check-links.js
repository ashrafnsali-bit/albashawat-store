const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = ['index.html', 'shop.html', 'product.html', 'cart.html', 'about.html'];
const dataSrc = fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8');
const ids = new Set([...dataSrc.matchAll(/^\s*id:\s*'([^']+)'/gm)].map(m => m[1]));
const problems = [];

for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url || url.startsWith('#') || url.startsWith('http') || url.startsWith('tel:') || url.startsWith('mailto:') || url.startsWith('data:')) continue;
    const [filePart, qs] = url.split('?');
    const file = filePart.split('#')[0];
    if (!fs.existsSync(path.join(root, file))) problems.push(`${page}: missing file ${url}`);
    if (file === 'product.html' && qs) {
      const id = new URLSearchParams(qs).get('id');
      if (id && !ids.has(id)) problems.push(`${page}: unknown product id ${id}`);
    }
  }
}

console.log(problems.length ? problems.join('\n') : 'all internal links ok');
