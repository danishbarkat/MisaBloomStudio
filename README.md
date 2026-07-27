# MisaBloom Studio

Handmade crochet storefront (bouquets, bags, gajra, Quran covers) with an
admin panel at `/admin` for managing products and site text. Orders happen
via WhatsApp.

React + Vite frontend; Supabase (Postgres + Auth + Storage) backend.

## Development

```bash
npm install
cp .env.example .env   # fill in the Supabase URL + publishable/anon key
npm run dev
```

Backend setup (schema, storage bucket, admin user) is documented in
[supabase/SETUP.md](supabase/SETUP.md); the schema itself lives in
[supabase/migrations/](supabase/migrations/).

```bash
npm test         # vitest
npm run build    # production build to dist/
```
