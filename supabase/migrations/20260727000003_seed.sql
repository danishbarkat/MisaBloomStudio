-- Seed the catalog with the 8 original products (same data as
-- src/data/products.js) and the site content with today's live copy.
-- Idempotent: safe to re-run, never overwrites admin edits.
-- Staggered created_at keeps the original display order.

insert into public.products (id, name, category, description, images, created_at) values
  (
    'rose-bouquet',
    'Crochet Rose Bouquet',
    'bouquets',
    'A handmade bouquet of crochet roses, wrapped and ribboned — a keepsake that never wilts.',
    '["/bouquet flower.jpeg"]'::jsonb,
    timestamptz '2026-07-24 12:00:00+00'
  ),
  (
    'red-rose-bunch',
    'Red Rose Bunch',
    'bouquets',
    'A full bunch of deep red crochet roses on a matching doily base, handmade with love.',
    '["/rose bucket insta.png"]'::jsonb,
    timestamptz '2026-07-24 12:01:00+00'
  ),
  (
    'gajra',
    'Crochet Gajra',
    'gajra',
    'Soft crochet gajra strands in ivory and crimson, a wearable everlasting bloom.',
    '["/Gajray.png"]'::jsonb,
    timestamptz '2026-07-24 12:02:00+00'
  ),
  (
    'brown-macrame-bag',
    'Brown Macrame Bag',
    'bags',
    'A woven crossbody bag with a tasseled drop and braided strap, finished in warm brown.',
    '["/Brown Mecrame bag.png"]'::jsonb,
    timestamptz '2026-07-24 12:03:00+00'
  ),
  (
    'navy-macrame-bag',
    'Navy Quilted Bag',
    'bags',
    'A structured quilted crossbody in deep navy with a gold chain strap.',
    '["/Mecrsme Bag.png"]'::jsonb,
    timestamptz '2026-07-24 12:04:00+00'
  ),
  (
    'red-rose-bag',
    'Red Rose Bag',
    'bags',
    'A statement bag shaped like a blooming crochet rose, with a gold ring handle and chain strap.',
    '["/RED ROSE BAG.png"]'::jsonb,
    timestamptz '2026-07-24 12:05:00+00'
  ),
  (
    'khizra-quran-cover',
    'Khizra Floral Quran Cover',
    'quran-covers',
    'A soft crochet Quran cover with delicate floral detailing, handmade for everyday use.',
    '["/Khizra Quran Cover.png"]'::jsonb,
    timestamptz '2026-07-24 12:06:00+00'
  ),
  (
    'kaba-quran-cover',
    'Divine Protection Quran Cover',
    'quran-covers',
    'A black and gold crochet Quran cover inspired by the Kaaba, with a crescent moon detail.',
    '["/Quran Cover Kaba.png"]'::jsonb,
    timestamptz '2026-07-24 12:07:00+00'
  )
on conflict (id) do nothing;

insert into public.site_content (
  id,
  hero_title,
  hero_subtitle,
  about_title,
  about_body,
  contact_title,
  contact_subtitle,
  footer_tagline
) values (
  1,
  'Blooming beauty, one stitch at a time.',
  'Handmade crochet bouquets, bags, gajra and Quran covers — made with love in every stitch.',
  'Handmade with love, stitch by stitch.',
  'MisaBloom Studio is a home-based crochet studio creating one-of-a-kind bouquets, bags, gajra and Quran covers. Every piece starts as a single strand of yarn and is shaped by hand into something meant to be kept, gifted, and loved for years — no two pieces are ever quite the same.',
  'Let''s Create Something Beautiful',
  'Reach out — we typically reply within a few hours.',
  'Blooming beauty, one stitch at a time.'
)
on conflict (id) do nothing;
