# Alur rilis

`main` adalah satu-satunya branch yang dirilis ke www.juragangrosir.com.

1. Buat branch baru dari `main`.
2. Buka PR ke `main`. GitHub menjalankan `Periksa` (typecheck dan build), Vercel membuat alamat pratinjau.
3. Coba alamat pratinjau. Kalau env Preview memakai database produksi, pesanan percobaan akan masuk ke data asli.
4. Gabungkan PR. Vercel merilis `main` ke produksi.

Kalau rilis bermasalah: Vercel → Deployments → pilih rilis sebelumnya → **Instant Rollback**. Setelah itu perbaiki lewat PR baru. Rollback tidak mengembalikan isi database.

## Pindah dari branch lama (sekali saja)

Sampai langkah ini selesai, Vercel masih merilis `devin/1777409800-scaffold-juragan-grosir`. Urutannya penting: `main` di GitHub tertinggal dari branch itu, jadi jangan pindahkan branch produksi sebelum PR pertama digabung.

1. Gabungkan PR perbaikan ke `main`. Ini baru menghasilkan pratinjau, belum mengubah situs.
2. Vercel → Settings → Environment Variables, pastikan Production berisi semua variabel di `.env.example`. `NEXT_PUBLIC_SITE_URL` harus `https://www.juragangrosir.com`.
3. Jalankan `supabase/maintenance/reset-fake-ratings.sql` di Supabase, dan hapus produk percobaan `dddddd`.
4. Vercel → Settings → Environments → Production → Branch Tracking, ganti ke `main`.
5. Vercel → Deployments, buka deployment terbaru dari `main`, lalu **Promote to Production**.
6. GitHub → Settings → General, ganti default branch ke `main`. Tutup PR #1 dan jangan push lagi ke branch `devin/...`.
7. GitHub → Settings → Branches, wajibkan PR dan pemeriksaan `build` lolos untuk `main`.

## Cek setelah rilis

- Beranda, katalog, halaman produk, dan `/sitemap.xml` terbuka.
- `/admin` meminta login.
- Daftar, masuk, dan tautan email mengarah ke `www.juragangrosir.com`.
- Satu pesanan percobaan 6 pcs: harga grosir dan ongkir benar, lalu batalkan pesanannya.
