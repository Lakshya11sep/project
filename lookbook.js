// lookbook.js - Lookbook page dynamic rendering

document.addEventListener('dataReady', (e) => {
  const data = e.detail;

  const grid = document.querySelector('.lookbook-cards-section .row');
  if (!grid) return;

  grid.innerHTML = data.lookbookCards.map(card => `
    <div class="${card.colClass}">
      <div class="lookbook-card ${card.cssClass} rounded-3 position-relative text-center d-flex flex-column justify-content-center align-items-center text-white overflow-hidden p-4">
        <div class="overlay position-absolute top-0 start-0 w-100 h-100 z-0"></div>
        <div class="position-relative z-1 content-wrapper">
          <h2 class="mb-3 fw-normal">${card.title}</h2>
          <p class="mb-4 mx-auto">${card.description}</p>
          <a href="shop.html" class="btn btn-light bg-white rounded-1 border-0 shadow-sm px-4 py-2 mt-2 text-uppercase fw-semibold">Check Style</a>
        </div>
      </div>
    </div>`).join('');
});
