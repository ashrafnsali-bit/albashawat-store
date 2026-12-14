const fs = require('fs');
const path = require('path');

const src = fs.readFileSync('assets/js/data.js', 'utf8');
const fn = new Function(src + '; return { PRODUCTS, CATEGORIES };');
const { PRODUCTS, CATEGORIES } = fn();

const missing = [];
const check = (rel) => { if (!fs.existsSync(path.join('assets/img', rel))) missing.push(rel); };
PRODUCTS.forEach(p => check('products/' + p.img));
CATEGORIES.forEach(c => check('products/' + c.img));
['store/showroom1.jpg', 'store/showroom3.jpg', 'store/showroom4.jpg', 'store/showroom8.jpg', 'store/showroom14.jpg'].forEach(check);
['instagram/DQWHdCXDFGX.jpg', 'instagram/DIgSab0MTFK.jpg', 'instagram/DZQQ9Y7Mb59.jpg', 'instagram/DJ9cWDfPpfr.jpg'].forEach(check);

console.log('missing:', missing);
console.log('product images unique:', new Set(PRODUCTS.map(p => p.img)).size, '/', PRODUCTS.length);
