/* ============================================
   Eben's Mix Nd Bake — shop.js
   Category filter pills + live search for the shop grid.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('shop-grid');
  const pills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('shop-search-input');
  const emptyState = document.getElementById('shop-empty');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.shop-card'));
  let activeCategory = 'all';

  function applyFilters() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const matchesQuery = !query || card.dataset.name.toLowerCase().includes(query);
      const visible = matchesCategory && matchesQuery;
      card.classList.toggle('is-hidden', !visible);
      if (visible) visibleCount += 1;
    });

    if (emptyState) emptyState.classList.toggle('is-visible', visibleCount === 0);
  }

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      activeCategory = pill.dataset.filter;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // Honor a #category deep link from the homepage (e.g. shop.html#cakes)
  const hash = window.location.hash.replace('#', '');
  if (hash) {
    const match = Array.from(pills).find((p) => p.dataset.filter === hash);
    if (match) match.click();
  }
});
