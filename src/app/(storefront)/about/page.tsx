import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Globe2, Users } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Juragan Grosir adalah toko kacamata ecer dan grosir dari Jember, Jawa Timur. Bisa beli satuan, harga turun otomatis mulai 6 pcs per warna.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <PageHeader
        eyebrow="Cerita Kami"
        title="Toko kacamata ecer dan grosir dari Jember."
        description="Kami menjual kacamata hitam, anti radiasi, dan photochromic. Beli satu bisa, beli banyak lebih murah."
        breadcrumbs={[{ label: "Tentang Kami" }]}
      />

      <div style={{ padding: "80px 8%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 24, marginBottom: 80 }}>
          {[
            {
              icon: Users,
              title: "10.000+ pelanggan",
              desc: "Sudah berbelanja di Juragan Grosir, ecer maupun grosir.",
            },
            {
              icon: Award,
              title: "Pilihan lengkap",
              desc: "Kacamata hitam, anti radiasi, dan photochromic untuk pria, wanita, dan anak.",
            },
            {
              icon: Globe2,
              title: "Ongkir jelas",
              desc: "Ongkir dihitung otomatis sesuai alamat Anda saat checkout.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} style={{ padding: 40, background: "var(--surface)", border: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
              <div style={{ width: 48, height: 48, background: "var(--bg2)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)", marginBottom: 24 }}>
                <Icon style={{ width: 20, height: 20 }} />
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--text)", marginBottom: 12 }}>{title}</div>
              <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 64 }} className="lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: "var(--text)", marginBottom: 32 }}>
              Cara kerja kami
            </h2>
            <div style={{ fontSize: 15, color: "var(--text-muted)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 20 }}>
              <p>
                Pilih model dan warna di katalog, lalu tentukan jumlahnya. Potongan harga grosir langsung terhitung, tanpa perlu tawar-menawar.
              </p>
              <p>
                Untuk yang ingin berjualan lagi, ada program reseller. Setelah pendaftaran disetujui, harga reseller berlaku mulai 6 pcs per produk dan warna.
              </p>
              <p>
                Kami berbasis di Kabupaten Jember, Jawa Timur. Kalau ada pertanyaan soal produk atau pesanan, hubungi kami lewat WhatsApp.
              </p>
            </div>
            <Link
              href="/wholesale"
            className="btn btn-primary"
              style={{
                display: "inline-flex", alignItems: "center", gap: 8, marginTop: 40,
                textDecoration: "none",
                padding: "0 24px", height: 44, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase",
                fontWeight: 500
              }}
            >
              Jadi Reseller <ArrowRight style={{ width: 14, height: 14 }} />
            </Link>
          </div>

          <div style={{ padding: 48, background: "var(--surface)", border: "1px solid var(--border)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "var(--text)", marginBottom: 32 }}>Nilai-nilai kami</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 32 }}>
              {[
                {
                  title: "Harga terbuka",
                  desc: "Harga ecer dan harga grosir tertulis di setiap halaman produk.",
                },
                {
                  title: "Bisa dikembalikan",
                  desc: "Retur diterima dalam 7 hari setelah barang sampai, selama belum dipakai dan masih dalam kemasan asli.",
                },
                {
                  title: "Satu atau banyak, sama-sama dilayani",
                  desc: "Tidak ada minimal belanja untuk harga ecer. Harga grosir mulai 6 pcs per warna.",
                },
              ].map((v) => (
                <li key={v.title} style={{ paddingLeft: 24, borderLeft: "2px solid var(--gold)" }}>
                  <div style={{ fontSize: 16, fontWeight: 500, color: "var(--text)", marginBottom: 8 }}>{v.title}</div>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.6 }}>
                    {v.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
