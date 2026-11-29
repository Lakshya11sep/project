// main.js - Common JS for all pages

const CART_KEY = 'brandstore_cart';

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
}
window.addToCart = addToCart;
window.getCart = getCart;
window.saveCart = saveCart;
window.updateCartCount = updateCartCount;

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}

function renderFooter(data) {
  const footer = document.querySelector('footer.site-footer');
  if (!footer) return;

  const cols = data.footer.columns.map(col => `
    <div class="col-lg-2 col-md-3 col-6 footer-column">
      <h4>${col.title}</h4>
      <ul>${col.links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
    </div>`).join('');

  const social = data.footer.social.map(s =>
    `<a href="${s.href}" aria-label="${s.label}"><i class="fa-brands ${s.icon}"></i></a>`
  ).join('');

  footer.innerHTML = `
    <div class="footer-main">
      <div class="container px-4 px-lg-5">
        <div class="row g-4 justify-content-between">
          <div class="col-lg-3 col-md-6 mb-4 mb-lg-0 pe-lg-4 footer-column">
            <a href="index.html"><img src="${data.site.logo.white}" alt="${data.site.name} Logo" class="footer-logo"></a>
            <p class="footer-description">${data.footer.description}</p>
          </div>
          ${cols}
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container px-4 px-lg-5 w-100">
        <div class="row align-items-center w-100 m-0">
          <div class="col-md-4 text-center text-md-start">
            <p class="copyright">${data.site.copyright}</p>
          </div>
          <div class="col-md-4">
            <div class="social-icons">${social}</div>
          </div>
          <div class="col-md-4 text-center text-md-end">
            <p class="powered">${data.site.powered}</p>
          </div>
        </div>
      </div>
    </div>`;
}

function setActiveNav() {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === current);
  });
}

function starsHTML(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<i class="fa-${i < rating ? 'solid' : 'regular'} fa-star"></i>`
  ).join('');
}

function priceHTML(product) {
  if (product.oldPrice) {
    return `<del>$${product.oldPrice.toFixed(2)}</del>$${product.price.toFixed(2)}`;
  }
  return `$${product.price.toFixed(2)}`;
}

// Init on every page
document.addEventListener('DOMContentLoaded', () => {
  fetch('data.json')
    .then(r => r.json())
    .then(data => {
      window.siteData = data;
      renderFooter(data);
      setActiveNav();
      updateCartCount();
      document.dispatchEvent(new CustomEvent('dataReady', { detail: data }));
    });
});
