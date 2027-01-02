import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/organization";
import {
  CANONICAL_URL,
  SHOPEE_URL,
  SITE_DESCRIPTION,
  STORE_ADDRESS,
  STORE_HOURS,
  STORE_PHONE,
  TIKTOK_URL,
  whatsappLink,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Juragan Grosir adalah supplier kacamata di Jember, Jawa Timur, yang melayani pembelian grosir untuk toko, reseller, dan penjual online.",
  alternates: { canonical: "/about" },
};

const TEAM = [
  { name: "Ahmad Fairozi", role: "Chief Executive Officer (CEO)", url: "https://www.facebook.com/ochy.penbull" },
  { name: "M Yusuf Nur", role: "Chief Technology Officer (CTO)", url: "https://www.facebook.com/myusufnur994" },
  { name: "Trinil Eka", role: "Chief Financial Officer (CFO)", url: "https://www.facebook.com/trinil13" },
  { name: "Amin Tohari", role: "Chief Operating Officer (COO)", url: "https://www.facebook.com/iqbaale.synyster" },
  { name: "Dwi Kurniawati", role: "Chief Marketing Officer (CMO)", url: "https://www.facebook.com/dwi.kurniawati.796569" },
];

const HISTORY = [
  { year: "2022", text: "Ahmad Fairozi mulai berjualan di TikTok dan Shopee, tanpa stok barang dan dengan modal pemasaran Rp2 juta." },
  { year: "2025", text: "Mulai melayani pembelian grosir." },
  { year: "Sekarang", text: "Memiliki dua gudang dan lebih dari 80 model kacamata." },
];

const MISSION = [
  "Menjaga kualitas barang melalui dua kali pemeriksaan.",
  "Mencantumkan harga secara terbuka.",
  "Memperluas jaringan & Mitra di berbagai kota, supaya kacamata grosir lebih mudah dijangkau.",
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${CANONICAL_URL}/about`,
  url: `${CANONICAL_URL}/about`,
  name: "Tentang Juragan Grosir",
  inLanguage: "id-ID",
  mainEntity: {
    ...organizationJsonLd,
    employee: TEAM.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      sameAs: m.url,
    })),
  },
};

const PRODUCTS = [
  {
    title: "Kacamata hitam",
    href: "/collections/sunglasses",
    desc: "Koleksi terbanyak, dengan model kotak, bulat, oval, dan cat eye, termasuk kacamata anak.",
  },
  {
    title: "Kacamata anti radiasi",
    href: "/collections/blue-light",
    desc: "Untuk pemakaian di depan layar.",
  },
  {
    title: "Kacamata photochromic",
    href: "/collections/eyeglasses",
    desc: "Yang menggelap saat terkena sinar matahari.",
  },
];

const heading: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(26px, 3vw, 36px)",
  fontWeight: 400,
  color: "var(--text)",
  marginBottom: 20,
};

const body: React.CSSProperties = { fontSize: 15, color: "var(--text-muted)", lineHeight: 1.8 };

const link: React.CSSProperties = { textDecoration: "underline", textUnderlineOffset: 4 };

export default function AboutPage() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <JsonLd data={aboutJsonLd} />
      <PageHeader
        eyebrow="About Us"
        title="Tentang Juragan Grosir"
        description={SITE_DESCRIPTION}
        breadcrumbs={[{ label: "Tentang Kami" }]}
      />

      <div style={{ padding: "80px 8%" }}>
        <section style={{ maxWidth: 760, marginBottom: 72 }}>
          <h2 style={heading}>Siapa kami</h2>
          <p style={body}>
            Juragan Grosir adalah supplier kacamata di Jember, Jawa Timur, yang mulai berjualan kacamata sejak 2022. Melalui situs ini, kami melayani pembelian grosir untuk toko, reseller, dan penjual online. Hingga kini, lebih dari 10.000 pelanggan telah berbelanja di Juragan Grosir.
          </p>
        </section>

        <section style={{ maxWidth: 760, marginBottom: 72 }}>
          <h2 style={heading}>Perjalanan kami</h2>
          <p style={body}>
            Sebelum menjual kacamata, kami pernah memasok bibit tanaman serta menjadi reseller pakaian dan makanan ringan. Pada 2022 kami beralih ke kacamata karena dibutuhkan sepanjang waktu, terutama oleh anak muda.
          </p>
          <dl style={{ margin: "28px 0 0" }}>
            {HISTORY.map((h) => (
              <div key={h.year} style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: 16, padding: "16px 0", borderTop: "1px solid var(--border)" }}>
                <dt style={{ fontSize: 15, fontWeight: 600, color: "var(--text)" }}>{h.year}</dt>
                <dd style={{ ...body, margin: 0 }}>{h.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section style={{ marginBottom: 72 }}>
          <h2 style={heading}>Produk kami</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 24 }}>
            {PRODUCTS.map((p) => (
              <div key={p.href} style={{ padding: 32, background: "var(--surface)", border: "1px solid var(--border)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 400, marginBottom: 12 }}>
                  <Link href={p.href} className="link-gold">{p.title}</Link>
                </h3>
                <p style={{ fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={{ maxWidth: 760, marginBottom: 72 }}>
          <h2 style={heading}>Pemeriksaan barang</h2>
          <p style={body}>
            Setiap kacamata diperiksa dua kali: saat berada di gudang dan sekali lagi sebelum dikirim.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 64, marginBottom: 72 }}>
          <section>
            <h2 style={heading}>Visi</h2>
            <p style={body}>
              Menjadi supplier kacamata untuk toko dan penjual online di seluruh Indonesia.
            </p>
          </section>
          <section>
            <h2 style={heading}>Misi</h2>
            <ul style={{ ...body, margin: 0, paddingLeft: 20, listStyle: "disc" }}>
              {MISSION.map((m) => (
                <li key={m} style={{ marginBottom: 8 }}>{m}</li>
              ))}
            </ul>
          </section>
        </div>

        <section style={{ marginBottom: 72 }}>
          <h2 style={heading}>Tim kami</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "24px 32px" }}>
            {TEAM.map((m) => (
              <li key={m.name}>
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="link-gold" style={{ ...link, fontSize: 16, fontWeight: 600 }}>{m.name}</a>
                <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 4 }}>{m.role}</div>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 64 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
            <section>
              <h2 style={heading}>Ketentuan pembelian grosir</h2>
              <p style={body}>
                Harga grosir berlaku mulai 6 pcs untuk model dan warna yang sama, dan lebih murah lagi mulai 12 pcs. Harga setiap tingkat tercantum di halaman produk.
              </p>
            </section>

            <section>
              <h2 style={heading}>Program reseller</h2>
              <p style={body}>
                Reseller yang disetujui mendapat harga khusus mulai 6 pcs per produk dan warna. Pendaftaran ditinjau dalam 1–2 hari kerja.
              </p>
              <Link href="/wholesale#daftar-reseller" className="btn btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 28, textDecoration: "none" }}>
                Jadi Reseller <ArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </Link>
            </section>

            <section>
              <h2 style={heading}>Pengiriman dan pengembalian</h2>
              <p style={body}>
                <Link href="/legal/shipping" className="link-gold" style={link}>Ongkos kirim</Link> dihitung sesuai alamat saat checkout.{" "}
                <Link href="/legal/returns" className="link-gold" style={link}>Pengembalian</Link> diterima dalam 7 hari setelah barang sampai, selama belum dipakai dan masih dalam kemasan asli.
              </p>
            </section>
          </div>

          <section style={{ padding: "40px 32px", background: "var(--surface)", border: "1px solid var(--border)", alignSelf: "start" }}>
            <h2 style={heading}>Alamat dan kontak</h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 20, fontSize: 14, lineHeight: 1.7 }}>
              {[
                { label: "Alamat", value: STORE_ADDRESS },
                {
                  label: "WhatsApp",
                  value: (
                    <a href={whatsappLink("Halo Juragan Grosir, saya ingin bertanya.")} target="_blank" rel="noopener noreferrer" className="link-gold" style={link}>
                      {STORE_PHONE}
                    </a>
                  ),
                },
                { label: "Jam buka", value: `Senin sampai Sabtu, ${STORE_HOURS}. Kunjungan dengan janji temu.` },
              ].map((row) => (
                <div key={row.label}>
                  <dt style={{ color: "var(--text)", fontWeight: 600 }}>{row.label}</dt>
                  <dd style={{ margin: 0, color: "var(--text-muted)" }}>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p style={{ marginTop: 28, paddingTop: 24, borderTop: "1px solid var(--border)", fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>
              Pembelian satuan juga tersedia di{" "}
              <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className="link-gold" style={link}>Shopee</a> dan{" "}
              <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="link-gold" style={link}>TikTok</a> kami.
            </p>
            <p style={{ marginTop: 16, fontSize: 14, color: "var(--text-muted)", lineHeight: 1.7 }}>
              Lihat juga{" "}
              <Link href="/contact" className="link-gold" style={link}>Kontak</Link>,{" "}
              <Link href="/legal/privacy" className="link-gold" style={link}>Kebijakan Privasi</Link>, dan{" "}
              <Link href="/legal/terms" className="link-gold" style={link}>Syarat & Ketentuan</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
