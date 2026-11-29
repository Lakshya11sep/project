// index.js - Home page dynamic rendering

document.addEventListener('dataReady', (e) => {
  const data = e.detail;

  // Hero Section
  const hero = data.hero.index;
  const subtitle = document.querySelector('.hero-subtitle');
  const title1 = document.querySelector('.title-line-1');
  const title2 = document.querySelector('.title-line-2');
  const heroDesc = document.querySelector('.hero-description');
  const heroBtn = document.querySelector('.hero-btn-custom');
  if (subtitle) subtitle.textContent = hero.subtitle;
  if (title1) title1.textContent = hero.title1;
  if (title2) title2.textContent = hero.title2;
  if (heroDesc) heroDesc.textContent = hero.description;
  if (heroBtn) { heroBtn.textContent = hero.btnText; heroBtn.href = hero.btnHref; }

  // Quote Section
  const quoteText = document.querySelector('.hero-text-block + * h4, .bg-white h4.fw-normal');
  const quoteAuthor = document.querySelector('.text-secondary[style*="font-size: 15px"]');
  if (quoteText) quoteText.innerHTML = data.quote.text.replace(/,\s*/g, ',<br>');
  if (quoteAuthor) quoteAuthor.textContent = data.quote.author;

  // Featured Products
  const grid = document.querySelector('.featured-products .row');
  if (!grid) return;

  const featured = data.featuredProductIds.map(id => data.products.find(p => p.id === id)).filter(Boolean);
  grid.innerHTML = featured.map(p => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card border-0 product-card h-100 bg-transparent">
        <div class="position-relative">
          <img src="${p.image}" class="card-img-top rounded-0" alt="${p.title}">
          ${p.sale ? `<span class="position-absolute top-0 end-0 rounded-circle text-white d-flex align-items-center justify-content-center" style="width:36px;height:36px;background-color:#5a6268;font-size:12px;transform:translate(30%,-30%);box-shadow:0 2px 5px rgba(0,0,0,0.1);">Sale!</span>` : ''}
        </div>
        <div class="card-body px-0 pt-3 pb-0">
          <p class="text-secondary mb-1" style="font-size:13px;">${p.categoryLabel}</p>
          <h6 class="fw-normal mb-2" style="font-size:15px;"><a href="shop.html" class="text-dark text-decoration-none">${p.title}</a></h6>
          <p class="mb-0 text-dark fw-semibold" style="font-size:15px;">${priceHTML(p)}</p>
        </div>
      </div>
    </div>`).join('');
});
