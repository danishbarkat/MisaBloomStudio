# MisaBloom Studio Website — Design Spec

Date: 2026-07-24

## Purpose

Build a marketing/catalog website for MisaBloom Studio, a handmade crochet business
(flower bouquets, macrame/crochet bags, Quran covers, gajra). The site showcases
products and routes all purchase intent to WhatsApp/Instagram — there is no cart or
checkout, since orders are custom and negotiated via chat.

## Tech Stack

- React + Vite (no backend, static site)
- React Router for client-side multi-page navigation
- Plain CSS (custom design system, no UI framework) — keeps the brand look fully
  custom rather than templated
- Product data centralized in a single `src/data/products.js` file: `{ id, name,
  category, image, description }`. Images referenced from `public/` by their
  existing filenames — no renaming needed.

## Brand Assets (existing, in `public/`)

- `logo Misa.jpeg` — brand logo (used in header + footer)
- `bouquet flower.jpeg`, `rose bucket insta.png` — hero/lifestyle imagery
- `Brown Mecrame bag.png`, `Mecrsme Bag.png` (navy), `RED ROSE BAG.png` — bag products
- `Khizra Quran Cover.png`, `Quran Cover Kaba.png` — Quran cover products
- `Gajray.png` — gajra product

## External Links

- WhatsApp (all "order"/"contact" CTAs): `https://wa.me/message/YHGHN7NUWIHYL1`
  - Note: this is a WhatsApp catalog/business link, not a raw phone number, so it does
    **not** support the `?text=` prefill query param — buttons link to it as-is.
- Instagram (nav icon + footer + dedicated CTA): `https://www.instagram.com/misa.bloomstudio?utm_source=qr&igsh=MzA0OWFxMnAxYW1k`

## Pages

### Shared: Header & Footer
- Header: logo, nav links (Home / Shop / About / Contact), Instagram icon link
  (opens in new tab), persistent "WhatsApp Us" button.
- Footer: logo, short tagline, WhatsApp + Instagram links, simple copyright line.

### Home (`/`)
1. Hero: full-bleed image (`bouquet flower.jpeg` or `rose bucket insta.png`),
   tagline "Blooming beauty, one stitch at a time," two CTAs: "Explore Shop"
   (routes to `/shop`) and "Chat on WhatsApp" (external link).
2. Category strip: Bouquets / Bags / Quran Covers / Gajra, each linking to the
   Shop page filtered to that category.
3. Featured products: 3-4 product cards pulled from `products.js`.
4. Instagram teaser: a few images + "Follow @misa.bloomstudio" button.

### Shop (`/shop`)
- Filter tabs by category (All / Bouquets / Bags / Quran Covers / Gajra).
- Grid of all 7 products. Each card: image, name, one-line description,
  "Order via WhatsApp" button (no price shown — custom/handmade pricing).

### About (`/about`)
- Brand story section: handmade-with-love positioning, Pakistan-based crochet
  studio, using workspace/texture photos as supporting imagery.

### Contact (`/contact`)
- Two large CTA cards side by side: WhatsApp and Instagram.
- "How ordering works" 3-step strip: 1) Message us on WhatsApp/Instagram,
  2) Confirm design, color & price, 3) Handmade & delivered to you.

## Visual Design System — "Warm Boho Cottage"

- **Colors**: ivory background `#FBF6EE`, warm brown text/accent `#6B4F3B`
  (matches logo ink), dusty rose accent `#C97B84` (buttons/highlights), soft
  gold accent `#B8935A` (borders/details), charcoal-brown body text. WhatsApp
  CTAs use WhatsApp's brand green intentionally, as the one high-recognition
  exception to the palette.
- **Typography**: serif/script display font (Playfair Display or Cormorant,
  Google Fonts) for headings, clean sans-serif (Poppins or Inter) for body
  text.
- **Components**: rounded soft-shadow product cards, thin floral/line section
  dividers, generous whitespace, subtle scroll-in fade/slide animations.
  Photos get soft rounded corners + subtle shadow for a curated-lookbook feel.

## Out of Scope

- No cart/checkout/payment integration
- No CMS or admin panel — product list is a static data file
- No backend/database
- No prices shown on products (contact-for-price model)
