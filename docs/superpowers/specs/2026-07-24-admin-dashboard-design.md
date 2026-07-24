# Admin Dashboard — Design Spec

Date: 2026-07-24

## Purpose

Give the MisaBloom Studio owner a way to manage the site's product catalog
(add/edit/delete products, including photo and video) and edit key site text
(hero, about, contact, footer copy) without needing a developer for every
change.

## Scope for This Phase

This phase is an **interim, local-only** implementation, explicitly agreed
with the user as a stepping stone before a real backend is connected:

- All data (products + site text + uploaded images/videos) is stored in the
  visitor's own browser via IndexedDB. There is no server and no shared
  database yet.
- Consequence: changes made in the admin dashboard are visible only in the
  same browser they were made in. A real site visitor on another device will
  **not** see admin-added products or edited text until a real backend
  (e.g. Supabase: hosted Postgres + Auth + Storage) is connected in a future
  phase. This tradeoff was explicitly confirmed with the user.
- The login gate is a **soft gate only** — credentials are checked
  client-side with no server verification, so anyone with browser dev tools
  can bypass it or read the check. This is acceptable for now because there
  is no real backend or sensitive data behind it yet, but it must not be
  treated as real security. It must be replaced by server-side auth when the
  real backend phase happens.

## Tech Approach

- **Storage:** `idb-keyval` (a ~600-byte wrapper over the native IndexedDB
  API) for a simple async key/value store. Chosen over `localStorage`
  because localStorage caps out around 5-10MB (too small for video files);
  IndexedDB can store large Blobs directly.
- **Products store:** a single IndexedDB key holding an array of product
  records. On first app load, if this key is empty, it is seeded from the
  current static product list (the same 8 products already on the site) so
  existing content isn't lost.
- **Site content store:** a single IndexedDB key holding one object with all
  editable text fields, defaulting to today's copy if unset.
- **Blobs:** uploaded images/videos are stored as `Blob` objects directly on
  the product record (IndexedDB supports storing Blobs natively). Object URLs
  (`URL.createObjectURL`) are **not** persisted — they're regenerated at
  render time from the stored Blob via a small `useObjectUrl(blob)` hook,
  since blob: URLs become invalid after a page reload.
- **Products source of truth:** `Home` and `Shop` pages switch from
  importing the static `products.js` array directly to a `useProducts()`
  hook that reads from IndexedDB (seeded on first run). The existing
  `filterProductsByCategory` pure function is unchanged and reused.
- **Categories stay flexible:** the product form offers the 4 existing
  categories in a dropdown plus a "+ new category" text option. The Shop
  page's filter tabs are derived from whatever categories actually exist in
  the product list, so a newly-typed category automatically gets a working
  filter tab — no separate "manage categories" screen needed.
- **Auth:** a `useAdminAuth()` hook checks entered credentials against the
  fixed username/password (`misa.bloomstudio` / `Bl00m@shariq`), storing a
  logged-in flag in `sessionStorage` on success (cleared on browser/tab
  close, or via an explicit Logout button). A `RequireAdminAuth` wrapper
  component guards all `/admin/*` routes except `/admin/login`, redirecting
  to login if the flag isn't set.

## New Dependencies

- `idb-keyval` — IndexedDB wrapper, ~600 bytes gzipped.
- `react-router-dom` — already installed, reused for the new `/admin/*`
  routes.

## Pages & Flows

### `/admin/login`
Username + password fields, submit button, inline error message on wrong
credentials. On success, sets the auth flag and redirects to `/admin`.

### `/admin` (dashboard home)
Two cards: "Manage Products" (→ `/admin/products`) and "Edit Site Content"
(→ `/admin/content`), plus a Logout button. Reachable from the public site
via a small, low-visibility "Admin" link in the footer (not the main nav).

### `/admin/products`
Grid of existing products: thumbnail, name, category badge, Edit and Delete
buttons per card. "Add Product" button at the top. Delete requires an
inline confirm step (button turns into "Confirm delete?" before removing).

### `/admin/products/new` and `/admin/products/:id`
Form fields:
- Name (text, required)
- Category (dropdown of existing categories + "+ Add new category" option
  that reveals a text input)
- Description (textarea, required)
- Image upload (file input, `accept="image/*"`, live thumbnail preview of
  the selected file before saving; keeps existing image if left unchanged
  on edit)
- Video upload (file input, `accept="video/*"`, optional, live `<video
  controls>` preview of the selected file; capped at 50MB client-side with
  an inline error if exceeded, since a single browser's IndexedDB quota
  needs to hold everything)
- Save / Cancel buttons

### `/admin/content`
One form, grouped into sections matching the public pages:
- Home: hero title, hero subtitle
- About: about title, about story (textarea)
- Contact: contact headline, contact subtitle
- Footer: footer tagline

Single Save button updates the IndexedDB site-content record; the public
pages re-render with the new copy immediately (same browser/tab).

### Route Guarding
`RequireAdminAuth` wraps every `/admin/*` route except `/admin/login`. If the
session auth flag isn't set, it redirects to `/admin/login`.

## Out of Scope (this phase)

- Real backend / shared database (explicitly deferred — separate future
  phase)
- Server-side authentication
- Multi-user accounts or permissions (single fixed admin credential only)
- Image/video CDN or optimization
- Undo/version history for content edits
- Editing WhatsApp/Instagram links (they remain fixed constants, since
  changing them incorrectly could break the site's primary contact path)
