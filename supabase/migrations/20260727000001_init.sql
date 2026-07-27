-- MisaBloom Studio — initial schema
-- Products catalog + single-row site content, with RLS:
-- everyone can read, only the authenticated admin can write.
-- (Public sign-ups are disabled at the project level, so the only
-- "authenticated" user that can ever exist is the admin.)

create table public.products (
  id text primary key,
  name text not null,
  category text not null,
  description text not null default '',
  rating numeric not null default 0,
  review_count integer not null default 0,
  size_guide text not null default '',
  colors jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  videos jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table public.site_content (
  id integer primary key check (id = 1),
  hero_title text not null,
  hero_subtitle text not null,
  about_title text not null,
  about_body text not null,
  contact_title text not null,
  contact_subtitle text not null,
  footer_tagline text not null,
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.site_content enable row level security;

create policy "Public read products"
  on public.products for select
  using (true);

create policy "Admin insert products"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Admin update products"
  on public.products for update
  to authenticated
  using (true)
  with check (true);

create policy "Admin delete products"
  on public.products for delete
  to authenticated
  using (true);

create policy "Public read site content"
  on public.site_content for select
  using (true);

create policy "Admin insert site content"
  on public.site_content for insert
  to authenticated
  with check (true);

create policy "Admin update site content"
  on public.site_content for update
  to authenticated
  using (true)
  with check (true);
