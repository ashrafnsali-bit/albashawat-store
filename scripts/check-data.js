const fs = require('fs');
const src = fs.readFileSync('assets/js/data.js', 'utf8');
const fn = new Function(src + `
  const c = {};
  PRODUCTS.forEach(p => c[p.cat] = (c[p.cat] || 0) + 1);
  const ids = new Set();
  let dup = [];
  PRODUCTS.forEach(p => { if (ids.has(p.id)) dup.push(p.id); ids.add(p.id); });
  return { products: PRODUCTS.length, cats: c, best: PRODUCTS.filter(p => p.bestseller).length, dup, catsDefined: CATEGORIES.length };
`);
console.log(fn());
