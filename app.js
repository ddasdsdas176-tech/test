const products = [
  { id: 1, title: 'Prompt Conversion Pack', price: 39, benefit: 'Write offers and ads in minutes.', tag: 'Best Seller', category: 'Prompts' },
  { id: 2, title: 'Notion Revenue OS', price: 49, benefit: 'Run your creator business from one dashboard.', tag: 'New', category: 'Notion Systems' },
  { id: 3, title: 'SaaS Landing UI Kit', price: 69, benefit: 'Premium sections and conversion blocks.', tag: 'Bundle', category: 'UI Kits' },
  { id: 4, title: 'Content Sprint Toolkit', price: 29, benefit: '30-day publish-and-grow workflow.', tag: 'Limited', category: 'Toolkits' },
  { id: 5, title: 'Email Funnel Templates', price: 35, benefit: 'High-open campaigns with proven structures.', tag: 'Best Seller', category: 'Templates' },
  { id: 6, title: 'Creator Brand System', price: 79, benefit: 'Messaging, offer stack, and visual prompts.', tag: 'New', category: 'Marketing Assets' },
  { id: 7, title: 'Launch Playbook Pack', price: 59, benefit: 'Launch sequences for products and services.', tag: 'Bundle', category: 'Marketing Assets' },
  { id: 8, title: 'Figma Component Vault', price: 45, benefit: 'Reusable component patterns for fast design.', tag: 'Best Seller', category: 'UI Kits' },
  { id: 9, title: 'Client Onboarding Docs', price: 27, benefit: 'Polished templates to onboard instantly.', tag: 'New', category: 'Templates' },
  { id: 10, title: 'Prompt Ops for Teams', price: 89, benefit: 'Team-ready SOPs and AI workflows.', tag: 'Limited', category: 'Prompts' }
];

const reviews = [
  { name: 'Ari Kim', role: 'Growth Marketer', text: 'The templates paid for themselves in one week. Clean, practical, and premium.', rating: '★★★★★' },
  { name: 'Noah Patel', role: 'Product Designer', text: 'UI kits are production-ready and easy to adapt. Strong quality and detail.', rating: '★★★★★' },
  { name: 'Leah Morgan', role: 'Agency Founder', text: 'Bundle workflow reduced our content ops time by 40%.', rating: '★★★★★' }
];

const pricingData = {
  single: [
    { tier: 'Starter', price: '$29', points: ['1 premium product', 'Lifetime updates', 'Personal license'], cta: 'Get Starter' },
    { tier: 'Pro', price: '$59', points: ['2 products', 'Priority support', 'Commercial usage'], cta: 'Go Pro', featured: true },
    { tier: 'Team', price: '$99', points: ['5 seats', 'Shared vault access', 'Team license'], cta: 'Start Team' }
  ],
  bundle: [
    { tier: 'Lite Bundle', price: '$89', points: ['12 products', 'Save 45%', 'Lifetime access'], cta: 'Choose Lite' },
    { tier: 'Pro Bundle', price: '$149', points: ['200+ assets', 'Save 70%', 'Commercial license'], cta: 'Get Bundle', featured: true },
    { tier: 'Agency License', price: '$249', points: ['Unlimited client use', 'Team onboarding', 'Priority support'], cta: 'Contact Sales' }
  ]
};

const state = {
  category: 'All',
  search: '',
  price: 'all',
  cart: [],
  reviewIndex: 0,
  pricingMode: 'single'
};

const grid = document.querySelector('#productGrid');
const categoryWrap = document.querySelector('#categoryChips');
const searchInput = document.querySelector('#searchInput');
const priceFilter = document.querySelector('#priceFilter');
const cartDrawer = document.querySelector('#cartDrawer');
const cartItems = document.querySelector('#cartItems');
const cartTotal = document.querySelector('#cartTotal');
const cartCount = document.querySelector('#cartCount');
const modal = document.querySelector('#productModal');
const modalContent = document.querySelector('#modalContent');

function uniqueCategories() {
  return ['All', ...new Set(products.map((item) => item.category))];
}

function priceMatch(item) {
  if (state.price === 'under40') return item.price < 40;
  if (state.price === '40to70') return item.price >= 40 && item.price <= 70;
  if (state.price === 'over70') return item.price > 70;
  return true;
}

function filteredProducts() {
  return products.filter((item) => {
    const categoryPass = state.category === 'All' || item.category === state.category;
    const searchPass = `${item.title} ${item.benefit}`.toLowerCase().includes(state.search.toLowerCase());
    return categoryPass && searchPass && priceMatch(item);
  });
}

function renderCategories() {
  categoryWrap.innerHTML = uniqueCategories().map((name) => `
    <button class="chip ${name === state.category ? 'active' : ''}" data-category="${name}">${name}</button>
  `).join('');
}

function renderProducts() {
  const list = filteredProducts();
  grid.innerHTML = list.map((item) => `
    <article class="product-card glass reveal show">
      <div class="thumb"><span class="tag">${item.tag}</span></div>
      <h3>${item.title}</h3>
      <p>${item.benefit}</p>
      <div class="card-bottom">
        <strong>$${item.price}</strong>
        <div class="card-actions">
          <button class="small-btn" data-preview="${item.id}">Preview</button>
          <button class="small-btn add" data-add="${item.id}">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('') || '<p>No products match your filters.</p>';
}

function renderCart() {
  cartItems.innerHTML = state.cart.map((item) => `
    <li>
      <span>${item.title}</span>
      <strong>$${item.price}</strong>
    </li>
  `).join('') || '<p>Your cart is empty.</p>';
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `$${total}`;
  cartCount.textContent = String(state.cart.length);
}

function openPreview(id) {
  const item = products.find((product) => product.id === Number(id));
  if (!item) return;
  modalContent.innerHTML = `
    <h3>${item.title}</h3>
    <p>${item.benefit}</p>
    <p><strong>Price:</strong> $${item.price}</p>
    <p><strong>License:</strong> Personal + commercial usage for shipped deliverables. Redistribution not allowed.</p>
    <button class="primary-btn" data-add="${item.id}">Add to Cart</button>
  `;
  modal.showModal();
}

function addToCart(id) {
  const item = products.find((product) => product.id === Number(id));
  if (!item) return;
  state.cart.push(item);
  renderCart();
  cartDrawer.classList.add('open');
}

function renderReviews() {
  const track = document.querySelector('#reviewTrack');
  const visible = [0, 1, 2].map((offset) => reviews[(state.reviewIndex + offset) % reviews.length]);
  track.innerHTML = visible.map((review) => `
    <article class="review glass reveal show">
      <strong>${review.name}</strong>
      <small>${review.role} • Verified purchase</small>
      <p>${review.text}</p>
      <span>${review.rating}</span>
    </article>
  `).join('');
}

function renderPricing() {
  const root = document.querySelector('#pricingCards');
  root.innerHTML = pricingData[state.pricingMode].map((card) => `
    <article class="price-card glass ${card.featured ? 'featured' : ''}">
      <h3>${card.tier}</h3>
      <p class="price">${card.price}</p>
      <ul>${card.points.map((point) => `<li>${point}</li>`).join('')}</ul>
      <button class="primary-btn">${card.cta}</button>
      <p>30-day money-back guarantee</p>
    </article>
  `).join('');
}

function setupEvents() {
  categoryWrap.addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  searchInput.addEventListener('input', (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  priceFilter.addEventListener('change', (event) => {
    state.price = event.target.value;
    renderProducts();
  });

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) addToCart(addButton.dataset.add);

    const previewButton = event.target.closest('[data-preview]');
    if (previewButton) openPreview(previewButton.dataset.preview);

    const modeButton = event.target.closest('.mode-btn');
    if (modeButton) {
      document.querySelectorAll('.mode-btn').forEach((button) => button.classList.remove('active'));
      modeButton.classList.add('active');
      state.pricingMode = modeButton.dataset.mode;
      renderPricing();
    }

    const scrollButton = event.target.closest('[data-scroll]');
    if (scrollButton) {
      const target = document.querySelector(scrollButton.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  document.querySelector('#openCart').addEventListener('click', () => cartDrawer.classList.add('open'));
  document.querySelector('#closeCart').addEventListener('click', () => cartDrawer.classList.remove('open'));
  document.querySelector('#closeModal').addEventListener('click', () => modal.close());
  document.querySelector('#bundleAdd').addEventListener('click', () => addToCart(3));

  document.querySelector('#prevReview').addEventListener('click', () => {
    state.reviewIndex = (state.reviewIndex - 1 + reviews.length) % reviews.length;
    renderReviews();
  });
  document.querySelector('#nextReview').addEventListener('click', () => {
    state.reviewIndex = (state.reviewIndex + 1) % reviews.length;
    renderReviews();
  });

  window.addEventListener('scroll', () => {
    document.querySelector('#siteHeader').classList.toggle('scrolled', window.scrollY > 8);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('show');
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
}

renderCategories();
renderProducts();
renderReviews();
renderPricing();
renderCart();
setupEvents();
