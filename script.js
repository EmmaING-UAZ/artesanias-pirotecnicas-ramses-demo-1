'use strict';

/* 1. CONFIGURACIÓN CENTRAL DEL NEGOCIO (EDITA SOLO ESTOS DATOS AL CLONAR) */
const STORE = {
  name: 'Artesanías Pirotécnicas RAMSES',
  whatsapp: '525546134206',
  address: 'Local 260 y Local 285',
  hours: 'Lun–Dom 9:00–20:00',
  rating: '4.9',
  reviews: '128',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Mercado+de+Pirotecnia+San+Pablito&output=embed',
  mapsLink: 'https://maps.google.com/?q=Artesanias+Pirotecnicas+Ramses',
  currency: 'MXN'
};

/* 2. CATÁLOGO DE PRODUCTOS (REEMPLAZA ./img/*.svg POR .webp REALES 800x600) */
const PRODUCTS = [
  { id: 'prod-01', name: 'Luces de Estrellas El Universo', category: 'Juguetería Infantil', badge: 'Infantil · Luz', shots: 'Luz brillante', pricePiece: 130, pricePack: 1150, packLabel: 'Paquete c/10', image: './img/prod-01.webp', alt: 'Luces de Estrellas El Universo', inStock: true },
  { id: 'prod-02', name: 'Rosa de Colores', category: 'Juguetería Infantil', badge: 'Efecto Tierra', shots: 'Giro multicolor', pricePiece: 90, pricePack: 810, packLabel: 'Paquete c/10', image: './img/prod-02.webp', alt: 'Rosa de Colores pirotecnia de piso', inStock: true },
  { id: 'prod-03', name: 'Volcanes Metálicos', category: 'Solo Luz', badge: 'Solo Luz', shots: 'Fuente chispas', pricePiece: 90, pricePack: 810, packLabel: 'Bolsa surtida', image: './img/prod-03.webp', alt: 'Volcanes Metálicos surtidos', inStock: true },
  { id: 'prod-04', name: 'Conos de Colores', category: 'Solo Luz', badge: 'Solo Luz', shots: 'Fuente 30s', pricePiece: 90, pricePack: 810, packLabel: 'Bolsa surtida', image: './img/prod-04.webp', alt: 'Conos de Colores pirotécnicos', inStock: true },
  { id: 'prod-05', name: 'Varitas Loco Loco', category: 'Juguetería Infantil', badge: 'Infantil · Luz', shots: 'Chispas color', pricePiece: 80, pricePack: 720, packLabel: 'Paquete c/20', image: './img/prod-05.webp', alt: 'Varitas de colores Loco Loco', inStock: true },
  { id: 'prod-06', name: 'Paquete de Silbadores', category: 'Trueno', badge: 'Silbido', shots: 'Alcance alto', pricePiece: 60, pricePack: 540, packLabel: 'Paquete', image: './img/prod-06.webp', alt: 'Paquete de cohetes silbadores', inStock: true },
  { id: 'prod-07', name: 'Batería de Candelas Multicolor', category: 'Baterías / Cakes', badge: 'Multicolor', shots: 'Varios tiros', pricePiece: 110, pricePack: 990, packLabel: 'Paquete', image: './img/prod-07.webp', alt: 'Batería de candelas multicolor', inStock: true },
  { id: 'prod-08', name: 'Trabukos Jumbo', category: 'Baterías / Cakes', badge: 'Alto Impacto', shots: 'Silbido + Cracker', pricePiece: 80, pricePack: 720, packLabel: 'Caja', image: './img/prod-08.webp', alt: 'Trabukos Jumbo efecto silbato y cracker', inStock: true },
  { id: 'prod-09', name: 'Billete Pirotécnico 500', category: 'Juguetería Infantil', badge: 'Novedad', shots: 'Efecto sorpresa', pricePiece: 40, pricePack: 360, packLabel: 'Paquete c/10', image: './img/prod-09.webp', alt: 'Billete Pirotécnico 500', inStock: true },
  { id: 'prod-10', name: 'Trabuco Marvin', category: 'Baterías / Cakes', badge: 'Aéreo', shots: 'Tiros de color', pricePiece: 35, pricePack: 315, packLabel: 'Caja', image: './img/prod-10.webp', alt: 'Trabuco Marvin pirotecnia', inStock: true }
];

/* 3. PAQUETES ARMADOS (COMBOS DE 1 CLIC) */
const COMBOS = [
  {
    id: 'combo-familiar',
    name: 'Pack Familiar',
    subtitle: 'Ideal para convivir en patio o reunión pequeña',
    badge: 'Solo Luz e Infantil',
    price: 390,
    featured: false,
    itemsList: ['2 paquetes de Chispitas Luz de Bengala', '2 Volcancitos Arcoíris Mini', '1 Fuente Cascada Dorada', '2 Candelas Romanas 10 Perlas']
  },
  {
    id: 'combo-posada',
    name: 'Pack Posada',
    subtitle: 'El equilibrio perfecto entre luz, color y espectáculo aéreo',
    badge: 'Más Vendido',
    price: 780,
    featured: true,
    itemsList: ['1 Batería Chispa Nocturna 16 Tiros', '2 Conos Destello Plateado XL', '1 Paquete de Cebollitas Tronadoras', '3 Candelas Romanas 10 Perlas']
  },
  {
    id: 'combo-fiesta-grande',
    name: 'Pack Fiesta Grande',
    subtitle: 'Cierre de alto impacto para celebraciones y año nuevo',
    badge: 'Show Completo',
    price: 1450,
    featured: false,
    itemsList: ['1 Gran Final Dorado 49 Tiros', '1 Cake Crisantemo Real 25 Tiros', '2 Fuentes Cascada Dorada', '1 Pack de Juguetería Infantil mixta']
  }
];

/* 4. ESTADO GLOBAL Y REFERENCIAS DOM */
const CART_KEY = 'chispa_cart_v1';
const DELIVERY_KEY = 'chispa_delivery_v1';
const $ = (id) => document.getElementById(id);

const getStore = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
};
const setStore = (key, val) => {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* noop */ }
};

const state = {
  category: 'Todos',
  query: '',
  modes: {},
  cart: Array.isArray(getStore(CART_KEY, [])) ? getStore(CART_KEY, []) : [],
  deliveryMethod: getStore(DELIVERY_KEY, 'Recoger en local'),
  lastFocused: null
};

const dom = {
  announcer: $('sr-announcer'),
  headerSearch: $('header-search'),
  catalogSearch: $('catalog-search'),
  categoryPills: $('category-pills'),
  catalogSection: $('catalogo'),
  productGrid: $('product-grid'),
  catalogCount: $('catalog-count'),
  catalogEmpty: $('catalog-empty'),
  resetFiltersBtn: $('reset-filters-btn'),
  combosGrid: $('combos-grid'),
  openCartBtn: $('open-cart-btn'),
  closeCartBtn: $('close-cart-btn'),
  clearCartBtn: $('clear-cart-btn'),
  cartOverlay: $('cart-overlay'),
  cartDrawer: $('cart-drawer'),
  cartItemsList: $('cart-items-list'),
  cartEmpty: $('cart-empty'),
  cartFooter: $('cart-drawer-footer'),
  cartDrawerCount: $('cart-drawer-count'),
  cartTotalAmount: $('cart-total-amount'),
  cartWhatsappBtn: $('cart-whatsapp-btn'),
  cartBrowseLink: $('cart-browse-link'),
  headerCartCount: $('header-cart-count'),
  mobileCartBar: $('mobile-cart-bar'),
  mobileCartSummary: $('mobile-cart-summary'),
  eventForm: $('event-quote-form'),
  eventError: $('event-form-error'),
  eventResult: $('event-quote-result'),
  eventWaLink: $('event-wa-link'),
  mapContainer: $('map-container'),
  loadMapBtn: $('load-map-btn')
};

/* 5. UTILIDADES */
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => `$${Number(n).toLocaleString('es-MX')} ${STORE.currency}`;
const waUrl = (msg) => {
  const raw = String(STORE.whatsapp || '').trim();
  const phone = /^\{\{.*\}\}$/.test(raw) ? raw : raw.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
};
const announce = (txt) => {
  if (!dom.announcer) return;
  dom.announcer.textContent = '';
  requestAnimationFrame(() => { dom.announcer.textContent = txt; });
};

/* 6. INYECCIÓN DE DATOS DESDE `STORE` */
function hydrateStore() {
  const map = {
    '[data-store-name]': STORE.name,
    '[data-store-hours]': STORE.hours,
    '[data-store-rating]': STORE.rating,
    '[data-store-reviews]': STORE.reviews,
    '[data-store-address-street], [data-store-address-short]': STORE.address
  };
  Object.entries(map).forEach(([sel, val]) => {
    document.querySelectorAll(sel).forEach((el) => { el.textContent = val; });
  });
  const mapsLink = $('maps-external-link');
  if (mapsLink) mapsLink.href = STORE.mapsLink;
  const year = $('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* 7. CATÁLOGO Y FILTROS SINCRONIZADOS */
function renderProducts() {
  const q = state.query.trim().toLowerCase();
  const items = PRODUCTS.filter((p) => {
    if (state.category !== 'Todos' && p.category !== state.category) return false;
    return !q || `${p.name} ${p.category} ${p.badge} ${p.shots}`.toLowerCase().includes(q);
  });

  dom.catalogCount.textContent = `${items.length} ${items.length === 1 ? 'producto' : 'productos'}`;
  dom.catalogEmpty.hidden = items.length > 0;
  if (!items.length) { dom.productGrid.innerHTML = ''; return; }

  dom.productGrid.innerHTML = items.map((p) => {
    const mode = state.modes[p.id] === 'pack' && p.pricePack ? 'pack' : 'piece';
    const price = mode === 'pack' ? p.pricePack : p.pricePiece;
    const unit = mode === 'pack' ? p.packLabel : 'Por pieza';
    const off = p.inStock ? '' : 'disabled';
    return `<article class="product-card" data-product-id="${esc(p.id)}">
      <div class="product-media">
        <img src="${esc(p.image)}" alt="${esc(p.alt)}" width="800" height="600" loading="lazy" decoding="async" />
        <span class="tech-badge">${esc(p.badge)}</span>
        ${p.inStock ? '' : '<span class="stock-badge">Agotado</span>'}
      </div>
      <div class="product-body">
        <div>
          <div class="product-cat">${esc(p.category)} · ${esc(p.shots)}</div>
          <h3 class="product-title">${esc(p.name)}</h3>
        </div>
        <div class="presentation-toggle" role="group" aria-label="Presentación de ${esc(p.name)}">
          <button type="button" class="toggle-btn ${mode === 'piece' ? 'is-selected' : ''}" data-action="mode" data-mode="piece" data-id="${esc(p.id)}" aria-pressed="${mode === 'piece'}" ${off}>Pieza</button>
          <button type="button" class="toggle-btn ${mode === 'pack' ? 'is-selected' : ''}" data-action="mode" data-mode="pack" data-id="${esc(p.id)}" aria-pressed="${mode === 'pack'}" ${p.inStock && p.pricePack ? '' : 'disabled'}>Paquete</button>
        </div>
        <div class="product-footer">
          <div class="price-block">
            <span class="price-amount" data-price-display>${money(price)}</span>
            <span class="price-unit" data-unit-display>${esc(unit)}</span>
          </div>
          <button type="button" class="add-btn" data-action="add-product" data-id="${esc(p.id)}" aria-label="Agregar ${esc(p.name)} al carrito" ${off}>${p.inStock ? '+ Agregar' : 'Agotado'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function scrollToCatalogIfNeeded() {
  if (!dom.catalogSection || dom.catalogSection.getBoundingClientRect().top >= 0) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  dom.catalogSection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function setSearchQuery(value, fromHeader) {
  state.query = value;
  if (dom.headerSearch && dom.headerSearch.value !== value) dom.headerSearch.value = value;
  if (dom.catalogSearch && dom.catalogSearch.value !== value) dom.catalogSearch.value = value;
  renderProducts();
  if (fromHeader && value.trim()) scrollToCatalogIfNeeded();
}

function setCategory(cat) {
  state.category = cat;
  dom.categoryPills.querySelectorAll('.filter-pill').forEach((pill) => {
    const active = pill.dataset.category === cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', String(active));
  });
  renderProducts();
  scrollToCatalogIfNeeded();
}

/* 8. RENDERIZADO DE COMBOS */
function renderCombos() {
  dom.combosGrid.innerHTML = COMBOS.map((c) => `
    <article class="combo-card ${c.featured ? 'combo-card--featured' : ''}">
      <div class="combo-top"><span class="combo-badge">${esc(c.badge)}</span></div>
      <div>
        <h3 class="combo-title">${esc(c.name)}</h3>
        <p class="combo-subtitle">${esc(c.subtitle)}</p>
      </div>
      <ul class="combo-items">${c.itemsList.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>
      <div class="combo-footer">
        <span class="combo-price">${money(c.price)}</span>
        <button type="button" class="btn btn-primary btn-full" data-action="add-combo" data-id="${esc(c.id)}">Agregar combo al carrito</button>
      </div>
    </article>`).join('');
}

/* 9. CARRITO, LOCALSTORAGE Y WHATSAPP */
function addToCart(entry) {
  const existing = state.cart.find((i) => i.key === entry.key);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...entry, qty: 1 });
  setStore(CART_KEY, state.cart);
  renderCart();
  if (dom.headerCartCount) {
    dom.headerCartCount.classList.remove('is-popping');
    void dom.headerCartCount.offsetWidth;
    dom.headerCartCount.classList.add('is-popping');
  }
  announce(`Agregado al carrito: ${entry.name} (${entry.presentationLabel})`);
}

function flashBtn(btn, defaultLabel) {
  btn.dataset.origText = btn.dataset.origText || defaultLabel;
  btn.textContent = '✓ Agregado';
  btn.classList.add('is-added');
  clearTimeout(btn._t);
  btn._t = setTimeout(() => {
    btn.textContent = btn.dataset.origText;
    btn.classList.remove('is-added');
  }, 1200);
}

function renderCart() {
  const qtyTotal = state.cart.reduce((s, i) => s + i.qty, 0);
  const amountTotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const has = qtyTotal > 0;

  dom.headerCartCount.textContent = String(qtyTotal);
  dom.cartDrawerCount.textContent = `${qtyTotal} ${qtyTotal === 1 ? 'artículo' : 'artículos'}`;
  dom.cartTotalAmount.textContent = money(amountTotal);
  dom.cartEmpty.hidden = has;
  dom.cartFooter.hidden = !has;
  dom.clearCartBtn.hidden = !has;
  dom.mobileCartBar.hidden = !has;
  document.body.classList.toggle('has-mobile-cart-bar', has);

  if (has) {
    dom.mobileCartSummary.textContent = `Ver carrito (${qtyTotal}) — ${money(amountTotal)}`;
    const lines = [
      `Hola *${STORE.name}*, quiero realizar este pedido:`,
      '',
      ...state.cart.map((i) => `• ${i.qty}x ${i.name} (${i.presentationLabel}) — ${money(i.unitPrice * i.qty)}`),
      '',
      `*Total estimado:* ${money(amountTotal)}`,
      `*Entrega:* ${state.deliveryMethod}`,
      '',
      '¿Me confirman disponibilidad y horario?'
    ];
    dom.cartWhatsappBtn.href = waUrl(lines.join('\n'));
  } else {
    dom.cartWhatsappBtn.href = '#';
  }

  dom.cartItemsList.innerHTML = state.cart.map((i) => `
    <li class="cart-item" data-cart-key="${esc(i.key)}">
      <div class="cart-item-top">
        <div>
          <h3 class="cart-item-name">${esc(i.name)}</h3>
          <div class="cart-item-meta">${esc(i.presentationLabel)} · ${money(i.unitPrice)} c/u</div>
        </div>
        <button type="button" class="cart-remove-btn" data-action="remove-item" data-key="${esc(i.key)}" aria-label="Eliminar ${esc(i.name)}">Eliminar</button>
      </div>
      <div class="cart-item-bottom">
        <div class="qty-control">
          <button type="button" class="qty-btn" data-action="qty-dec" data-key="${esc(i.key)}" aria-label="Disminuir cantidad de ${esc(i.name)}">−</button>
          <span class="qty-value">${i.qty}</span>
          <button type="button" class="qty-btn" data-action="qty-inc" data-key="${esc(i.key)}" aria-label="Aumentar cantidad de ${esc(i.name)}">+</button>
        </div>
        <span class="cart-item-subtotal">${money(i.unitPrice * i.qty)}</span>
      </div>
    </li>`).join('');

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.checked = r.value === state.deliveryMethod;
  });
}

function toggleDrawer(open) {
  if (open) {
    state.lastFocused = document.activeElement;
    dom.cartOverlay.hidden = false;
    dom.cartDrawer.classList.add('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    dom.openCartBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    dom.closeCartBtn.focus();
  } else {
    dom.cartDrawer.classList.remove('is-open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    dom.openCartBtn.setAttribute('aria-expanded', 'false');
    dom.cartOverlay.hidden = true;
    document.body.style.overflow = '';
    if (state.lastFocused?.focus) state.lastFocused.focus();
  }
}

/* 10. COTIZADOR DE EVENTOS Y MAPA DARK-MODE DIFERIDO */
function handleEventQuote(e) {
  e.preventDefault();
  const type = $('event-type').value.trim();
  const date = $('event-date').value.trim();
  const city = $('event-city').value.trim();
  const name = $('event-name').value.trim();

  if (!date || !city || !name) {
    dom.eventError.textContent = 'Completa fecha aproximada, ciudad/municipio y tu nombre para generar la cotización.';
    dom.eventError.hidden = false;
    return;
  }

  dom.eventError.hidden = true;
  const url = waUrl([
    `Hola *${STORE.name}*, solicito cotización de evento / espectáculo:`,
    `• *Tipo de evento:* ${type}`,
    `• *Fecha aproximada:* ${date}`,
    `• *Ciudad / Municipio:* ${city}`,
    `• *Contacto:* ${name}`
  ].join('\n'));

  dom.eventWaLink.href = url;
  dom.eventResult.hidden = false;
  announce('Cotización de evento lista para enviar por WhatsApp');
  window.open(url, '_blank', 'noopener,noreferrer');
}

function mountMap() {
  if (!dom.mapContainer || dom.mapContainer.dataset.loaded === 'true') return;
  dom.mapContainer.dataset.loaded = 'true';
  const iframe = document.createElement('iframe');
  iframe.className = 'map-iframe';
  iframe.title = `Mapa de ubicación de ${STORE.name}`;
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';

  if (/^https?:\/\//i.test(String(STORE.mapsEmbedUrl || '').trim())) {
    iframe.src = STORE.mapsEmbedUrl;
  } else {
    iframe.srcdoc = `<!DOCTYPE html><html lang="es"><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#e8eaed;color:#18181b;font-family:system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box;"><div><p style="margin:0 0 6px;font-weight:700;font-size:15px;">${esc(STORE.name)}</p><p style="margin:0;font-size:13px;color:#3f3f46;">${esc(STORE.address)}</p><p style="margin:10px 0 0;font-size:12px;color:#52525b;">Pega tu enlace Embed en MAPS_EMBED_URL</p></div></body></html>`;
  }
  dom.mapContainer.innerHTML = '';
  dom.mapContainer.appendChild(iframe);
}

/* 11. EVENTOS E INICIALIZACIÓN */
function bindEvents() {
  dom.headerSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, true));
  dom.catalogSearch?.addEventListener('input', (e) => setSearchQuery(e.target.value, false));
  dom.categoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (pill?.dataset.category) setCategory(pill.dataset.category);
  });
  dom.resetFiltersBtn?.addEventListener('click', () => { setSearchQuery('', false); setCategory('Todos'); });

  dom.productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id, mode } = btn.dataset;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;

    if (action === 'mode') {
      const activeMode = mode === 'pack' && product.pricePack ? 'pack' : 'piece';
      state.modes[id] = activeMode;
      const card = btn.closest('.product-card');
      card.querySelectorAll('.toggle-btn').forEach((t) => {
        const sel = t.dataset.mode === activeMode;
        t.classList.toggle('is-selected', sel);
        t.setAttribute('aria-pressed', String(sel));
      });
      card.querySelector('[data-price-display]').textContent = money(activeMode === 'pack' ? product.pricePack : product.pricePiece);
      card.querySelector('[data-unit-display]').textContent = activeMode === 'pack' ? product.packLabel : 'Por pieza';
    } else if (action === 'add-product' && product.inStock) {
      const activeMode = state.modes[id] === 'pack' && product.pricePack ? 'pack' : 'piece';
      addToCart({
        key: `${product.id}::${activeMode}`,
        id: product.id,
        name: product.name,
        presentation: activeMode,
        presentationLabel: activeMode === 'pack' ? product.packLabel : 'Pieza',
        unitPrice: activeMode === 'pack' ? product.pricePack : product.pricePiece
      });
      flashBtn(btn, '+ Agregar');
    }
  });

  dom.combosGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="add-combo"]');
    if (!btn) return;
    const combo = COMBOS.find((c) => c.id === btn.dataset.id);
    if (!combo) return;
    addToCart({ key: `${combo.id}::combo`, id: combo.id, name: combo.name, presentation: 'combo', presentationLabel: 'Paquete armado', unitPrice: combo.price });
    flashBtn(btn, 'Agregar combo al carrito');
  });

  dom.cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    if (action === 'qty-inc') state.cart[idx].qty += 1;
    else if (action === 'qty-dec') { if (--state.cart[idx].qty <= 0) state.cart.splice(idx, 1); }
    else if (action === 'remove-item') state.cart.splice(idx, 1);
    setStore(CART_KEY, state.cart);
    renderCart();
  });

  document.querySelectorAll('input[name="deliveryMethod"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      state.deliveryMethod = e.target.value;
      setStore(DELIVERY_KEY, state.deliveryMethod);
      renderCart();
    });
  });

  dom.openCartBtn.addEventListener('click', () => toggleDrawer(true));
  dom.mobileCartBar.addEventListener('click', () => toggleDrawer(true));
  dom.closeCartBtn.addEventListener('click', () => toggleDrawer(false));
  dom.cartOverlay.addEventListener('click', () => toggleDrawer(false));
  dom.cartBrowseLink?.addEventListener('click', () => toggleDrawer(false));
  dom.clearCartBtn.addEventListener('click', () => { state.cart = []; setStore(CART_KEY, []); renderCart(); announce('Carrito vaciado'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dom.cartDrawer.classList.contains('is-open')) toggleDrawer(false); });
  dom.eventForm?.addEventListener('submit', handleEventQuote);
  dom.loadMapBtn?.addEventListener('click', mountMap);

  if ('IntersectionObserver' in window && /^https?:\/\//i.test(String(STORE.mapsEmbedUrl || '').trim())) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { mountMap(); observer.disconnect(); }
    }, { rootMargin: '150px' });
    observer.observe(dom.mapContainer);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateStore();
  renderProducts();
  renderCombos();
  renderCart();
  bindEvents();
});
