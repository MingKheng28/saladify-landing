/* Saladify — interactions */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const money = n => '$' + n.toFixed(2);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Data ---------- */
  const MENU = [
    { id: 'grilled-chicken', name: 'Grilled Chicken Salad', cat: 'chicken', price: 13.95, kcal: 385, protein: 34,
      tag: 'High Protein', tagClass: '', img: 'assets/img/saladify-grilled-chicken.webp',
      desc: 'Grilled chicken breast, romaine, mixed greens, cherry tomatoes, cucumber, red onion, olive oil & lemon herb dressing.' },
    { id: 'rainbow-crunch', name: 'Rainbow Crunch', cat: 'plant', price: 12.45, kcal: 320, protein: 12,
      tag: 'Plant-Based', tagClass: 'tag-plant', img: 'assets/img/saladify-rainbow-crunch.webp',
      desc: 'Crisp carrots, bell peppers, sweet corn and fresh spinach tossed for a colorful, crunchy, zesty bowl.' },
    { id: 'spicy-southwest', name: 'Spicy Southwest', cat: 'chicken', price: 14.25, kcal: 410, protein: 36,
      tag: 'Spicy', tagClass: 'tag-spicy', img: 'assets/img/saladify-spicy-southwest.webp',
      desc: 'Grilled chicken, black beans, corn, avocado, jalapeño and cilantro with lime, smoked paprika and chili.' },
    { id: 'chicken-avocado', name: 'Chicken Avocado Salad', cat: 'chicken', price: 8.99, kcal: 420, protein: 35,
      tag: 'Best Value', tagClass: '', img: 'assets/img/saladify-chicken-avocado.webp',
      desc: 'Grilled chicken breast, ripe avocado, romaine, cherry tomatoes, cucumber and fresh herbs with lemon.' },
    { id: 'berry-spinach', name: 'Berry Spinach Delight', cat: 'plant', price: 6.22, kcal: 340, protein: 10,
      tag: 'Plant-Based', tagClass: 'tag-plant', img: 'assets/img/saladify-berry-spinach.webp',
      desc: 'Baby spinach, strawberries, blueberries, raspberries, feta and candied walnuts, balsamic vinaigrette.' },
    { id: 'classic-caesar', name: 'Classic Caesar Salad', cat: 'chicken', price: 11.95, kcal: 360, protein: 14,
      tag: 'Classic', tagClass: '', img: 'assets/img/saladify-classic-caesar.webp',
      desc: 'Crisp romaine, optional grilled chicken, Parmesan, sourdough croutons and creamy Caesar dressing.' },
    { id: 'buffalo-wrap', name: 'Buffalo Chicken Wrap', cat: 'wrap', price: 11.95, kcal: 450, protein: 32,
      tag: 'Wrap', tagClass: 'tag-wrap', img: 'assets/img/saladify-buffalo-wrap.webp',
      desc: 'Buffalo-tossed grilled chicken, romaine, carrots, tomatoes and cheddar in a soft whole wheat wrap.' },
  ];

  const REVIEWS = [
    { dish: 'Green Goddess Bowl', quote: 'Saladify has completely changed the way I eat. Their salads are filling, tasty and super convenient. I feel great knowing I\u2019m eating fresh, wholesome ingredients!', name: 'Michael Green', role: 'Product designer · Portland', color: '#C9E265' },
    { dish: 'Spicy Southwest', quote: 'The Southwest bowl is my Monday-to-Friday ritual. Real heat, real protein, and it actually keeps me full until dinner. Delivery has never once been late.', name: 'Amara Osei', role: 'Marathon runner', color: '#F2A93B' },
    { dish: 'Rainbow Crunch', quote: 'I ordered Rainbow Crunch for my kids expecting a battle. They fought over the last bite. Colorful, crunchy and somehow the easiest win of my week.', name: 'Lena Kowalski', role: 'Mom of two', color: '#F0937E' },
    { dish: 'Roasted Tomato Basil', quote: 'You can taste the difference when produce is picked the same morning. The roasted tomato basil bowl tastes like a garden, not a supply chain.', name: 'Diego Fuentes', role: 'Chef & food writer', color: '#E9A8C4' },
    { dish: 'Green Goddess Bowl', quote: 'As someone counting macros, having calories and protein printed on every bowl is a game changer. Finally, fast food I can trust with my training.', name: 'Priya Nair', role: 'Fitness coach', color: '#9FD0B0' },
  ];

  const ARTICLES = [
    {
      id: 'freshness', cat: 'Vegan Recipes', catClass: 'cat-vegan', date: 'January 31, 2026',
      title: 'Secret to a Perfect Salad: Freshness in Every Bite',
      img: 'assets/img/saladify-blog-freshness.webp',
      body: `
        <p>Great salad is not about a secret dressing — it is about timing. Leafy greens begin losing moisture and sweetness the moment they are cut, which is why we harvest at dawn and toss every bowl within hours, not days.</p>
        <h5>Start with the leaves</h5>
        <p>Look for leaves that snap, not bend. Romaine should stand up on its own; spinach should be glossy, never slimy. If a leaf wilts in your hand, it will wilt in your bowl.</p>
        <h5>Dress at the last second</h5>
        <p>Salt and acid pull water out of greens within minutes. Keep your dressing in a separate jar, pour it on right before eating, and toss gently from the bottom up — eight folds is plenty.</p>
        <ul>
          <li>Dry your greens thoroughly — water repels oil-based dressings.</li>
          <li>Season the vegetables, not just the dressing.</li>
          <li>Add crunch (seeds, walnuts, croutons) after dressing so it stays crisp.</li>
        </ul>
        <p>Freshness is a habit, not an ingredient. Build the habit and every bowl takes care of itself.</p>`
    },
    {
      id: 'summer', cat: 'Quick & Easy', catClass: 'cat-quick', date: 'January 14, 2026',
      title: 'Refreshing Summer Salads You Need to Try Right Now',
      img: 'assets/img/saladify-blog-summer.webp',
      body: `
        <p>When the temperature climbs, your bowl should do the cooling. The trick is water-rich produce paired with salt, acid and a little fat — the same logic behind a great gazpacho, in salad form.</p>
        <h5>Three combinations we love</h5>
        <ul>
          <li><strong>Watermelon + feta + mint.</strong> Sweet, salty, cold. Add lime juice and a pinch of chili for contrast.</li>
          <li><strong>Cucumber + strawberry + basil.</strong> Thinly sliced, tossed with white balsamic and cracked pepper.</li>
          <li><strong>Citrus + avocado + microgreens.</strong> Orange segments bring acidity that cuts the richness of avocado.</li>
        </ul>
        <h5>Keep it cold</h5>
        <p>Chill your bowl in the freezer for ten minutes before serving, and keep cut fruit refrigerated until the last moment. A cold bowl keeps every bite crisp for twice as long on a warm day.</p>
        <p>Summer salads forgive improvisation — use what is ripe, keep it cold, and finish with fresh herbs.</p>`
    },
    {
      id: 'ingredients', cat: 'Kitchen Tips', catClass: 'cat-tips', date: 'February 11, 2026',
      title: '5 Fresh Ingredients to Boost Your Salad Game',
      img: 'assets/img/saladify-blog-ingredients.webp',
      body: `
        <p>A salad becomes a meal when every bite has a job: something creamy, something crunchy, something bright, something savory. These five ingredients cover all four jobs at once.</p>
        <h5>The five</h5>
        <ul>
          <li><strong>Avocado</strong> — healthy fat that makes greens satisfying. Fan it on top so it survives the toss.</li>
          <li><strong>Cherry tomatoes</strong> — halved, they release just enough juice to loosen a dressing.</li>
          <li><strong>Toasted walnuts</strong> — five minutes in a dry pan doubles their flavor and keeps them crunchy.</li>
          <li><strong>Feta</strong> — briny salt in every third bite means you need less dressing overall.</li>
          <li><strong>Microgreens</strong> — concentrated flavor and a finish that looks chef-made with zero effort.</li>
        </ul>
        <h5>Balance rule</h5>
        <p>Aim for one creamy, one crunchy and one bright element in every bowl. If a salad ever feels flat, it is almost always missing acid — a squeeze of lemon fixes more salads than any recipe ever will.</p>`
    },
  ];

  /* ---------- Toast ---------- */
  const toastRegion = $('#toastRegion');
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<svg class="ic"><use href="#i-check"/></svg><span></span>`;
    el.lastElementChild.textContent = msg;
    toastRegion.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, 2400);
  }

  /* ---------- Menu render + filters ---------- */
  const menuGrid = $('#menuGrid');
  function renderMenu(filter = 'all') {
    const items = MENU.filter(m => filter === 'all' || m.cat === filter);
    menuGrid.innerHTML = items.map((m, i) => `
      <article class="menu-card" style="animation-delay:${i * 60}ms">
        <div class="menu-card-img">
          <img src="${m.img}" alt="${m.name}" width="900" height="900" loading="lazy" />
          <span class="menu-tag ${m.tagClass}">${m.tag}</span>
        </div>
        <div class="menu-card-body">
          <h3 class="menu-name">${m.name}</h3>
          <p class="menu-desc">${m.desc}</p>
          <div class="menu-meta">
            <span class="meta-kcal"><svg class="ic"><use href="#i-flame"/></svg>${m.kcal} kcal</span>
            <span class="meta-protein"><svg class="ic"><use href="#i-bolt"/></svg>${m.protein}g protein</span>
          </div>
          <div class="menu-foot">
            <span class="menu-price"><sup>$</sup>${m.price.toFixed(2).split('.')[0]}<small style="font-size:.85rem">.${m.price.toFixed(2).split('.')[1]}</small></span>
            <button class="add-btn" type="button" data-add="${m.id}" aria-label="Add ${m.name} to order">
              <svg class="ic"><use href="#i-plus"/></svg> Add
            </button>
          </div>
        </div>
      </article>`).join('');
  }
  renderMenu();

  $$('.filter-btn').forEach(btn => btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', b === btn); });
    renderMenu(btn.dataset.filter);
  }));

  /* ---------- Cart ---------- */
  const CART_KEY = 'saladify-cart';
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
  for (const id of Object.keys(cart)) if (!MENU.find(m => m.id === id) || !(cart[id] > 0)) delete cart[id];

  const saveCart = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };
  const cartQty = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const cartSubtotal = () => Object.entries(cart).reduce((sum, [id, q]) => sum + MENU.find(m => m.id === id).price * q, 0);

  const cartCount = $('#cartCount');
  function syncBadge(bump = false) {
    const q = cartQty();
    cartCount.hidden = q === 0;
    cartCount.textContent = q;
    if (bump) { cartCount.classList.remove('bump'); void cartCount.offsetWidth; cartCount.classList.add('bump'); }
  }
  syncBadge();

  menuGrid.addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const item = MENU.find(m => m.id === btn.dataset.add);
    cart[item.id] = (cart[item.id] || 0) + 1;
    saveCart(); syncBadge(true); renderDrawer();
    btn.classList.add('is-added');
    btn.innerHTML = '<svg class="ic"><use href="#i-check"/></svg> Added';
    setTimeout(() => { btn.classList.remove('is-added'); btn.innerHTML = '<svg class="ic"><use href="#i-plus"/></svg> Add'; }, 1300);
    toast(`${item.name} added to your order`);
  });

  /* ---------- Drawer ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim'), drawerBody = $('#drawerBody'), drawerFoot = $('#drawerFoot');
  let lastFocus = null;
  const FREE_SHIP = 35, SHIP_FEE = 4.9;

  function renderDrawer() {
    const entries = Object.entries(cart);
    if (!entries.length) {
      drawerBody.innerHTML = `
        <div class="drawer-empty">
          <svg class="ic"><use href="#i-bowl"/></svg>
          <h4>Your bowl is empty</h4>
          <p>Fresh greens are one tap away. Pick a favorite from the menu to get started.</p>
          <button class="btn btn-primary" type="button" data-action="browse">Browse the menu</button>
        </div>`;
      drawerFoot.innerHTML = '';
      return;
    }
    drawerBody.innerHTML = entries.map(([id, q]) => {
      const m = MENU.find(x => x.id === id);
      return `
        <div class="order-item" data-item="${id}">
          <img class="order-thumb" src="${m.img}" alt="" width="66" height="66" />
          <div class="order-info">
            <div class="order-name">${m.name}</div>
            <div class="order-price">${money(m.price)} each</div>
            <div class="qty">
              <button class="qty-btn" type="button" data-dec="${id}" aria-label="Decrease quantity of ${m.name}"><svg class="ic"><use href="#i-minus"/></svg></button>
              <span class="qty-val">${q}</span>
              <button class="qty-btn" type="button" data-inc="${id}" aria-label="Increase quantity of ${m.name}"><svg class="ic"><use href="#i-plus"/></svg></button>
            </div>
          </div>
          <div class="order-right">
            <span class="order-line-total">${money(m.price * q)}</span>
            <button class="order-remove" type="button" data-remove="${id}" aria-label="Remove ${m.name}"><svg class="ic"><use href="#i-x"/></svg></button>
          </div>
        </div>`;
    }).join('');

    const sub = cartSubtotal();
    const free = sub >= FREE_SHIP;
    const ship = free ? 0 : SHIP_FEE;
    drawerFoot.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><span>${money(sub)}</span></div>
      <div class="summary-row ${free ? 'free-ship' : ''}"><span>Delivery</span><span>${free ? 'Free' : money(ship)}</span></div>
      <div class="summary-total"><span>Total</span><strong>${money(sub + ship)}</strong></div>
      <button class="btn btn-primary btn-lg checkout-btn" type="button" data-action="checkout">Place Order <svg class="ic"><use href="#i-arrow"/></svg></button>
      ${free
        ? '<p class="ship-hint">You unlocked free delivery.</p>'
        : `<p class="ship-hint">Add ${money(FREE_SHIP - sub)} more for free delivery</p>
           <div class="ship-progress"><i style="width:${Math.min(100, sub / FREE_SHIP * 100)}%"></i></div>`}`;
  }

  drawer.addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    const rem = e.target.closest('[data-remove]');
    const act = e.target.closest('[data-action]');
    if (inc) { cart[inc.dataset.inc]++; saveCart(); syncBadge(); renderDrawer(); }
    else if (dec) {
      const id = dec.dataset.dec;
      if (--cart[id] <= 0) delete cart[id];
      saveCart(); syncBadge(); renderDrawer();
    } else if (rem) {
      const row = rem.closest('.order-item');
      row.classList.add('removing');
      setTimeout(() => { delete cart[rem.dataset.remove]; saveCart(); syncBadge(); renderDrawer(); }, 260);
    } else if (act?.dataset.action === 'browse') {
      closeDrawer();
      $('#menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    } else if (act?.dataset.action === 'checkout') {
      const ref = 'SAL-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      const total = cartSubtotal() + (cartSubtotal() >= FREE_SHIP ? 0 : SHIP_FEE);
      cart = {}; saveCart(); syncBadge();
      drawerFoot.innerHTML = '';
      drawerBody.innerHTML = `
        <div class="order-confirm">
          <div class="confirm-ic"><svg class="ic"><use href="#i-check"/></svg></div>
          <h4>Order confirmed!</h4>
          <p>Reference <span class="order-ref">${ref}</span> · ${money(total)}</p>
          <p>Your bowls are being tossed and will arrive in about <strong>30 minutes</strong>. We'll text you at the door.</p>
          <button class="btn btn-primary" type="button" data-action="browse">Back to the menu</button>
        </div>`;
      toast('Order placed — see you in 30 minutes');
    }
  });

  function openDrawer() {
    lastFocus = document.activeElement;
    renderDrawer();
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-visible'));
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    $('#drawerClose').focus();
  }
  function closeDrawer() {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-visible');
    setTimeout(() => { scrim.hidden = true; }, 350);
    document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  }
  $('#drawerClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  ['#navOrderBtn', '#heroOrderBtn', '#farmOrderBtn', '#mobileOrderBtn'].forEach(sel =>
    $(sel).addEventListener('click', () => { closeMobile(); openDrawer(); }));

  /* ---------- Journal + article modal ---------- */
  const journalGrid = $('#journalGrid');
  journalGrid.innerHTML = ARTICLES.map((a, i) => `
    <button class="journal-card reveal" type="button" data-article="${a.id}" style="--d:${i * .12}s">
      <div class="journal-img"><img src="${a.img}" alt="" width="1200" height="800" loading="lazy" /></div>
      <div class="journal-body">
        <div class="journal-meta"><span class="journal-cat ${a.catClass}">${a.cat}</span><span class="journal-date">${a.date}</span></div>
        <h3 class="journal-title">${a.title}</h3>
        <span class="journal-link">Read article <svg class="ic"><use href="#i-arrow"/></svg></span>
      </div>
    </button>`).join('');

  const articleModal = $('#articleModal'), articleContent = $('#articleContent');
  function openArticle(id) {
    const a = ARTICLES.find(x => x.id === id);
    articleContent.innerHTML = `
      <div class="article-hero"><img src="${a.img}" alt="" width="1200" height="800" /></div>
      <div class="article-inner">
        <div class="journal-meta"><span class="journal-cat ${a.catClass}">${a.cat}</span><span class="journal-date">${a.date}</span></div>
        <h3>${a.title}</h3>
        ${a.body}
      </div>`;
    articleContent.scrollTop = 0;
    lastFocus = document.activeElement;
    articleModal.classList.add('is-open');
    articleModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    $('#articleClose').focus();
  }
  function closeArticle() {
    articleModal.classList.remove('is-open');
    articleModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    if (lastFocus) lastFocus.focus();
  }
  journalGrid.addEventListener('click', e => {
    const card = e.target.closest('[data-article]');
    if (card) openArticle(card.dataset.article);
  });
  $('#articleClose').addEventListener('click', closeArticle);
  articleModal.addEventListener('click', e => { if (e.target === articleModal) closeArticle(); });

  /* ---------- Reviews carousel ---------- */
  const viewport = $('#carouselViewport'), dotsWrap = $('#carouselDots');
  let reviewIdx = 0, reviewTimer = null;

  viewport.innerHTML = REVIEWS.map((r, i) => `
    <figure class="review-slide ${i === 0 ? 'is-active' : ''}" data-slide="${i}">
      <div class="review-top">
        <span class="review-dish"><svg class="ic"><use href="#i-bowl"/></svg>${r.dish}</span>
        <span class="review-stars" aria-label="5 out of 5 stars">${'<svg class="ic"><use href="#i-star"/></svg>'.repeat(5)}</span>
      </div>
      <blockquote class="review-quote">&ldquo;${r.quote}&rdquo;</blockquote>
      <figcaption class="review-author">
        <span class="review-avatar" style="background:${r.color}">${r.name.split(' ').map(w => w[0]).join('')}</span>
        <div><strong>${r.name}</strong><small>${r.role}</small></div>
      </figcaption>
    </figure>`).join('');

  dotsWrap.innerHTML = REVIEWS.map((_, i) =>
    `<button class="carousel-dot ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Review ${i + 1}" data-dot="${i}" type="button"></button>`).join('');

  function goReview(i) {
    reviewIdx = (i + REVIEWS.length) % REVIEWS.length;
    $$('.review-slide', viewport).forEach((s, n) => s.classList.toggle('is-active', n === reviewIdx));
    $$('.carousel-dot', dotsWrap).forEach((d, n) => {
      d.classList.toggle('is-active', n === reviewIdx);
      d.setAttribute('aria-selected', n === reviewIdx);
    });
  }
  function restartAuto() {
    clearInterval(reviewTimer);
    if (!reduceMotion) reviewTimer = setInterval(() => goReview(reviewIdx + 1), 6000);
  }
  $('#prevReview').addEventListener('click', () => { goReview(reviewIdx - 1); restartAuto(); });
  $('#nextReview').addEventListener('click', () => { goReview(reviewIdx + 1); restartAuto(); });
  dotsWrap.addEventListener('click', e => {
    const d = e.target.closest('[data-dot]');
    if (d) { goReview(+d.dataset.dot); restartAuto(); }
  });
  const carousel = $('#carousel');
  carousel.addEventListener('mouseenter', () => clearInterval(reviewTimer));
  carousel.addEventListener('mouseleave', restartAuto);
  restartAuto();

  /* ---------- Nav, scrollspy, mobile ---------- */
  const nav = $('#nav'), topbar = $('#topbar'), toTop = $('#toTop');
  const spyLinks = $$('[data-spy]');
  const sections = spyLinks.map(a => $(a.getAttribute('href')));

  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 8);
    topbar.classList.toggle('is-hidden', y > 140);
    toTop.classList.toggle('is-visible', y > 700);
    let current = -1;
    sections.forEach((sec, i) => { if (sec.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
    spyLinks.forEach((a, i) => a.classList.toggle('is-active', i === current));
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  const burger = $('#burger'), mobileMenu = $('#mobileMenu');
  function closeMobile() {
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }
  burger.addEventListener('click', () => {
    const open = !mobileMenu.classList.contains('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  $$('.mobile-links a').forEach(a => a.addEventListener('click', closeMobile));

  /* ---------- Escape key ---------- */
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (articleModal.classList.contains('is-open')) closeArticle();
    else if (drawer.classList.contains('is-open')) closeDrawer();
    else closeMobile();
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal').forEach((el, i) => {
    if (!el.style.getPropertyValue('--d')) {
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      el.style.setProperty('--d', (sibs.indexOf(el) % 6) * 0.09 + 's');
    }
    io.observe(el);
  });

  /* ---------- Count-up metrics ---------- */
  const metricIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      metricIO.unobserve(en.target);
      const el = en.target, target = +el.dataset.count;
      if (reduceMotion) { el.textContent = target; return; }
      const t0 = performance.now(), dur = 1300;
      (function tick(t) {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(el => metricIO.observe(el));

  /* ---------- Hero pointer drift ---------- */
  const driftEls = $$('[data-drift]');
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    const hero = $('.hero');
    let raf = null;
    hero.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        driftEls.forEach(el => {
          const f = +el.dataset.drift;
          el.style.translate = `${-dx * f}px ${-dy * f}px`;
        });
      });
    });
    hero.addEventListener('pointerleave', () => driftEls.forEach(el => { el.style.translate = '0px 0px'; }));
  }

  /* ---------- Newsletter ---------- */
  const newsForm = $('#newsForm'), newsEmail = $('#newsEmail'), newsMsg = $('#newsMsg');
  newsForm.addEventListener('submit', e => {
    e.preventDefault();
    const v = newsEmail.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    newsMsg.className = 'news-msg ' + (ok ? 'ok' : 'err');
    newsMsg.textContent = ok
      ? 'Welcome to the fresh list! First issue lands this Friday.'
      : 'Please enter a valid email address.';
    if (ok) { newsEmail.value = ''; toast('Subscribed — stay fresh!'); }
  });
})();