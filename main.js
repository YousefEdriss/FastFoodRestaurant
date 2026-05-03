/* ── CART STATE ── */
let cart = JSON.parse(localStorage.getItem('dc_cart') || '[]');

function saveCart() { localStorage.setItem('dc_cart', JSON.stringify(cart)); }

function updateBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(b => {
    b.textContent = total;
    b.dataset.count = total;
    if (total > 0) b.removeAttribute('style');
    else b.style.display = 'none';
  });
}

function addToCart(name, price, img, qty) {
  const existing = cart.find(i => i.name === name);
  if (existing) existing.qty += qty;
  else cart.push({ name, price, img, qty });
  saveCart();
  updateBadge();
  bumpBadge();
  showToast(`${name} added to cart!`);
  renderCartItems();
}

function removeFromCart(name) {
  cart = cart.filter(i => i.name !== name);
  saveCart();
  updateBadge();
  renderCartItems();
}

function bumpBadge() {
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(b => { b.classList.add('bump'); setTimeout(() => b.classList.remove('bump'), 300); });
}

function renderCartItems() {
  const list = document.getElementById('cartItemsList');
  const total = document.getElementById('cartTotal');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <span>Your cart is empty</span>
      </div>`;
  } else {
    list.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="this.style.background='#2a2a2a';this.removeAttribute('src')">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${(item.price * item.qty).toLocaleString()} EGP</div>
          <div class="cart-item-qty">Qty: ${item.qty}</div>
        </div>
        <button class="cart-rm" onclick="removeFromCart('${item.name.replace(/'/g,"\\'")}')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
        </button>
      </div>`).join('');
  }

  if (total) {
    const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
    total.textContent = sum.toLocaleString() + ' EGP';
  }
}

/* ── CART DRAWER ── */
function openCart() {
  document.getElementById('cartOverlay')?.classList.add('open');
  document.getElementById('cartDrawer')?.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartOverlay')?.classList.remove('open');
  document.getElementById('cartDrawer')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── TOAST ── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('.toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ── MENU TABS ── */
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.menu-card[data-cat]');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.tab;
      cards.forEach(c => {
        if (cat === 'all' || c.dataset.cat === cat) c.classList.remove('hidden');
        else c.classList.add('hidden');
      });
    });
  });
}

/* ── QUANTITY SELECTORS ── */
function initQty() {
  document.querySelectorAll('.card-qty').forEach(wrap => {
    const minus = wrap.querySelector('.qty-minus');
    const plus = wrap.querySelector('.qty-plus');
    const num = wrap.querySelector('.qty-num');
    minus?.addEventListener('click', () => {
      const v = parseInt(num.textContent);
      if (v > 1) num.textContent = v - 1;
    });
    plus?.addEventListener('click', () => {
      const v = parseInt(num.textContent);
      num.textContent = v + 1;
    });
  });
}

/* ── ADD TO CART BUTTONS ── */
function initAddButtons() {
  document.querySelectorAll('.card-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.menu-card');
      const name = card.querySelector('.card-name').textContent;
      const priceStr = card.querySelector('.card-price').firstChild.textContent.trim();
      const price = parseInt(priceStr.replace(/\D/g, ''));
      const img = card.querySelector('.card-img')?.src || '';
      const qty = parseInt(card.querySelector('.qty-num')?.textContent || '1');
      addToCart(name, price, img, qty);
    });
  });
}

/* ── HERO SLIDER ── */
const heroSlides = [
  {
    tag: '🔥 Now Serving',
    title: 'Crispy<br><span class="red">Fried Chicken</span>',
    desc: 'Golden, crunchy perfection — seasoned to the bone. Our signature recipe that keeps Sheikh Zayed coming back for more.',
    img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=80',
    badge1: 'NEW', badge2: '🔥 HOT'
  },
  {
    tag: '⭐ Fan Favourite',
    title: 'Loaded<br><span class="red">Fries</span>',
    desc: 'Thick-cut fries piled high with melted cheese, jalapeños, and our secret sauce. The ultimate comfort snack.',
    img: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=80',
    badge1: 'BESTSELLER', badge2: ''
  },
  {
    tag: '🍗 Signature',
    title: 'Chic<br><span class="red">Sandwich</span>',
    desc: 'Crispy chicken fillet on a toasted brioche bun with fresh lettuce, pickles, and our signature chic sauce.',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
    badge1: 'NEW', badge2: ''
  },
  {
    tag: '🌶️ Spicy Pick',
    title: 'Buffalo<br><span class="red">Wings</span>',
    desc: 'Six crispy wings tossed in our house-made buffalo sauce. The heat is real — dare to order them inferno style.',
    img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=900&q=80',
    badge1: 'HOT', badge2: ''
  }
];

let currentSlide = 0;
let slideTimer;

function setSlide(idx) {
  const s = heroSlides[idx];
  const tagEl = document.getElementById('heroTag');
  const titleEl = document.getElementById('heroTitle');
  const descEl = document.getElementById('heroDesc');
  const imgEl = document.getElementById('heroImg');
  const badge1El = document.getElementById('heroBadge1');
  const countEl = document.getElementById('slideNum');
  if (!tagEl) return;

  tagEl.textContent = s.tag;
  titleEl.innerHTML = s.title;
  descEl.textContent = s.desc;
  imgEl.src = s.img;
  if (badge1El) { badge1El.textContent = s.badge1; badge1El.style.display = s.badge1 ? '' : 'none'; }
  if (countEl) countEl.innerHTML = `<em>0${idx + 1}</em> / 0${heroSlides.length}`;
}

function nextSlide() { currentSlide = (currentSlide + 1) % heroSlides.length; setSlide(currentSlide); }
function prevSlide() { currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length; setSlide(currentSlide); }

function initSlider() {
  const nextBtn = document.getElementById('slideNext');
  const prevBtn = document.getElementById('slidePrev');
  if (!nextBtn) return;
  nextBtn.addEventListener('click', () => { nextSlide(); resetSlideTimer(); });
  prevBtn.addEventListener('click', () => { prevSlide(); resetSlideTimer(); });
  setSlide(0);
  resetSlideTimer();
}

function resetSlideTimer() { clearInterval(slideTimer); slideTimer = setInterval(nextSlide, 5000); }

/* ── PARTICLES ── */
function initParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;
  const colors = ['#e83c2e', '#ff6b35', '#f5a623', '#ff4444'];
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 5 + 2;
    const tx = (Math.random() - 0.5) * 300;
    const ty = -(Math.random() * 400 + 100);
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      bottom:${Math.random() * 30}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      --tx:${tx}px; --ty:${ty}px;
      --dur:${Math.random() * 4 + 3}s;
      --delay:${Math.random() * 5}s;
      filter: blur(${Math.random() > 0.5 ? 1 : 0}px);
    `;
    container.appendChild(p);
  }
}

/* ── NAV SCROLL ── */
function initNav() {
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 30);
  });

  // Hamburger
  const ham = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  ham?.addEventListener('click', () => {
    const open = links?.style.display === 'flex';
    if (links) {
      links.style.display = open ? '' : 'flex';
      links.style.flexDirection = 'column';
      links.style.position = 'fixed';
      links.style.top = '72px';
      links.style.left = '0';
      links.style.right = '0';
      links.style.background = 'rgba(12,12,12,0.98)';
      links.style.padding = '20px 24px 28px';
      links.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
      links.style.zIndex = '999';
      if (open) {
        links.style.display = 'none';
        links.style.flexDirection = '';
        links.style.position = '';
      }
    }
  });
}

/* ── STAR PICKER ── */
function initStarPicker() {
  const picker = document.querySelector('.star-picker');
  if (!picker) return;
  const stars = picker.querySelectorAll('button');
  stars.forEach((btn, i) => {
    btn.addEventListener('mouseenter', () => {
      stars.forEach((s, j) => s.classList.toggle('lit', j <= i));
    });
    btn.addEventListener('click', () => {
      picker.dataset.rating = i + 1;
      stars.forEach((s, j) => s.classList.toggle('lit', j <= i));
    });
  });
  picker.addEventListener('mouseleave', () => {
    const r = parseInt(picker.dataset.rating || 0);
    stars.forEach((s, j) => s.classList.toggle('lit', j < r));
  });
}

/* ── FORMS ── */
function initForms() {
  document.querySelectorAll('form[data-submit]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const msg = form.dataset.submit || 'Message sent!';
      showToast('✅ ' + msg);
      form.reset();
      const stars = form.querySelectorAll('.star-picker button');
      stars.forEach(s => s.classList.remove('lit'));
    });
  });
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const els = document.querySelectorAll('.menu-card, .review-card, .value-card, .info-card, .team-card');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(24px)'; el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s'; io.observe(el); });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  updateBadge();
  renderCartItems();
  initNav();
  initTabs();
  initQty();
  initAddButtons();
  initSlider();
  initParticles();
  initStarPicker();
  initForms();
  setTimeout(initReveal, 100);

  document.querySelectorAll('.nav-cart-btn').forEach(b => b.addEventListener('click', openCart));
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCart);
});
