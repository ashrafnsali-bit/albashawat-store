/* ============================================================
   الباشوات — page controllers
   ============================================================ */

/* ---------- shared bits ---------- */
function isOpenNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Riyadh', weekday: 'short', hour: '2-digit', hour12: false }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t)?.value;
  const wd = get('weekday');
  let h = Number(get('hour'));
  if (h === 24) h = 0;
  if (h < 1) return true; // بعد منتصف الليل — الفرع ما زال مفتوحاً
  if (wd === 'Fri') return h >= 16;
  return h >= 9;
}
function paintOpenStatus() {
  const open = isOpenNow();
  $$('[data-open-status]').forEach(el => {
    el.textContent = open ? 'مفتوح الآن' : 'مغلق الآن';
    el.classList.toggle('is-open', open);
    el.classList.toggle('is-closed', !open);
  });
}

function catCard(c) {
  const count = PRODUCTS.filter(p => p.cat === c.id).length;
  return `<a class="cat-card reveal" href="shop.html?cat=${c.id}">
    <div class="cat-media">
      <span class="cat-count">${count} ${count === 1 ? 'منتج' : 'منتجات'}</span>
      <img src="assets/img/products/${c.img}" alt="${esc(c.name)} — ${esc(c.line)}" loading="lazy">
    </div>
    <div class="cat-body">
      <h3>${c.name}</h3>
      <p>${c.line}</p>
      <span class="cat-cta">تسوّق القسم ${icon('arrow')}</span>
    </div>
  </a>`;
}

function allCatCard() {
  return `<a class="cat-card cat-all reveal" href="shop.html">
    <div class="cat-media">
      <span class="cat-count">${PRODUCTS.length} منتجاً أونلاين</span>
      <span class="cat-all-mark">${icon('crown')}</span>
    </div>
    <div class="cat-body">
      <h3>كل المنتجات</h3>
      <p>كل الأقسام في صفحة واحدة، مع فلترة بالسعر.</p>
      <span class="cat-cta">تصفّح المتجر ${icon('arrow')}</span>
    </div>
  </a>`;
}

/* ---------- HOME ---------- */
const HOME_PICKS = ['pril-apple', 'uno-towels', 'coffee-cups', 'johnson-cream', 'clay', 'water', 'trash-55', 'kinder'];

function initHome() {
  const cats = $('#cat-grid');
  if (cats) cats.innerHTML = CATEGORIES.map(c => catCard(c)).join('') + allCatCard();

  const promo = $('#promo-stack');
  if (promo) {
    promo.innerHTML = ['clay', 'water', 'lantern'].map(id => {
      const p = byId(id);
      return `<div class="promo-thumb"><img src="assets/img/products/${p.img}" alt="${esc(p.name)}"></div>`;
    }).join('');
  }

  const ig = $('#ig-grid');
  if (ig) {
    const reels = [
      { img: 'DQWHdCXDFGX.jpg', title: 'رغوة تنظيف الأحذية', meta: 'العناية الشخصية', url: 'https://www.instagram.com/reel/DQWHdCXDFGX/' },
      { img: 'DIgSab0MTFK.jpg', title: 'رمل قطط 5 لتر', meta: 'مستلزمات الحيوانات', url: 'https://www.instagram.com/reel/DIgSab0MTFK/' },
      { img: 'DZQQ9Y7Mb59.jpg', title: 'مناديل مبللة متعددة', meta: 'ورقيات ومناديل', url: 'https://www.instagram.com/reel/DZQQ9Y7Mb59/' },
      { img: 'DJ9cWDfPpfr.jpg', title: 'جولة داخل الباشوات', meta: 'جولة في الفرع', url: 'https://www.instagram.com/reel/DJ9cWDfPpfr/' },
    ];
    ig.innerHTML = reels.map(r => `<a class="ig-card reveal" href="${r.url}" target="_blank" rel="noopener">
      <img src="assets/img/instagram/${r.img}" alt="${esc(r.title)} — من حساب الباشوات على إنستقرام" loading="lazy">
      <span class="ig-play">${icon('play')}</span>
      <span class="ig-caption"><b>${r.title}</b><span>${r.meta} · شاهد الريل</span></span>
    </a>`).join('');
  }

  const featured = $('#featured-grid');
  const tabs = $$('[data-tab]');
  function renderTab(key) {
    let list;
    if (key === 'best') list = PRODUCTS.filter(p => p.bestseller);
    else if (key === 'under5') list = PRODUCTS.filter(p => p.price < 5);
    else if (key === 'kitchen') list = PRODUCTS.filter(p => p.cat === 'kitchen');
    else list = HOME_PICKS.map(byId).filter(Boolean);
    featured.innerHTML = list.slice(0, 8).map(p => productCard(p, false)).join('');
    initReveal();
  }
  if (featured) {
    renderTab('picks');
    tabs.forEach(t => t.addEventListener('click', () => {
      tabs.forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('active'); t.setAttribute('aria-selected', 'true');
      renderTab(t.dataset.tab);
    }));
  }

  const stamp = $('#year-stamp');
  if (stamp) stamp.textContent = new Date().getFullYear();
  paintOpenStatus();
}

/* ---------- SHOP ---------- */
const SHOP = {
  cat: '', q: '', price: '', sort: 'featured', shown: 12,
  init() {
    const qs = new URLSearchParams(location.search);
    this.cat = qs.get('cat') || '';
    this.q = qs.get('q') || '';
    this.price = qs.get('price') || '';
    this.sort = qs.get('sort') || 'featured';
    this.shown = 12;
    if (!CATEGORIES.some(c => c.id === this.cat)) this.cat = '';
  },
  matches(p) {
    if (this.cat && p.cat !== this.cat) return false;
    if (this.q && !norm(p.name + ' ' + catOf(p).name + ' ' + (p.features || []).join(' ')).includes(norm(this.q))) return false;
    if (this.price === 'lt5' && !(p.price < 5)) return false;
    if (this.price === '5to10' && !(p.price >= 5 && p.price <= 10)) return false;
    if (this.price === 'lt10' && !(p.price <= 10)) return false;
    if (this.price === 'gt10' && !(p.price > 10)) return false;
    return true;
  },
  list() {
    let l = PRODUCTS.filter(p => this.matches(p));
    if (this.sort === 'price-asc') l.sort((a, b) => a.price - b.price);
    else if (this.sort === 'price-desc') l.sort((a, b) => b.price - a.price);
    else if (this.sort === 'name') l.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    else l.sort((a, b) => (b.bestseller === true) - (a.bestseller === true));
    return l;
  },
};

function initShop() {
  SHOP.init();
  renderShopFilters();
  renderShop();
  bindShopEvents();
  paintOpenStatus();
}

function renderShopFilters() {
  const catBox = $('#filter-cats');
  if (catBox) {
    catBox.innerHTML = `<button class="filter-item ${SHOP.cat === '' ? 'active' : ''}" data-set-cat="">كل المنتجات <span class="c">${PRODUCTS.length}</span></button>` +
      CATEGORIES.map(c => {
        const n = PRODUCTS.filter(p => p.cat === c.id).length;
        return `<button class="filter-item ${SHOP.cat === c.id ? 'active' : ''}" data-set-cat="${c.id}">${c.name} <span class="c">${n}</span></button>`;
      }).join('');
  }
  const priceBox = $('#filter-price');
  if (priceBox) {
    const opts = [['', 'كل الأسعار'], ['lt5', 'أقل من 5 ر.س'], ['5to10', 'من 5 إلى 10 ر.س'], ['lt10', '10 ر.س أو أقل'], ['gt10', 'أكثر من 10 ر.س']];
    priceBox.innerHTML = opts.map(([v, l]) => {
      const n = v === '' ? PRODUCTS.length : PRODUCTS.filter(p => {
        if (v === 'lt5') return p.price < 5;
        if (v === '5to10') return p.price >= 5 && p.price <= 10;
        if (v === 'lt10') return p.price <= 10;
        return p.price > 10;
      }).length;
      return `<label class="check"><input type="radio" name="price" value="${v}" ${SHOP.price === v ? 'checked' : ''}> ${l} <span class="muted small" style="margin-inline-start:auto">${n}</span></label>`;
    }).join('');
  }
  $('#sort-select').value = SHOP.sort;
}

function renderShop() {
  const list = SHOP.list();
  const grid = $('#shop-grid');
  const info = $('#results-info');
  const chips = $('#active-chips');
  const more = $('#load-more');
  const catHero = $('#shop-cat-hero');
  const headTitle = $('#shop-title');
  const headDesc = $('#shop-desc');

  if (info) info.innerHTML = `عرض <b>${Math.min(SHOP.shown, list.length)}</b> من <b>${list.length}</b> منتجاً`;
  if (grid) {
    grid.innerHTML = list.length
      ? list.slice(0, SHOP.shown).map(p => productCard(p)).join('')
      : `<div class="empty-state" style="grid-column:1/-1">${icon('search')}<h3>ما فيه نتائج مطابقة</h3><p>جرّب قسم ثاني أو امسح الفلاتر وشف كل المنتجات.</p><button class="btn btn-ink btn-sm" data-reset-filters>عرض كل المنتجات</button></div>`;
  }
  if (more) {
    more.hidden = list.length <= SHOP.shown;
    $('#load-more-btn').textContent = `تحميل المزيد (${Math.max(0, list.length - SHOP.shown)})`;
  }
  if (chips) {
    const items = [];
    if (SHOP.q) items.push(`<span class="chip">بحث: ${esc(SHOP.q)} <button data-clear="q" aria-label="مسح البحث">${icon('close')}</button></span>`);
    if (SHOP.cat) items.push(`<span class="chip">${CATEGORIES.find(c => c.id === SHOP.cat)?.name} <button data-clear="cat" aria-label="مسح القسم">${icon('close')}</button></span>`);
    if (SHOP.price) {
      const lbl = { lt5: 'أقل من 5 ر.س', '5to10': 'من 5 إلى 10 ر.س', lt10: '10 ر.س أو أقل', gt10: 'أكثر من 10 ر.س' }[SHOP.price];
      items.push(`<span class="chip">${lbl} <button data-clear="price" aria-label="مسح السعر">${icon('close')}</button></span>`);
    }
    chips.innerHTML = items.join('');
  }

  const cat = CATEGORIES.find(c => c.id === SHOP.cat);
  if (catHero) {
    if (cat) {
      catHero.hidden = false;
      catHero.innerHTML = `<div class="txt"><span class="eyebrow on-dark">قسم الباشوات</span><h2>${cat.name}</h2><p>${cat.desc}</p></div><div class="img"><img src="assets/img/products/${cat.img}" alt="${esc(cat.name)}"></div>`;
      if (headTitle) headTitle.textContent = cat.name;
      if (headDesc) headDesc.textContent = cat.line;
      document.title = `${cat.name} — ${STORE.name}`;
    } else {
      catHero.hidden = true;
      if (headTitle) headTitle.textContent = SHOP.q ? 'نتائج البحث' : 'كل المنتجات';
      if (headDesc) headDesc.textContent = SHOP.q ? `نتائج البحث عن «${SHOP.q}»` : 'تشكيلة مختارة من أقسام الباشوات، بأسعار ثابتة وواضحة.';
    }
  }
  initReveal();
}

function syncShopURL() {
  const qs = new URLSearchParams();
  if (SHOP.cat) qs.set('cat', SHOP.cat);
  if (SHOP.q) qs.set('q', SHOP.q);
  if (SHOP.price) qs.set('price', SHOP.price);
  if (SHOP.sort !== 'featured') qs.set('sort', SHOP.sort);
  const url = 'shop.html' + (qs.toString() ? '?' + qs.toString() : '');
  history.replaceState(null, '', url);
}

function bindShopEvents() {
  $('#filter-cats')?.addEventListener('click', e => {
    const b = e.target.closest('[data-set-cat]');
    if (!b) return;
    SHOP.cat = b.dataset.setCat;
    SHOP.shown = 12;
    $$('.filter-item', $('#filter-cats')).forEach(x => x.classList.toggle('active', x === b));
    syncShopURL(); renderShop();
    if (innerWidth < 900) closeFilters();
  });
  $('#filter-price')?.addEventListener('change', e => {
    SHOP.price = e.target.value;
    SHOP.shown = 12;
    syncShopURL(); renderShop();
  });
  $('#sort-select')?.addEventListener('change', e => {
    SHOP.sort = e.target.value;
    SHOP.shown = 12;
    syncShopURL(); renderShop();
  });
  $('#load-more-btn')?.addEventListener('click', () => { SHOP.shown += 12; renderShop(); });
  $('#active-chips')?.addEventListener('click', e => {
    const b = e.target.closest('[data-clear]');
    if (!b) return;
    if (b.dataset.clear === 'q') SHOP.q = '';
    if (b.dataset.clear === 'cat') SHOP.cat = '';
    if (b.dataset.clear === 'price') { SHOP.price = ''; $$('input[name="price"]').forEach(r => r.checked = r.value === ''); }
    SHOP.shown = 12;
    renderShopFilters(); syncShopURL(); renderShop();
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-reset-filters]')) {
      SHOP.cat = ''; SHOP.q = ''; SHOP.price = ''; SHOP.sort = 'featured'; SHOP.shown = 12;
      renderShopFilters(); $('#sort-select').value = 'featured'; syncShopURL(); renderShop();
    }
    if (e.target.closest('[data-open-filters]')) { $('#filters')?.classList.add('open'); $('.overlay')?.classList.add('open'); document.body.classList.add('no-scroll'); }
    if (e.target.closest('[data-close-filters]')) closeFilters();
  });
}
function closeFilters() {
  $('#filters')?.classList.remove('open');
  if (!$('.cart-drawer')?.classList.contains('open') && !$('.mobile-nav')?.classList.contains('open')) {
    $('.overlay')?.classList.remove('open'); document.body.classList.remove('no-scroll');
  }
}

/* ---------- PRODUCT ---------- */
function initProduct() {
  const id = new URLSearchParams(location.search).get('id');
  const p = byId(id);
  const root = $('#product-root');
  if (!p) {
    root.innerHTML = `<div class="empty-state" style="margin-block:40px">${icon('info')}<h3>المنتج غير موجود</h3><p>يمكن الرابط قديم أو المنتج انسحب من المتجر.</p><a href="shop.html" class="btn btn-ink btn-sm">تصفّح كل المنتجات</a></div>`;
    return;
  }
  const c = catOf(p);
  const isWished = wish.includes(p.id);
  document.title = `${p.name} — ${STORE.name}`;
  const related = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  if (related.length < 4) {
    PRODUCTS.filter(x => x.id !== p.id && !related.includes(x)).slice(0, 4 - related.length).forEach(x => related.push(x));
  }

  root.innerHTML = `
  <div class="page-head">
    <nav class="breadcrumb" aria-label="مسار التصفح">
      <a href="index.html">الرئيسية</a>${icon('arrow')}
      <a href="shop.html">المتجر</a>${icon('arrow')}
      <a href="shop.html?cat=${c.id}">${c.name}</a>${icon('arrow')}
      <span class="current">${esc(p.name)}</span>
    </nav>
  </div>
  <div class="product-layout">
    <div class="gallery">
      <div class="gallery-main">
        ${p.bestseller ? `<span class="p-badge gallery-badge">${icon('star')} الأكثر مبيعاً</span>` : ''}
        <img src="assets/img/products/${p.img}" alt="${esc(p.name)} — ${esc(c.name)} من ${STORE.name}" width="800" height="800">
        <span class="gallery-note">${icon('zoom')} مرّر للتكبير</span>
      </div>
    </div>
    <div class="product-info">
      <a class="p-cat-link" href="shop.html?cat=${c.id}">${icon('grid', 'i-sm')} ${c.name}</a>
      <h1>${esc(p.name)}</h1>
      <div class="rating-row">
        <span class="p-trust">${icon('check')} منتج أصلي · اختيار الباشوات</span>
      </div>
      <div class="price-row">
        <span class="now">${money(p.price)}</span>
        <span class="cur">${STORE.currency} / الحبة</span>
        <span class="tax">الدفع عند الاستلام</span>
      </div>
      <p class="desc">${p.desc}</p>
      <ul class="feature-list">
        ${p.features.map(f => `<li>${icon('check')} ${f}</li>`).join('')}
      </ul>
      <div class="buy-box">
        <div class="qty-row">
          <span class="small muted">الكمية</span>
          <div class="qty" id="p-qty">
            <button type="button" data-pq="-1" aria-label="تقليل الكمية">${icon('minus')}</button>
            <span id="p-qty-val">1</span>
            <button type="button" data-pq="1" aria-label="زيادة الكمية">${icon('plus')}</button>
          </div>
          <span class="stock-note">${icon('check')} متوفر في الفرع</span>
        </div>
        <div class="buy-actions">
          <button class="btn btn-primary" data-buy-now="${p.id}">${icon('bag')} أضف للسلة</button>
          <button class="btn btn-ghost" data-wish="${p.id}">${icon('heart')} ${isWished ? 'في المفضلة' : 'أضف للمفضلة'}</button>
          <a class="btn btn-ghost btn-wa" href="https://wa.me/${STORE.whatsapp || '966126576746'}?text=${encodeURIComponent('استفسار عن ' + p.name)}" target="_blank" rel="noopener" aria-label="استفسر عبر واتساب" title="استفسر عبر واتساب">${icon('chat')}</a>
        </div>
      </div>
      <div class="delivery-grid">
        <div class="delivery-card">${icon('truck')}<div><b>توصيل داخل جدة</b><span>نوصّل لباب البيت، رسوم التوصيل تظهر عند إتمام الطلب.</span></div></div>
        <div class="delivery-card">${icon('shield')}<div><b>جودة مضمونة</b><span>منتجات مختارة من الباشوات، وإذا وصلك غير سليم نستبدله.</span></div></div>
      </div>
      <div class="accordions">
        <details class="accordion" open>
          <summary>تفاصيل المنتج ${icon('plus')}</summary>
          <div class="acc-body">${p.desc}<br><br>المنطقة: ${c.name} · الحبة تُباع بسعر ${money(p.price)} ${STORE.currency}. الأسعار داخل الفرع قد تختلف عن المتجر الإلكتروني.</div>
        </details>
        <details class="accordion">
          <summary>التوصيل والاستلام ${icon('plus')}</summary>
          <div class="acc-body">توصيل داخل جدة خلال 24–48 ساعة من تأكيد الطلب، أو استلام مباشر من الفرع في حي الفيصلية. الدفع عند الاستلام متاح.</div>
        </details>
        <details class="accordion">
          <summary>الاستبدال والاسترجاع ${icon('plus')}</summary>
          <div class="acc-body">إذا وصلك المنتج تالف أو غير مطابق، تواصل معنا خلال 48 ساعة من الاستلام ونرتب لك الاستبدال. لأسباب صحية، بعض المنتجات الشخصية غير قابلة للإرجاع بعد فتحها.</div>
        </details>
      </div>
      <div class="share-row">
        <span>شارك المنتج</span>
        <a href="https://wa.me/?text=${encodeURIComponent(p.name + ' ' + location.href)}" target="_blank" rel="noopener" aria-label="مشاركة واتساب">${icon('chat')}</a>
        <button class="btn-round" style="width:30px;height:30px" data-copy-link aria-label="نسخ الرابط">${icon('copy')}</button>
      </div>
    </div>
  </div>

  <section class="related">
    <div class="section-head">
      <div class="txt"><span class="eyebrow">يكمّل اختيارك</span><h2 class="h2">منتجات من نفس القسم</h2></div>
      <a class="link-more" href="shop.html?cat=${c.id}">كل ${c.name} ${icon('arrow')}</a>
    </div>
    <div class="product-grid">${related.map(x => productCard(x)).join('')}</div>
  </section>`;

  let qty = 1;
  const qtyVal = $('#p-qty-val');
  $('#p-qty').addEventListener('click', e => {
    const b = e.target.closest('[data-pq]');
    if (!b) return;
    qty = Math.max(1, Math.min(99, qty + Number(b.dataset.pq)));
    qtyVal.textContent = qty;
  });
  $('[data-buy-now]').addEventListener('click', () => addToCart(p.id, qty));
  $('[data-buy-now]').classList.add('btn-primary');

  // share / copy
  $('[data-copy-link]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); toast('تم نسخ رابط المنتج'); }
    catch { toast('انسخ الرابط من شريط العنوان'); }
  });

  // mobile bar
  document.body.insertAdjacentHTML('beforeend', `<div class="mobile-buy-bar">
    <span class="mb-price">${money(p.price)} ${STORE.currency}<small>${esc(p.name).slice(0, 28)}</small></span>
    <button class="btn btn-primary" data-add="${p.id}">${icon('bag')} أضف للسلة</button>
  </div>`);

  initReveal();
  paintOpenStatus();
}

/* ---------- CART ---------- */
function cartLineHTML(i) {
  const p = byId(i.id);
  return `<div class="cart-line">
    <a class="media" href="product.html?id=${p.id}"><img src="assets/img/products/${p.img}" alt="${esc(p.name)}"></a>
    <div>
      <a class="name" href="product.html?id=${p.id}">${esc(p.name)}</a>
      <div class="cat">${catOf(p).name}</div>
      <div class="line-tools">
        <div class="qty">
          <button data-dq="-1" data-id="${p.id}" aria-label="تقليل الكمية">${icon('minus')}</button>
          <span>${i.qty}</span>
          <button data-dq="1" data-id="${p.id}" aria-label="زيادة الكمية">${icon('plus')}</button>
        </div>
        <button class="remove" data-rm="${p.id}">${icon('trash')} حذف</button>
      </div>
    </div>
    <div class="line-price">${money(p.price * i.qty)} ${STORE.currency}<small>${money(p.price)} للحبة</small></div>
  </div>`;
}

function orderSummaryHTML() {
  const sub = cartSubtotal();
  const shipping = sub >= STORE.freeDeliveryOver ? 0 : STORE.deliveryFee;
  const remain = Math.max(0, STORE.freeDeliveryOver - sub);
  return `<div class="summary">
    <h2>ملخص الطلب</h2>
    <div class="sum-row"><span>المنتجات (${cartQty()})</span><b>${money(sub)} ${STORE.currency}</b></div>
    <div class="sum-row"><span>التوصيل</span><b>${shipping === 0 ? 'مجاني' : money(shipping) + ' ' + STORE.currency}</b></div>
    ${remain > 0 ? `<div class="free-ship">${icon('truck')} أضف بـ ${money(remain)} ${STORE.currency} أكثر وتوصيلك مجاني</div>` : `<div class="free-ship">${icon('check')} توصيل مجاني — طلبك فوق ${money(STORE.freeDeliveryOver)} ${STORE.currency}</div>`}
    <div class="sum-row total"><span>الإجمالي</span><b>${money(sub + shipping)} ${STORE.currency}</b></div>
    <a href="#checkout" class="btn btn-gold btn-block">${icon('card')} إتمام الطلب</a>
    <p class="mini-note">الدفع عند الاستلام · توصيل داخل جدة<br>سيتم تأكيد الطلب هاتفياً قبل الشحن</p>
    <div class="trust-row">
      <div class="t">${icon('shield')} جودة مضمونة</div>
      <div class="t">${icon('truck')} توصيل سريع</div>
      <div class="t">${icon('phone')} دعم مباشر</div>
    </div>
  </div>`;
}

function renderCartPage() {
  const page = $('#cart-page');
  if (!page) return;
  const prev = {};
  page.querySelectorAll('#checkout-form [name]').forEach(el => {
    if (el.type === 'radio') { if (el.checked) prev[el.name] = el.value; }
    else prev[el.name] = el.value;
  });
  initCart();
  Object.entries(prev).forEach(([name, val]) => {
    const el = page.querySelector(`#checkout-form [name="${name}"]`);
    if (!el) return;
    if (el.type === 'radio') {
      const r = page.querySelector(`#checkout-form [name="${name}"][value="${val}"]`);
      if (r) r.checked = true;
    } else el.value = val;
  });
}

function initCart() {
  const qs = new URLSearchParams(location.search);
  const page = $('#cart-page');
  if (qs.get('success')) {
    document.querySelector('.page-head')?.remove();
    renderSuccess(qs.get('success'));
    return;
  }
  if (!cart.length) {
    page.innerHTML = `<div class="empty-state" style="margin-block:20px 60px">${icon('bag')}<h3>سلتك فاضية</h3><p>ما أضفت شي بعد. تعال شف أقسام الباشوات والأسعار اللي تستاهل.</p><a href="shop.html" class="btn btn-primary btn-sm">${icon('bag')} ابدأ التسوّق</a></div>`;
    return;
  }
  page.innerHTML = `<div class="cart-layout">
    <div>
      <div class="cart-list">
        <div class="cart-head"><h2>سلتك (${cartQty()})</h2><a href="shop.html" class="small" style="color:var(--red)">+ أضف منتجات</a></div>
        ${cart.map(cartLineHTML).join('')}
      </div>
      <div style="margin-top:14px;font-size:11.5px;color:var(--muted);display:flex;gap:8px;align-items:center">${icon('info','i-sm')} الأسعار تشمل ما هو معروض في المتجر الإلكتروني، وقد تختلف داخل الفرع.</div>
    </div>
    ${orderSummaryHTML()}
  </div>

  <section id="checkout" class="checkout-page" style="padding-top:20px">
    <div class="checkout-grid">
      <form class="form-card" id="checkout-form" novalidate>
        <h2>بيانات التوصيل</h2>
        <p class="sub">نحتاج بياناتك عشان نوصل الطلب ونأكده معك.</p>
        <div class="form-grid">
          <div class="field"><label for="f-name">الاسم الكامل <span>*</span></label><input class="input" id="f-name" name="name" autocomplete="name" placeholder="مثال: عبدالله أحمد"><small class="err">اكتب اسمك الكامل</small></div>
          <div class="field"><label for="f-phone">رقم الجوال <span>*</span></label><input class="input" id="f-phone" name="phone" inputmode="tel" autocomplete="tel" placeholder="05xxxxxxxx"><small class="err">رقم جوال سعودي صحيح (يبدأ بـ 05)</small></div>
          <div class="field"><label for="f-city">المدينة</label><input class="input" id="f-city" name="city" value="جدة" autocomplete="address-level2"></div>
          <div class="field"><label for="f-district">الحي <span>*</span></label><input class="input" id="f-district" name="district" placeholder="مثال: الفيصلية"><small class="err">اكتب اسم الحي</small></div>
          <div class="field full"><label for="f-address">العنوان بالتفصيل <span>*</span></label><input class="input" id="f-address" name="address" placeholder="شارع، رقم المبنى، علامة مميزة" autocomplete="street-address"><small class="err">اكتب عنواناً واضحاً</small></div>
          <div class="field full"><label for="f-notes">ملاحظات (اختياري)</label><textarea class="input" id="f-notes" name="notes" placeholder="مثال: الاتصال قبل الوصول، أو وقت مناسب للتوصيل"></textarea></div>
          <div class="field full">
            <label>طريقة الدفع</label>
            <div class="pay-opts">
              <label class="pay-opt"><input type="radio" name="payment" value="cod" checked> <span>الدفع عند الاستلام<small>ادفع كاش أو شبكة للمندوب</small></span></label>
              <label class="pay-opt"><input type="radio" name="payment" value="transfer"> <span>تحويل بنكي<small>نرسل لك بيانات التحويل بعد تأكيد الطلب</small></span></label>
            </div>
          </div>
        </div>
        <button class="btn btn-primary btn-block" type="submit" style="margin-top:20px">${icon('check')} تأكيد الطلب — <span id="form-total">${money(cartSubtotal() + (cartSubtotal() >= STORE.freeDeliveryOver ? 0 : STORE.deliveryFee))} ${STORE.currency}</span></button>
        ${!STORE.whatsapp ? `<div class="demo-note">${icon('info')} <span>نسخة جاهزة للربط: الطلب يُحفظ في هذا المتصفح. أضف رقم واتساب المتجر في <code>data.js</code> ليتحوّل الطلب تلقائياً إلى رسالة واتساب.</span></div>` : ''}
      </form>
      <div class="order-summary">
        <h3>طلبك</h3>
        <div class="os-items">${cart.map(i => { const p = byId(i.id); return `<div class="os-item"><img src="assets/img/products/${p.img}" alt="${esc(p.name)}"><div class="n">${esc(p.name)}<div class="q">الكمية: ${i.qty}</div></div><span class="p">${money(p.price * i.qty)}</span></div>`; }).join('')}</div>
        <div class="os-row"><span>المجموع</span><span>${money(cartSubtotal())} ${STORE.currency}</span></div>
        <div class="os-row"><span>التوصيل</span><span>${cartSubtotal() >= STORE.freeDeliveryOver ? 'مجاني' : money(STORE.deliveryFee) + ' ' + STORE.currency}</span></div>
        <div class="os-row total"><span>الإجمالي</span><b>${money(cartSubtotal() + (cartSubtotal() >= STORE.freeDeliveryOver ? 0 : STORE.deliveryFee))} ${STORE.currency}</b></div>
      </div>
    </div>
  </section>`;

  $('#checkout-form').addEventListener('submit', submitOrder);
}

function submitOrder(e) {
  e.preventDefault();
  const f = e.currentTarget;
  const data = Object.fromEntries(new FormData(f).entries());
  let ok = true;
  const require = (name, test) => {
    const input = f.elements[name];
    const field = input.closest('.field');
    const valid = test(input.value.trim());
    field.classList.toggle('has-err', !valid);
    input.classList.toggle('invalid', !valid);
    if (!valid) ok = false;
  };
  require('name', v => v.length >= 3);
  require('phone', v => /^(?:\+?966|0)?5\d{8}$/.test(v.replace(/[\s-]/g, '')));
  require('district', v => v.length >= 2);
  require('address', v => v.length >= 5);
  if (!ok) { f.querySelector('.has-err .input')?.focus(); return; }

  const no = 'BSH-' + String(Date.now()).slice(-6);
  const subtotal = cartSubtotal();
  const shipping = subtotal >= STORE.freeDeliveryOver ? 0 : STORE.deliveryFee;
  const order = {
    no, date: new Date().toISOString(), customer: data,
    payment: data.payment === 'cod' ? 'الدفع عند الاستلام' : 'تحويل بنكي',
    items: cart.map(i => ({ id: i.id, name: byId(i.id).name, qty: i.qty, price: byId(i.id).price })),
    subtotal, shipping, total: subtotal + shipping,
  };
  const orders = JSON.parse(localStorage.getItem('bashawat_orders') || '[]');
  orders.unshift(order);
  localStorage.setItem('bashawat_orders', JSON.stringify(orders.slice(0, 30)));
  sessionStorage.setItem('bashawat_last_order', JSON.stringify(order));

  if (STORE.whatsapp) {
    const lines = order.items.map(i => `• ${i.name} × ${i.qty} = ${money(i.price * i.qty)} ${STORE.currency}`).join('\n');
    const msg = `طلب جديد من موقع الباشوات\nرقم الطلب: ${no}\n\n${lines}\n\nالمجموع: ${money(subtotal)} ${STORE.currency}\nالتوصيل: ${shipping ? money(shipping) + ' ' + STORE.currency : 'مجاني'}\nالإجمالي: ${money(order.total)} ${STORE.currency}\n\nالاسم: ${data.name}\nالجوال: ${data.phone}\nالعنوان: ${data.city}، ${data.district}، ${data.address}\nالدفع: ${order.payment}${data.notes ? '\nملاحظات: ' + data.notes : ''}`;
    window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  }

  cart = [];
  saveCart();
  location.href = 'cart.html?success=' + no;
}

function renderSuccess(no) {
  const order = JSON.parse(sessionStorage.getItem('bashawat_last_order') || 'null');
  const page = $('#cart-page');
  const items = order?.items?.length || 0;
  page.innerHTML = `<div class="order-success">
    <div class="success-mark">${icon('check')}</div>
    <h1>تم استلام طلبك بنجاح</h1>
    <p>شكراً لثقتك بالباشوات${order?.customer?.name ? '، ' + esc(order.customer.name.split(' ')[0]) : ''}. راح نتواصل معك على الجوال لتأكيد الطلب وموعد التوصيل.</p>
    <div class="order-num">${icon('box')} رقم الطلب <b>${esc(no)}</b></div>
    <div class="os-row" style="max-width:340px;margin:0 auto 6px"><span>عدد المنتجات</span><span>${items}</span></div>
    <div class="os-row" style="max-width:340px;margin:0 auto"><span>الإجمالي</span><span>${order ? money(order.total) + ' ' + STORE.currency : '—'}</span></div>
    <div class="success-actions">
      <a href="shop.html" class="btn btn-primary">${icon('bag')} كمّل التسوّق</a>
      <a href="tel:+966${STORE.phone.replace(/^0/, '')}" class="btn btn-ghost">${icon('phone')} اتصل بالمتجر</a>
    </div>
    <p class="small muted" style="margin-top:26px">${!STORE.whatsapp ? 'الطلب محفوظ محلياً لحين ربط نظام الطلبات.' : ''}</p>
  </div>`;
  paintOpenStatus();
}
