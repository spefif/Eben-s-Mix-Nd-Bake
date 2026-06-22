# Eben's Mix Nd Bake — Client (Phase 1)

This is the Phase 1 redesign of the homepage, restructured to match a modern
bakery layout: split hero with rotating photos, a "Welcome To Our Store"
category row, an About split section, an 8-item Featured Food grid with
Previous/Next pagination, a WhatsApp ordering promo (in place of a generic
app-store banner — this business takes orders on WhatsApp, not via an app),
a Best Seller spotlight, testimonials, a gallery preview, and a standalone
newsletter band above the footer. Built with your brown/cream palette
throughout — no theme colors changed.

## Running locally

The header and footer are loaded via `fetch()` from `partials/`, which means
the site must be served over **http**, not opened directly as a `file://` URL.

From this folder, run either:

```bash
npx serve .
# or
python3 -m http.server 8080
```

Then open the printed `http://localhost:...` address.

## Deploying

This folder can be dropped straight into your existing Netlify site (replace
the current published files with the contents of `client/`). No build step is
required.

## Structure

```
client/
├── index.html              Homepage (Phase 1 — complete, new layout)
├── shop.html                Full catalog          — Phase 2 (not yet built)
├── cake-builder.html         Custom cake builder    — Phase 3 (not yet built)
├── gallery.html               Photo gallery          — Phase 2/4 (not yet built)
├── contact.html                Contact page           — Phase 2 (not yet built)
├── partials/
│   ├── header.html          Shared nav, loaded by main.js
│   └── footer.html          Shared footer (Brand/Resource/Menu/Contact), loaded by main.js
└── assets/
    ├── css/                  variables, base, components, home
    ├── js/
    │   ├── main.js           Loads partials, mobile nav, icon sprite, float button
    │   └── home.js           Hero slide rotation, featured-food pagination, newsletter band
    └── images/sprite.svg     All icons (categories, social, UI) — no emoji
```

## Homepage sections (top to bottom)

1. **Hero** — rotating photo (3 slides, auto-advances every 4.5s, clickable dots), headline, Read More + Order Now buttons
2. **Welcome To Our Store** — intro copy + 4 bordered category boxes (Cakes, Cookies, Pastries, Bread)
3. **About** — cupcake photo + brand story + Read More
4. **Our Featured Food** — 8 real products across 2 pages of 4, Previous/Next pagination (JS-driven, no page reload)
5. **Why Choose Us** — 3 trust pillars (kept from the original build)
6. **Order Easily On WhatsApp** — phone-mockup illustration + Chat Now / Call Us badges, replacing the generic "app store" section since this business doesn't have an app
7. **Best Sell Food In This Week** — spotlight product with price, star rating, description, Buy Now
8. **Testimonials** — 3 customer quotes (kept from the original build)
9. **Gallery preview** — 5-photo grid linking to a future gallery page
10. **Subscribe To Our Newsletter** — standalone band, separate from the footer
11. **Footer** — Brand+social, Resource, Menu, Contact (4 columns)

All "Order Now" / "Buy Now" / "Chat Now" buttons and the floating WhatsApp
button deep-link to `wa.me/2347054272885` with a pre-filled message per
product. Prices and product names match your real lineup (Celebration Cake,
Cupcakes, Chunky Cookies, Croissants, Soft Doughnuts, Fresh Bread, Meat Pie,
Refreshing Zobo).

## Known placeholders / next steps

- Nav and footer links to `shop.html`, `cake-builder.html`, `gallery.html`,
  `contact.html` will 404 until those pages are built (Phases 2–4 of the
  rebuild plan).
- All photos are free-license Unsplash stock images as placeholders — swap
  in your own product photos when ready (same `<img src="...">` slots).

