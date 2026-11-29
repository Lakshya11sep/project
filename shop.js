// shop.js - Shop page dynamic rendering with filter, sort, search, quick view

let allProducts = [];
let activeCategory = 'all';
let activeColor = null;
let maxPrice = 150;
let searchQuery = '';
let sortOrder = 'menu_order';

document.addEventListener('dataReady', (e) => {
  allProducts = e.detail.products;
  renderProducts();
  setupFilters();
});

function renderProducts() {
  let filtered = allProducts.filter(p => {
    const catMatch = activeCategory === 'all' || p.category === activeCategory;
    const colorMatch = !activeColor || p.colors.includes(activeColor);
    const priceMatch = p.price <= maxPrice;
    const searchMatch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && colorMatch && priceMatch && searchMatch;
  });

  if (sortOrder === 'price') filtered.sort((a, b) => a.price - b.price);
  else if (sortOrder === 'price-desc') filtered.sort((a, b) => b.price - a.price);

  const grid = document.getElementById('shopProductGrid');
  const countEl = document.getElementById('shopResultCount');
  if (countEl) countEl.textContent = `Showing 1–${filtered.length} of ${filtered.length} results`;

  if (!grid) return;
  grid.innerHTML = filtered.map(p => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="shop-product-card" data-id="${p.id}">
        <div class="product-thumb-wrapper">
          ${p.sale ? `<span class="product-sale-badge">Sale!</span>` : ''}
          <img src="${p.image}" alt="${p.title}" loading="lazy">
          <button class="product-quick-view-btn" type="button" data-id="${p.id}">Quick View</button>
        </div>
        <div class="product-info-wrapper">
          <span class="product-category">${p.categoryLabel}</span>
          <a href="#" class="product-title">${p.title}</a>
          <div class="product-rating">${starsHTML(p.rating)}</div>
          <div class="product-price-wrapper">${priceHTML(p)}</div>
        </div>
      </div>
    </div>`).join('');

  // Quick view buttons
  grid.querySelectorAll('.product-quick-view-btn').forEach(btn => {
    btn.addEventListener('click', () => openQuickView(parseInt(btn.dataset.id)));
  });
}

function starsHTML(rating) {
  return Array.from({ length: 5 }, (_, i) =>
    `<i class="fa-${i < rating ? 'solid' : 'regular'} fa-star"></i>`
  ).join('');
}

function priceHTML(p) {
  if (p.oldPrice) return `<del>$${p.oldPrice.toFixed(2)}</del>$${p.price.toFixed(2)}`;
  return `$${p.price.toFixed(2)}`;
}

function openQuickView(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  document.getElementById('qvImg').src = p.image;
  document.getElementById('qvCategory').textContent = p.categoryLabel;
  document.getElementById('qvTitle').textContent = p.title;
  document.getElementById('qvPrice').innerHTML = priceHTML(p);
  document.getElementById('quickViewBackdrop').style.display = 'flex';
  document.getElementById('qvAddToCartBtn').onclick = () => {
    addToCart(p);
    document.getElementById('quickViewBackdrop').style.display = 'none';
  };
}

function setupFilters() {
  // Filter drawer open/close
  const filterBtn = document.getElementById('shopFilterBtn');
  const drawer = document.getElementById('shopFilterDrawer');
  const backdrop = document.getElementById('shopFilterBackdrop');
  const closeBtn = document.getElementById('closeDrawerBtn');

  filterBtn?.addEventListener('click', () => {
    drawer.classList.add('open');
    backdrop.classList.add('show');
  });
  [closeBtn, backdrop].forEach(el => el?.addEventListener('click', () => {
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
  }));

  // Sort
  document.getElementById('shopSortSelect')?.addEventListener('change', (e) => {
    sortOrder = e.target.value;
    renderProducts();
  });

  // Search
  document.getElementById('shopSearchInput')?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Price slider
  const slider = document.getElementById('priceRangeSlider');
  const priceLabel = document.getElementById('priceMaxLabel');
  slider?.addEventListener('input', () => {
    priceLabel.textContent = `$${slider.value}`;
  });
  document.getElementById('applyPriceFilterBtn')?.addEventListener('click', () => {
    maxPrice = parseInt(slider.value);
    renderProducts();
  });

  // Category filter
  document.querySelectorAll('.category-filter-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.category-filter-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      activeCategory = item.dataset.category;
      renderProducts();
    });
  });

  // Color filter
  document.querySelectorAll('.color-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const color = chip.dataset.color;
      if (activeColor === color) {
        activeColor = null;
        chip.classList.remove('active');
      } else {
        document.querySelectorAll('.color-chip').forEach(c => c.classList.remove('active'));
        activeColor = color;
        chip.classList.add('active');
      }
      renderProducts();
    });
  });

  // Reset filters
  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    activeCategory = 'all';
    activeColor = null;
    maxPrice = 150;
    searchQuery = '';
    sortOrder = 'menu_order';
    if (slider) { slider.value = 150; priceLabel.textContent = '$150'; }
    document.getElementById('shopSearchInput').value = '';
    document.getElementById('shopSortSelect').value = 'menu_order';
    document.querySelectorAll('.category-filter-item').forEach(i => i.classList.remove('active'));
    document.querySelector('.category-filter-item[data-category="all"]')?.classList.add('active');
    document.querySelectorAll('.color-chip').forEach(c => c.classList.remove('active'));
    renderProducts();
  });

  // Quick view close
  document.getElementById('quickViewCloseBtn')?.addEventListener('click', () => {
    document.getElementById('quickViewBackdrop').style.display = 'none';
  });
  document.getElementById('quickViewBackdrop')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('quickViewBackdrop'))
      document.getElementById('quickViewBackdrop').style.display = 'none';
  });

  // Grid/List view
  document.getElementById('gridViewBtn')?.addEventListener('click', () => {
    document.getElementById('shopProductGrid').classList.remove('list-view');
    document.getElementById('gridViewBtn').classList.add('active');
    document.getElementById('listViewBtn').classList.remove('active');
  });
  document.getElementById('listViewBtn')?.addEventListener('click', () => {
    document.getElementById('shopProductGrid').classList.add('list-view');
    document.getElementById('listViewBtn').classList.add('active');
    document.getElementById('gridViewBtn').classList.remove('active');
  });
}
