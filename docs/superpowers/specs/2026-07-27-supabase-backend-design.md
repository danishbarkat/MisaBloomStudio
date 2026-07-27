# Supabase Backend — Design Spec

Date: 2026-07-27

## Purpose

Replace the interim, local-only IndexedDB storage (see
`2026-07-24-admin-dashboard-design.md`, which explicitly deferred this phase)
with a real shared backend so that products and site text edited in the admin
dashboard are visible to every visitor on every device. This is the
prerequisite for buying a domain and going live.

## What Changes vs. the Interim Phase

| Concern | Interim (IndexedDB) | This phase (Supabase) |
| --- | --- | --- |
| Products + site text | Per-browser IndexedDB | Hosted Postgres, shared by all visitors |
| Uploaded images/videos | Blobs inside IndexedDB | Supabase Storage bucket, served by CDN URL |
| Admin login | Hard-coded client-side credentials (soft gate) | Supabase Auth (email + password), server-verified |
| Who sees admin edits | Only the same browser | Everyone |

The hard-coded credentials in `src/lib/auth.js` are deleted entirely. They
were committed to a public GitHub repo and must be treated as burned; the new
admin password is unrelated and lives only in Supabase Auth.

## Account & Infrastructure Decisions

- **Account ownership:** the Supabase project lives on the client's (Shariq's)
  own account, so the client owns their data and free tier outright.
  Setup is driven via a personal access token + the Supabase CLI.
- **Region:** the project was created in `ap-northeast-2` (Seoul). Mumbai
  (`ap-south-1`) would be nearer the Pakistan audience; acceptable either way
  since the public pages make one small read per load.
- **Tier:** free tier. Fits comfortably: 500MB database, 1GB storage,
  50K monthly active users (we have 1 admin), unlimited API requests.
- **Public sign-ups are disabled** at the project level. The only account
  that can ever authenticate is the single admin user we create. This is what
  makes the simple "authenticated may write" RLS policies safe.

## Database Schema

Two tables, mirroring the two IndexedDB keys.

`products` — one row per product:

- `id text primary key` — keeps the existing id scheme (seed slugs like
  `rose-bouquet`; `crypto.randomUUID()` for admin-created products), so
  `/shop/:id` routes and the recently-viewed localStorage list keep working.
- `name text not null`
- `category text not null` — free text; Shop filter tabs are already derived
  from whatever categories exist.
- `description text not null default ''`
- `rating numeric not null default 0`, `review_count integer not null default 0`
- `size_guide text not null default ''`
- `colors jsonb not null default '[]'` — `[{ name, hex }]`
- `images jsonb not null default '[]'` — array of URL strings (storage public
  URLs for uploads; site-relative `/...` paths for the seeded originals)
- `videos jsonb not null default '[]'` — array of URL strings
- `created_at timestamptz not null default now()` — also the sort order

`site_content` — exactly one row (`id integer primary key check (id = 1)`)
with `hero_title`, `hero_subtitle`, `about_title`, `about_body`,
`contact_title`, `contact_subtitle`, `footer_tagline` (all `text`), and
`updated_at`. Defaults are today's live copy, seeded by the migration.

Row-Level Security on both tables: `select` for everyone (anon included);
`insert`/`update`/`delete` for `authenticated` only. With sign-ups disabled,
"authenticated" means "the admin".

## Storage

One public bucket, `product-media`:

- 50MB per-file limit (matches the existing client-side video cap) and an
  image/video MIME allowlist, enforced by the bucket itself.
- Public read; `insert`/`update`/`delete` on the bucket for `authenticated`
  only (policies on `storage.objects`).
- Upload path: `products/<uuid>.<ext>`. The app stores the resulting public
  URL in the product row — public pages just render `<img src>` /
  `<video src>` with no blob plumbing.

The 8 seeded products keep referencing their existing images in the app's
`public/` folder; only new admin uploads go to the bucket.

## App Changes

New dependency: `@supabase/supabase-js`. Removed dependency: `idb-keyval`.
Config via `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (`.env`, gitignored;
`.env.example` committed). The anon key is public by design; RLS is the
security boundary.

- `src/lib/supabase.js` (new) — creates the client; throws a descriptive
  error at startup if env vars are missing.
- `src/lib/db.js` — same exported surface, Supabase implementation:
  `loadProducts` (select, mapped snake→camel), per-row `insertProduct` /
  `updateProductRow` / `deleteProductRow` (replacing save-the-whole-array),
  `loadSiteContent` / `saveSiteContent` (single-row select / upsert), and
  `uploadProductMedia(file)` → public URL.
- `src/hooks/useProducts.js` — same API (`products`, `loading`, `addProduct`,
  `updateProduct`, `deleteProduct`), now calling the per-row functions.
- `src/hooks/useAdminAuth.js` — Supabase session: `getSession()` +
  `onAuthStateChange`, `login(email, password)` via `signInWithPassword`,
  `logout()` via `signOut`. Exposes `loading` so route guarding can wait.
- `RequireAdminAuth` — renders nothing until the session check resolves
  (prevents a redirect flash on refresh), then redirects to `/admin/login`
  if unauthenticated.
- `AdminLogin` — username field becomes an email field.
- `AdminProductForm` — on save, uploads any newly selected files to the
  bucket first, then writes the product row with the final URL lists.
  Pre-upload previews still use `useObjectUrls` on the local `File`s.
  Save button shows a disabled "Saving…" state during upload. `imageBlobs` /
  `videoBlobs` fields disappear from the product shape.
- Public pages (`ProductCard`, `ProductDetail`, `AdminProductList` thumb) —
  read plain URL arrays; all blob/object-URL handling for stored media is
  deleted. `useObjectUrl` (singular) becomes unused and is removed.
- `src/lib/auth.js` + its test — deleted (hard-coded credentials).

Failure handling stays proportionate to the site: data-layer functions throw
on Supabase errors; the product form catches and shows an inline error
instead of losing the user's input; public pages show the existing loading
state and an empty-catalog state if the fetch fails.

## Migrations & Seeding

`supabase/migrations/` (Supabase CLI format), applied with `supabase db push`:

1. `..._init.sql` — tables, RLS policies, storage bucket + policies.
2. `..._seed.sql` — the 8 existing products and the site-content row, as
   idempotent inserts (`on conflict do nothing`), so existing copy and
   catalog survive the migration unchanged.

## Setup Runbook (token day)

`supabase/SETUP.md` documents the exact steps once the client's personal
access token is available: create project via CLI → link → `db push` →
create the admin user → disable public sign-ups → write `.env`. One-time,
scriptable, ~10 minutes.

## Out of Scope (this phase)

- Domain purchase, hosting and deployment (next phase — the app remains a
  static Vite build that can deploy anywhere).
- Orders/checkout — purchasing stays via WhatsApp by design.
- Multi-admin accounts or roles.
- Image optimization/resizing pipelines.
- Editing WhatsApp/Instagram links (unchanged from previous phase).
