-- Tutup kolom reseller_price dari kunci publik (anon) dan akun biasa.
--
-- Jalankan SETELAH kode yang tidak lagi membaca reseller_price lewat kunci
-- publik sudah tayang. Kalau lebih dulu, atau kalau situs dikembalikan ke
-- versi sebelum itu, halaman toko gagal membaca produk dan menampilkan
-- produk contoh.
--
-- Kolom baru di public.products tidak otomatis terbaca publik. Sesudah
-- menambah kolom yang dipakai halaman toko, jalankan berkas ini lagi.
do $$
declare
  cols text;
begin
  select string_agg(quote_ident(column_name), ', ' order by ordinal_position)
    into cols
    from information_schema.columns
   where table_schema = 'public'
     and table_name = 'products'
     and column_name <> 'reseller_price';

  revoke select on public.products from anon, authenticated;
  execute format('grant select (%s) on public.products to anon, authenticated', cols);
end $$;
