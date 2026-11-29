// about.js - About page dynamic rendering

document.addEventListener('dataReady', (e) => {
  const data = e.detail;

  // Testimonials
  const grid = document.querySelector('.about-testimonials-section .row');
  if (grid) {
    grid.innerHTML = data.testimonials.map(t => `
      <div class="col-lg-4 col-md-6">
        <div class="testimonial-card position-relative overflow-hidden" style="background-image: url('${t.image}');">
          <div class="testimonial-overlay position-absolute top-0 start-0 w-100 h-100"></div>
          <div class="testimonial-content position-relative z-1 d-flex align-items-center">
            <a href="#" class="testimonial-play-btn me-3" aria-label="Play Video"><i class="fa-solid fa-play"></i></a>
            <div class="testimonial-meta">
              <h5 class="testimonial-name mb-0">${t.name}</h5>
              <p class="testimonial-role mb-0">${t.role}</p>
            </div>
          </div>
        </div>
      </div>`).join('');
  }

  // Offer section
  const offerHeading = document.querySelector('.about-offer-section .offer-heading');
  const offerSub = document.querySelector('.about-offer-section .offer-subheading');
  const offerDesc = document.querySelector('.about-offer-section .offer-desc');
  const offerBtn = document.querySelector('.about-offer-section .offer-btn');
  const offerImg = document.querySelector('.about-offer-section .offer-girl-img');
  if (offerHeading) offerHeading.textContent = data.offer.discount;
  if (offerSub) offerSub.textContent = data.offer.subtitle;
  if (offerDesc) offerDesc.textContent = data.offer.description;
  if (offerBtn) { offerBtn.textContent = data.offer.btnText; offerBtn.href = data.offer.btnHref; }
  if (offerImg) offerImg.src = data.offer.image;
});
