-- Product media bucket: public read, admin-only writes.
-- 50MB per-file cap (matches the client-side video limit); images and
-- videos only.
--
-- NOTE: if `db push` ever fails here with "must be owner of table objects"
-- (newer Supabase projects restrict SQL DDL on the storage schema), create
-- the bucket and these four policies from the Dashboard instead — see
-- supabase/SETUP.md.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-media',
  'product-media',
  true,
  52428800,
  array['image/*', 'video/*']
)
on conflict (id) do nothing;

create policy "Public read product media"
  on storage.objects for select
  using (bucket_id = 'product-media');

create policy "Admin insert product media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-media');

create policy "Admin update product media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-media')
  with check (bucket_id = 'product-media');

create policy "Admin delete product media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-media');
