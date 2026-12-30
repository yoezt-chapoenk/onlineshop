-- Hapus rating bawaan yang tidak berasal dari ulasan pembeli.
-- schema.sql memakai "on conflict do nothing", jadi produk yang sudah ada di
-- database tidak ikut berubah saat skema dijalankan ulang.

-- 1. Lihat dulu produk yang akan berubah.
select p.slug, p.rating, p.review_count
from public.products p
where (p.rating <> 0 or p.review_count <> 0)
  and not exists (select 1 from public.product_reviews r where r.product_id = p.id);

-- 2. Setelah daftarnya benar, jalankan bagian ini.
-- update public.products p
-- set rating = 0, review_count = 0
-- where (p.rating <> 0 or p.review_count <> 0)
--   and not exists (select 1 from public.product_reviews r where r.product_id = p.id);
