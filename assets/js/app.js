/* ============================================================
   الباشوات — shared app logic
   ============================================================ */

/* ---------- icons ---------- */
const ICONS = {
  crown: '<path d="M3 8.5l4.6 4.1L12 4l4.4 8.6L21 8.5l-1.9 9.9a1 1 0 0 1-1 .8H5.9a1 1 0 0 1-1-.8L3 8.5z"/><path d="M5.5 21h13"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
  bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  cart: '<path d="M4 5h2l2.2 10.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 2-1.6L20.5 8H7"/><circle cx="10" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.2 9.2 0 0 1-3.3-.9L4 21l1.3-4.2A8.3 8.3 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"/>',
  tiktok: '<path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4c.4 2.3 1.8 3.7 4 4"/>',
  snap: '<path d="M12 3c3 0 4.4 2 4.4 4.4 0 1.6-.2 2.7.5 3.3.6.6 2 .7 2.4 1.5.3.8-1.2 1-2 1.5-.3.2-.2.6-.1 1.2.4 1.5 1.9 2.6 3.3 3 .4.1.3.5-.2.7-1 .4-2.2.5-2.5 1.3-.2.5-.2 1-.8 1-.7 0-1.5-.4-2.7-.4-1.2 0-2 .4-3.3.4s-2.1-.4-3.3-.4c-1.2 0-2 .4-2.7.4-.6 0-.6-.5-.8-1-.3-.8-1.5-.9-2.5-1.3-.5-.2-.6-.6-.2-.7 1.4-.4 2.9-1.5 3.3-3 .1-.6.2-1-.1-1.2-.8-.5-2.3-.7-2-1.5.4-.8 1.8-.9 2.4-1.5.7-.6.5-1.7.5-3.3C7.6 5 9 3 12 3z"/>',
  phone: '<path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.3 2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.1 8.8a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck: '<path d="M2 6h11v11H2zM13 10h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  tag: '<path d="M20.6 13.4 13 21l-9-9V3h9l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.3"/>',
  star: '<path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8l-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>',
  heart: '<path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.8l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.4 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2M8 11h6M11 8v6"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/>',
  play: '<path d="M8 5.5v13l11-6.5-11-6.5z"/>',
  box: '<path d="m21 8-9-5-9 5 9 5 9-5z"/><path d="M3 8v9l9 5 9-5V8M12 13v9"/>',
  leaf: '<path d="M20 4C10 4 4 9 4 16c0 2 .7 3.4 1 4"/><path d="M20 4c0 9-5 14-12 14"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 9h18M16 13h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  fire: '<path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3.5C12 8 11 5 12 2z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S9 3 7 5s2 3 5 3zM12 8s3-5 5-3-2 3-5 3z"/>',
  leaf2: '<path d="M11 20c-4 0-7-3-7-7 0-6 8-9 14-9 0 6-3 14-9 14"/><path d="M7 21c0-5 3-10 8-12"/>',
};

function icon(name, cls = '') {
  return `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

function injectSprite() {
  const symbols = Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">${symbols}</svg>`);
}

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const catOf = p => CATEGORIES.find(c => c.id === p.cat) || { name: '', id: '' };
const money = n => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);
const priceHTML = (n, cls = '') => `<span class="${cls}">${money(n)}</span> <small>${STORE.currency}</small>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase()
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي');

const AR = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

/* ---------- cart ---------- */
const CART_KEY = 'bashawat_cart_v1';
const WISH_KEY = 'bashawat_wish_v1';
let cart = loadCart();
let wish = loadWish();

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter(x => x && byId(x.id) && x.qty > 0) : [];
  } catch { return []; }
}
function loadWish() {
  try { const raw = JSON.parse(localStorage.getItem(WISH_KEY) || '[]'); return Array.isArray(raw) ? raw.filter(byId) : []; } catch { return []; }
}
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}
function saveWish() { localStorage.setItem(WISH_KEY, JSON.stringify(wish)); }

const cartQty = () => cart.reduce((s, i) => s + i.qty, 0);
const cartSubtotal = () => cart.reduce((s, i) => s + byId(i.id).price * i.qty, 0);

function addToCart(id, qty = 1) {
  if (!byId(id)) return;
  const item = cart.find(i => i.id === id);
  if (item) item.qty = Math.min(99, item.qty + qty);
  else cart.push({ id, qty });
  saveCart();
  renderDrawer();
  toast(`${byId(id).name} أُضيف إلى السلة`);
  const btn = $(`.add-btn[data-add="${id}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = icon('check');
    setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = icon('plus'); }, 1400);
  }
}
function setQty(id, qty) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = qty;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderDrawer();
  if (document.body.dataset.page === 'cart') renderCartPage();
}
function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderDrawer();
  if (document.body.dataset.page === 'cart') renderCartPage();
}
function toggleWish(id, el) {
  if (wish.includes(id)) {
    wish = wish.filter(x => x !== id);
    el?.classList.remove('on');
    toast('أُزيل من المفضلة');
  } else {
    wish.push(id);
    el?.classList.add('on');
    toast('أُضيف إلى المفضلة');
  }
  saveWish();
  if (el?.classList.contains('btn')) {
    el.innerHTML = `${icon('heart')} ${wish.includes(id) ? 'في المفضلة' : 'أضف للمفضلة'}`;
  }
}
function updateCartBadges() {
  const n = cartQty();
  $$('[data-cart-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  let t = $('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `${icon('check')}<span></span>`;
    document.body.appendChild(t);
  }
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- product card ---------- */
function productCard(p, reveal = true) {
  const c = catOf(p);
  const isWished = wish.includes(p.id);
  return `
  <article class="p-card ${reveal ? 'reveal' : ''}">
    <a class="p-media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
      ${p.bestseller ? `<span class="p-badge">${icon('star')} الأكثر مبيعاً</span>` : ''}
      <img src="assets/img/products/${p.img}" alt="${esc(p.name)} — ${esc(c.name)} من ${STORE.name}" loading="lazy" width="520" height="520">
    </a>
    <button class="p-wish ${isWished ? 'on' : ''}" data-wish="${p.id}" aria-label="أضف ${esc(p.name)} للمفضلة">${icon('heart')}</button>
    <div class="p-body">
      <span class="p-cat">${esc(c.name)}</span>
      <a class="p-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
      <div class="p-foot">
        <div class="p-price">${priceHTML(p.price)}</div>
        <button class="add-btn" data-add="${p.id}" aria-label="أضف ${esc(p.name)} إلى السلة">${icon('plus')}</button>
      </div>
    </div>
  </article>`;
}

/* ---------- drawer ---------- */
function cartDrawerHTML() {
  return `
  <div class="overlay" data-close-drawer></div>
  <aside class="cart-drawer" aria-label="سلة المشتريات" aria-hidden="true">
    <div class="drawer-head">
      <h2>${icon('bag')} سلتك <span class="count" data-cart-count hidden>0</span></h2>
      <button class="btn-round" data-close-drawer aria-label="إغلاق السلة">${icon('close')}</button>
    </div>
    <div class="drawer-body" id="drawer-body"></div>
    <div class="drawer-foot" id="drawer-foot" hidden>
      <div class="df-row"><span>المجموع</span><b id="drawer-total">0</b></div>
      <a href="cart.html" class="btn btn-primary btn-block">${icon('bag')} إتمام الطلب</a>
      <p class="note">الدفع عند الاستلام داخل جدة · التوصيل يُحسب عند إتمام الطلب</p>
    </div>
  </aside>`;
}

function renderDrawer() {
  const body = $('#drawer-body');
  const foot = $('#drawer-foot');
  if (!body) return;
  if (!cart.length) {
    body.innerHTML = `<div class="drawer-empty">${icon('bag')}<p>سلتك فاضية… خلّنا نبدأ التسوّق</p><a href="shop.html" class="btn btn-ink btn-sm">تصفّح المنتجات</a></div>`;
    foot.hidden = true;
    return;
  }
  body.innerHTML = cart.map(i => {
    const p = byId(i.id);
    return `<div class="drawer-item">
      <a href="product.html?id=${p.id}"><img src="assets/img/products/${p.img}" alt="${esc(p.name)}"></a>
      <div>
        <a class="n" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <div class="p">${priceHTML(p.price)}</div>
        <div class="qty">
          <button data-dq="-1" data-id="${p.id}" aria-label="تقليل الكمية">${icon('minus')}</button>
          <span>${i.qty}</span>
          <button data-dq="1" data-id="${p.id}" aria-label="زيادة الكمية">${icon('plus')}</button>
        </div>
      </div>
      <button class="rm" data-rm="${p.id}" aria-label="حذف ${esc(p.name)}">${icon('trash')}</button>
    </div>`;
  }).join('');
  $('#drawer-total').textContent = money(cartSubtotal()) + ' ' + STORE.currency;
  foot.hidden = false;
  updateCartBadges();
}

function openCart() {
  renderDrawer();
  $('.cart-drawer')?.classList.add('open');
  $('.cart-drawer')?.setAttribute('aria-hidden', 'false');
  $('.overlay')?.classList.add('open');
  document.body.classList.add('no-scroll');
}
function closeDrawer() {
  $('.cart-drawer')?.classList.remove('open');
  $('.cart-drawer')?.setAttribute('aria-hidden', 'true');
  if (!$('.mobile-nav')?.classList.contains('open')) $('.overlay')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
}

/* ---------- search ---------- */
function searchOverlayHTML() {
  return `
  <div class="search-overlay" role="dialog" aria-modal="true" aria-label="البحث في المتجر">
    <div class="search-panel">
      <div class="container">
        <div class="search-top">
          <div class="search-field">
            ${icon('search')}
            <input id="search-input" type="search" placeholder="ابحث عن مناديل، منظف، قهوة…" autocomplete="off" aria-label="بحث">
          </div>
          <button class="search-close" data-close-search>${icon('close')} إغلاق</button>
        </div>
        <p class="search-hint">أكثر من 60 منتجاً — اكتب حرفين وتبدأ النتائج</p>
        <div class="search-results" id="search-results"></div>
        <a class="search-all" id="search-all" href="shop.html" hidden>عرض كل النتائج ${icon('arrow')}</a>
      </div>
    </div>
  </div>`;
}
function openSearch() {
  $('.search-overlay')?.classList.add('open');
  document.body.classList.add('no-scroll');
  setTimeout(() => $('#search-input')?.focus(), 120);
}
function closeSearch() {
  $('.search-overlay')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
}
function doSearch(q) {
  const box = $('#search-results');
  if (!box) return;
  const nq = norm(q.trim());
  if (nq.length < 2) { box.innerHTML = ''; const all = $('#search-all'); if (all) all.hidden = true; return; }
  const res = PRODUCTS.filter(p => norm(p.name + ' ' + catOf(p).name + ' ' + (p.features || []).join(' ')).includes(nq)).slice(0, 5);
  const all = $('#search-all');
  if (all) {
    all.hidden = !res.length;
    all.href = 'shop.html?q=' + encodeURIComponent(q.trim());
  }
  box.innerHTML = res.length ? res.map(p => `
    <a class="search-result" href="product.html?id=${p.id}">
      <img src="assets/img/products/${p.img}" alt="${esc(p.name)}">
      <div><b>${esc(p.name)}</b><span>${esc(catOf(p).name)}</span></div>
      <span class="price">${money(p.price)} ${STORE.currency}</span>
    </a>`).join('') : `<p class="muted small" style="padding:8px">ما لقينا نتيجة لـ «${esc(q)}». جرّب كلمة ثانية أو تصفّح الأقسام.</p>`;
}

/* ---------- header / nav ---------- */
function initHeader() {
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  const page = document.body.dataset.page;
  $$('.nav-link[data-nav]').forEach(a => {
    if (a.dataset.nav === page || (page === 'product' && a.dataset.nav === 'shop')) a.classList.add('active');
  });
  updateCartBadges();
}

function mobileNavHTML() {
  return `
  <aside class="mobile-nav" aria-label="القائمة">
    <div class="m-head">
      <a class="brand" href="index.html"><span class="brand-mark">${icon('crown')}</span><span class="brand-text"><strong>الباشوات</strong><small>منذ 2003</small></span></a>
      <button class="btn-round" data-close-menu aria-label="إغلاق القائمة">${icon('close')}</button>
    </div>
    <nav class="m-links">
      <a href="index.html">الرئيسية ${icon('arrow')}</a>
      <a href="shop.html">كل المنتجات ${icon('arrow')}</a>
      ${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}">${c.name} ${icon('arrow')}</a>`).join('')}
      <a href="about.html">عن الباشوات ${icon('arrow')}</a>
      <a href="about.html#visit">زورونا ${icon('arrow')}</a>
      <a href="cart.html">سلة المشتريات ${icon('arrow')}</a>
    </nav>
    <div class="m-cta">
      <a href="https://wa.me/${STORE.whatsapp || '966126576746'}" class="btn btn-ghost btn-block" target="_blank" rel="noopener">${icon('chat')} تواصل معنا</a>
      <a href="shop.html" class="btn btn-primary btn-block">${icon('bag')} تسوّق الآن</a>
    </div>
    <div class="m-info">${STORE.address}<br>${STORE.hours.map(h => `${h.d}: ${h.t}`).join('<br>')}</div>
  </aside>`;
}

/* ---------- reveal ---------- */
let revealObserver;
function initReveal() {
  if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(el => el.classList.add('in')); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
  }
  $$('.reveal:not(.in)').forEach(el => revealObserver.observe(el));
}

/* ---------- events ---------- */
function bindGlobal() {
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) { addToCart(add.dataset.add); return; }
    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) { toggleWish(wishBtn.dataset.wish, wishBtn); return; }
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); openCart(); return; }
    if (e.target.closest('[data-open-search]')) { e.preventDefault(); openSearch(); return; }
    if (e.target.closest('[data-close-search]') || e.target.classList.contains('search-overlay')) { closeSearch(); return; }
    if (e.target.closest('[data-close-drawer]')) { closeDrawer(); return; }
    if (e.target.closest('[data-close-menu]')) { closeMenu(); return; }
    if (e.target.classList.contains('overlay')) { closeDrawer(); closeMenu(); if (typeof closeFilters === 'function') closeFilters(); }
    if (e.target.closest('[data-open-menu]')) { openMenu(); return; }
    const dq = e.target.closest('[data-dq]');
    if (dq) {
      const it = cart.find(i => i.id === dq.dataset.id);
      if (it) setQty(it.id, it.qty + Number(dq.dataset.dq));
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { removeItem(rm.dataset.rm); return; }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeSearch(); closeDrawer(); closeMenu(); }
  });

  $('#search-input')?.addEventListener('input', e => doSearch(e.target.value));
  $('.search-overlay')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (q) location.href = 'shop.html?q=' + encodeURIComponent(q);
    }
  });
}

function openMenu() {
  $('.mobile-nav')?.classList.add('open');
  $('.overlay')?.classList.add('open');
  document.body.classList.add('no-scroll');
}
function closeMenu() {
  $('.mobile-nav')?.classList.remove('open');
  if (!$('.cart-drawer')?.classList.contains('open')) $('.overlay')?.classList.remove('open');
  document.body.classList.remove('no-scroll');
}

/* ---------- boot ---------- */
function boot() {
  injectSprite();
  document.body.insertAdjacentHTML('beforeend', cartDrawerHTML() + mobileNavHTML() + searchOverlayHTML());
  renderDrawer();
  bindGlobal();
  initHeader();
  initReveal();
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'shop') initShop();
  if (page === 'product') initProduct();
  if (page === 'cart') initCart();
}
document.addEventListener('DOMContentLoaded', boot);
