/* ============================================
   Eben's Mix Nd Bake — home.js
   Homepage-only interactivity: hero slide rotation,
   featured-food pagination, newsletter band form.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeroSlides();
  initFoodPagination();
  initNewsletterBand();
});

/**
 * Auto-rotates the hero photo every 4.5s and syncs the dot indicators.
 * Dots are also clickable to jump to a specific slide.
 */
function initHeroSlides() {
  const wrap = document.getElementById('hero-slides');
  const dotsWrap = document.getElementById('hero-dots');
  if (!wrap || !dotsWrap) return;

  const slides = Array.from(wrap.querySelectorAll('img'));
  const dots = Array.from(dotsWrap.querySelectorAll('button'));
  let index = 0;
  let timer;

  function show(i) {
    slides[index].classList.remove('is-active');
    dots[index].classList.remove('is-active');
    index = (i + slides.length) % slides.length;
    slides[index].classList.add('is-active');
    dots[index].classList.add('is-active');
  }

  function start() {
    timer = setInterval(() => show(index + 1), 4500);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      show(i);
      start();
    });
  });

  if (slides.length > 1) start();
}

/**
 * Splits the featured-food grid into pages of 4 using the data-page
 * attribute already present on each card, toggled by Previous/Next.
 */
function initFoodPagination() {
  const grid = document.getElementById('food-grid');
  const prevBtn = document.getElementById('food-prev');
  const nextBtn = document.getElementById('food-next');
  if (!grid || !prevBtn || !nextBtn) return;

  const cards = Array.from(grid.querySelectorAll('[data-page]'));
  const totalPages = Math.max(...cards.map((c) => Number(c.dataset.page)));
  let page = 1;

  function render() {
    cards.forEach((card) => {
      card.hidden = Number(card.dataset.page) !== page;
    });
    prevBtn.disabled = page === 1;
    nextBtn.disabled = page === totalPages;
  }

  prevBtn.addEventListener('click', () => {
    if (page > 1) { page -= 1; render(); grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  });
  nextBtn.addEventListener('click', () => {
    if (page < totalPages) { page += 1; render(); grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  });

  render();
}

/**
 * Friendly inline confirmation for the standalone newsletter band form.
 */
function initNewsletterBand() {
  const form = document.getElementById('band-newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const button = form.querySelector('button');
    if (!input.value) return;

    const original = button.textContent;
    button.textContent = 'Subscribed!';
    input.value = '';
    setTimeout(() => { button.textContent = original; }, 2200);
  });
}
