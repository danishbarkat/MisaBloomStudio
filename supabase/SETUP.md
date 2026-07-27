# Supabase Setup — MisaBloom Studio

Status as of 2026-07-27: the backend is **live and verified**.

- Project ref: `ynvcsueczxkkqiganvys` (region `ap-northeast-2`)
- URL: `https://ynvcsueczxkkqiganvys.supabase.co`
- Applied: all migrations in `supabase/migrations/` (schema + RLS,
  `product-media` storage bucket + policies, seed of the 8 original
  products and site content).
- Verified: anonymous read works; anonymous writes are rejected by RLS;
  authenticated insert/delete and storage upload/delete work.

## Local dev

Create `.env` (gitignored) in the repo root:

```
VITE_SUPABASE_URL=https://ynvcsueczxkkqiganvys.supabase.co
VITE_SUPABASE_ANON_KEY=<the publishable key, sb_publishable_...>
```

The publishable/anon key is safe for the browser — Row-Level Security is the
security boundary. The **secret key, service_role key, and database password
must never be committed** to this repo (it is public) or shipped to the
frontend.

## Re-applying / evolving the schema

Add a new file under `supabase/migrations/` (timestamp-prefixed), then:

```bash
npx supabase db push --db-url "postgresql://postgres.ynvcsueczxkkqiganvys:<PERCENT-ENCODED-DB-PASSWORD>@aws-1-ap-northeast-2.pooler.supabase.com:5432/postgres"
```

Migrations are idempotent where it matters (seeds use
`on conflict do nothing`), and `db push` tracks what has already run.

If a storage migration ever fails with "must be owner of table objects",
create the bucket/policies from Dashboard → Storage instead (bucket
`product-media`, public; read for everyone, insert/update/delete for
authenticated only).

## One-time dashboard steps — status

1. **Admin user: DONE** (2026-07-27) — `misa.bloomstudio@gmail.com`,
   created via the auth admin API, login verified. To reset the password
   later: Dashboard → Authentication → Users → the user → Reset password.
2. **Public sign-ups: DISABLED** (2026-07-27) — verified: the signup
   endpoint returns `signup_disabled`. This is what makes
   "authenticated = admin" true; do not re-enable.
3. Still recommended: rotate the database password (Project Settings →
   Database) if it has ever been shared over chat/email.

## Security model

- `products` and `site_content`: `select` for everyone; `insert`/`update`/
  `delete` for `authenticated` only.
- Storage bucket `product-media`: public read; writes for `authenticated`
  only; 50MB/file cap; images and videos only.
- With sign-ups disabled, the single admin user is the only possible
  authenticated identity.
