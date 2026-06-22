/* ============================================
   Eben's Mix Nd Bake — main.js
   Loads shared header/footer partials and wires
   up the mobile navigation drawer.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  loadPartial('icon-sprite', 'assets/images/sprite.svg');
  loadPartial('site-header', 'partials/header.html', initHeader);
  loadPartial('site-footer', 'partials/footer.html', initFooter);
  initFloatButton();
  initScrollReveal();
});

/**
 * Fetches an HTML partial and injects it into the element with the given id.
 * Falls back silently if fetch fails (e.g. opened via file://).
 */
function loadPartial(targetId, url, callback) {
  const target = document.getElementById(targetId);
  if (!target) return;

  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error('Failed to load ' + url);
      return res.text();
    })
    .then((html) => {
      target.innerHTML = html;
      if (typeof callback === 'function') callback(target);
    })
    .catch(() => {
      if (targetId === 'site-header') {
        target.innerHTML =
          '<p style="text-align:center;padding:16px;font-size:.85rem;color:#7A6A5C">' +
          'This site loads its layout via fetch — serve it over http(s) (e.g. `npx serve`) rather than opening the file directly.' +
          '</p>';
      }
    });
}

/**
 * Wires up the mobile nav drawer, overlay, and active link highlighting.
 */
function initHeader(headerEl) {
  const toggle = headerEl.querySelector('.nav-toggle');
  const links = headerEl.querySelector('.nav-links');
  const overlay = headerEl.querySelector('.nav-overlay');

  function closeNav() {
    document.body.classList.remove('nav-open');
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  function openNav() {
    document.body.classList.add('nav-open');
    links.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  }

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.contains('is-open');
      isOpen ? closeNav() : openNav();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', closeNav);
  }

  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', closeNav);
  });

  // Highlight the nav link matching the current page
  const current = (document.body.dataset.page || 'home');
  const activeLink = headerEl.querySelector(`a[data-page="${current}"]`);
  if (activeLink) activeLink.classList.add('active');
}

/**
 * Hides the floating "Order on WhatsApp" button once the footer
 * (with its own social links) scrolls into view, so they don't overlap.
 */
function initFloatButton() {
  const floatBtn = document.querySelector('.float-order');
  const footerTarget = document.getElementById('site-footer');
  if (!floatBtn || !footerTarget || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        floatBtn.classList.toggle('is-hidden', entry.isIntersecting);
      });
    },
    { rootMargin: '0px 0px -15% 0px' }
  );

  observer.observe(footerTarget);
}

/**
 * Wires up the footer newsletter form with a friendly inline confirmation.
 */
function initFooter(footerEl) {
  const form = footerEl.querySelector('.newsletter-form');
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

/**
 * Scroll-reveal: elements with [data-reveal] animate in when
 * they enter the viewport. Uses IntersectionObserver with a
 * graceful fallback (just shows elements) when unsupported.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}
