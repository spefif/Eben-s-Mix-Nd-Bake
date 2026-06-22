/* ============================================
   Eben's Mix Nd Bake — gallery.js
   Category filter pills + lightbox for the gallery page.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryFilters();
  initLightbox();
});

function initGalleryFilters() {
  const pills  = document.querySelectorAll('.gallery-toolbar .filter-pill');
  const items  = document.querySelectorAll('.gallery-item');
  if (!pills.length) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const filter = pill.dataset.filter;

      items.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Honor hash deep-link (e.g. gallery.html#cakes)
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const match = Array.from(pills).find((p) => p.dataset.filter === hash);
    if (match) match.click();
  }
}

function initLightbox() {
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lightbox-img');
  const lbCap   = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lightbox-close');
  if (!lb) return;

  const items = document.querySelectorAll('.gallery-item');

  function open(item) {
    const src = item.querySelector('img').src;
    const alt = item.querySelector('img').alt;
    lbImg.src   = src;
    lbImg.alt   = alt;
    lbCap.textContent = alt;
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  items.forEach((item) => {
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); }
    });
  });

  lbClose.addEventListener('click', close);

  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}
