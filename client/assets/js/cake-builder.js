/* ============================================
   Eben's Mix Nd Bake — cake-builder.js
   Live price calculator and WhatsApp order builder
   for the Custom Cake Builder page.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // ── Pricing table ──────────────────────────────────────────
  const PRICES = {
    size: { '6 inch': 8000, '8 inch': 12000, '10 inch': 18000, '12 inch': 25000, 'Tiered (2)': 40000, 'Tiered (3)': 65000 },
    flavor: { 'Vanilla': 0, 'Chocolate': 0, 'Red Velvet': 1500, 'Lemon': 1000, 'Carrot': 1000, 'Banana': 1000 },
    filling: { 'None': 0, 'Buttercream': 500, 'Whipped Cream': 500, 'Chocolate Ganache': 1000, 'Fruit Jam': 800 },
    frosting: { 'Buttercream': 0, 'Fondant': 2500, 'Whipped Cream': 500, 'Naked': 0 },
  };

  // ── State ─────────────────────────────────────────────────
  const state = {
    size:     null,
    flavor:   null,
    filling:  null,
    frosting: null,
    theme:    '',
    date:     '',
    name:     '',
    phone:    '',
  };

  // ── DOM refs ───────────────────────────────────────────────
  const display = {
    size:     document.getElementById('disp-size'),
    flavor:   document.getElementById('disp-flavor'),
    filling:  document.getElementById('disp-filling'),
    frosting: document.getElementById('disp-frosting'),
    total:    document.getElementById('disp-total'),
  };
  const orderBtn = document.getElementById('order-btn');

  // ── Option button wiring ───────────────────────────────────
  document.querySelectorAll('[data-option-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.optionGroup;
      const value = btn.dataset.value;

      // Deselect siblings
      btn.closest('.option-grid').querySelectorAll('.option-btn').forEach((b) => {
        b.classList.remove('is-selected');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('is-selected');
      btn.setAttribute('aria-pressed', 'true');

      state[group] = value;
      updatePrice();
    });
  });

  // ── Text input wiring ─────────────────────────────────────
  ['theme', 'date', 'name', 'phone'].forEach((field) => {
    const el = document.getElementById(`field-${field}`);
    if (el) el.addEventListener('input', () => { state[field] = el.value.trim(); });
  });

  // ── Price calculation ─────────────────────────────────────
  function updatePrice() {
    const sizePrice     = state.size     ? PRICES.size[state.size]         : 0;
    const flavorPrice   = state.flavor   ? PRICES.flavor[state.flavor]     : 0;
    const fillingPrice  = state.filling  ? PRICES.filling[state.filling]   : 0;
    const frostingPrice = state.frosting ? PRICES.frosting[state.frosting] : 0;
    const total = sizePrice + flavorPrice + fillingPrice + frostingPrice;

    function fmt(n) { return n === 0 ? '—' : `₦${n.toLocaleString()}`; }

    if (display.size)     display.size.textContent     = state.size     ? `${state.size}  ${fmt(sizePrice)}`     : 'Not selected';
    if (display.flavor)   display.flavor.textContent   = state.flavor   ? `${state.flavor}  ${fmt(flavorPrice)}` : 'Not selected';
    if (display.filling)  display.filling.textContent  = state.filling  ? `${state.filling}` : 'Not selected';
    if (display.frosting) display.frosting.textContent = state.frosting ? `${state.frosting}` : 'Not selected';
    if (display.total)    display.total.textContent    = total > 0 ? `₦${total.toLocaleString()}` : '₦0';

    updateOrderBtn(total);
  }

  // ── WhatsApp message builder ───────────────────────────────
  function updateOrderBtn(total) {
    if (!orderBtn) return;

    const ready = state.size && state.flavor && state.filling && state.frosting;

    if (!ready) {
      orderBtn.href = '#';
      orderBtn.style.opacity = '0.5';
      orderBtn.style.pointerEvents = 'none';
      return;
    }

    orderBtn.style.opacity = '1';
    orderBtn.style.pointerEvents = 'auto';

    const lines = [
      `Hello Eben's Mix Nd Bake, I'd like to order a custom cake:`,
      ``,
      `Size: ${state.size}`,
      `Flavor: ${state.flavor}`,
      `Filling: ${state.filling}`,
      `Frosting: ${state.frosting}`,
      state.theme ? `Theme/Occasion: ${state.theme}` : null,
      state.date  ? `Needed by: ${state.date}` : null,
      `Estimated Price: ₦${total.toLocaleString()}`,
      ``,
      state.name  ? `My name: ${state.name}` : null,
      state.phone ? `My number: ${state.phone}` : null,
    ].filter(Boolean);

    const msg = encodeURIComponent(lines.join('\n'));
    orderBtn.href = `https://wa.me/2347054272885?text=${msg}`;
  }

  updatePrice();
});
