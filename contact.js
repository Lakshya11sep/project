// contact.js - Contact page dynamic rendering

document.addEventListener('dataReady', (e) => {
  const data = e.detail;

  // Sidebar - Quick Links
  const quickList = document.querySelector('.info-sidebar-card:first-child .info-sidebar-list');
  if (quickList) {
    const current = location.pathname.split('/').pop() || 'index.html';
    quickList.innerHTML = data.contactSidebar.quickLinks.map(l => `
      <li><a href="${l.href}" class="${l.href === current ? 'active-link' : ''}">
        <i class="fa-solid fa-angle-right me-2 text-muted"></i>${l.label}
      </a></li>`).join('');
  }

  // Sidebar - Latest Collections
  const latestList = document.querySelector('.info-sidebar-card:last-child .info-sidebar-list');
  if (latestList) {
    latestList.innerHTML = data.contactSidebar.latestCollections.map(l => `
      <li><a href="${l.href}"><i class="fa-solid fa-angle-right me-2 text-muted"></i>${l.label}</a></li>`).join('');
  }

  // Featured Products (6 products)
  const grid = document.querySelector('.featured-products-section .row');
  if (grid) {
    const featured = data.featuredProductIds.slice(0, 6).map(id => data.products.find(p => p.id === id)).filter(Boolean);
    grid.innerHTML = featured.map(p => `
      <div class="col">
        <div class="product-item-card h-100">
          <div class="product-thumb position-relative overflow-hidden">
            <a href="shop.html"><img src="${p.image}" alt="${p.title}" class="img-fluid w-100"></a>
            ${p.sale ? `<span class="sale-badge">Sale!</span>` : ''}
          </div>
          <div class="product-info pt-3">
            <span class="product-category">${p.categoryLabel}</span>
            <h4 class="product-title"><a href="shop.html">${p.title}</a></h4>
            <div class="product-price">
              ${p.oldPrice ? `<span class="old-price">$${p.oldPrice.toFixed(2)}</span>` : ''}
              <span class="current-price">$${p.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>`).join('');
  }

  // Offer section
  const offerHeading = document.querySelector('.offer-section .offer-heading');
  const offerSub = document.querySelector('.offer-section .offer-subheading');
  const offerDesc = document.querySelector('.offer-section .offer-desc');
  const offerBtn = document.querySelector('.offer-section .offer-btn');
  if (offerHeading) offerHeading.textContent = data.offer.discount;
  if (offerSub) offerSub.textContent = data.offer.subtitle;
  if (offerDesc) offerDesc.textContent = data.offer.description;
  if (offerBtn) { offerBtn.textContent = data.offer.btnText; offerBtn.href = data.offer.btnHref; }
});

function showFormSuccess() {
  const alertBox = document.getElementById('formSuccessAlert');
  alertBox.classList.remove('d-none');
  document.getElementById('contactForm').reset();
  setTimeout(() => alertBox.classList.add('d-none'), 5000);
}
