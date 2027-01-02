import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { getProductSummaries } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import { calculatePrice, RESELLER_MIN_QTY } from "@/lib/pricing";
import ResellerForm from "./ResellerForm";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Harga Grosir Kacamata",
  description:
    "Harga grosir kacamata mulai 6 pcs per model dan warna, lebih murah lagi mulai 12 pcs. Lihat contoh harga, cara memesan, dan pendaftaran reseller.",
  alternates: { canonical: "/wholesale" },
};

/** Produk contoh di tabel harga. Yang sudah tidak dijual dilewati. */
const SAMPLE_SLUGS = [
  "kacamata-hitam-oval-korea-unisex",
  "kacamata-hitam-kotak-klasik-pria-wanita",
  "kacamata-hitam-anak-bulat",
  "kacamata-anti-radiasi-bulat-ringan-unisex",
  "kacamata-photochromic-cat-eye-slim-2in1",
];

const QUANTITIES = [1, 6, 12];

const STEPS = [
  "Pilih model, warna, dan jumlah. Harga grosir terpasang otomatis.",
  "Isi alamat dan pilih kurir: JNE, J&T, atau Central Cargo. Ongkos kirim dihitung dari tujuan dan berat.",
  "Bayar lewat QRIS atau transfer bank, lalu kirim bukti pembayaran.",
];

const COMPARISON = [
  { label: "Pendaftaran", wholesale: "Tidak perlu", reseller: "Perlu, ditinjau 1–2 hari kerja" },
  {
    label: "Minimal",
    wholesale: "6 pcs per model dan warna",
    reseller: `${RESELLER_MIN_QTY} pcs per model dan warna`,
  },
  { label: "Harga", wholesale: "Tercantum di halaman produk", reseller: "Harga khusus setelah disetujui" },
];

const heading: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(26px, 3vw, 36px)",
  fontWeight: 400,
  color: "var(--text)",
  marginBottom: 20,
};

const body: React.CSSProperties = { fontSize: 15, color: "var(--text-muted)", lineHeight: 1.8 };

const tableBox: React.CSSProperties = {
  border: "1px solid var(--border)",
  background: "var(--surface)",
  overflowX: "auto",
};

const table: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "clamp(12px, 3.4vw, 14px)",
  lineHeight: 1.5,
  color: "var(--text)",
};

const cell: React.CSSProperties = { padding: "14px clamp(5px, 1.4vw, 16px)", textAlign: "left", verticalAlign: "top" };

const priceCell: React.CSSProperties = { ...cell, textAlign: "right", whiteSpace: "nowrap" };

const row: React.CSSProperties = { borderTop: "1px solid var(--border)" };

export default async function WholesalePage() {
  const products = await getProductSummaries();
  const samples = SAMPLE_SLUGS.flatMap(
    (slug) => products.find((p) => p.slug === slug) ?? [],
  );

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <PageHeader
        eyebrow="Wholesale"
        title="Harga Grosir Kacamata"
        description="Harga grosir berlaku mulai 6 pcs dan lebih murah lagi mulai 12 pcs, untuk model dan warna yang sama."
        breadcrumbs={[{ label: "Grosir" }]}
      />

      <div style={{ padding: "80px 8%" }}>
        {samples.length > 0 && (
          <section style={{ maxWidth: 860, marginBottom: 72 }}>
            <h2 style={heading}>Contoh harga per pcs</h2>
            <div style={tableBox}>
              <table style={table}>
                <thead style={{ background: "var(--bg2)", color: "var(--text-muted)" }}>
                  <tr>
                    <th scope="col" style={{ ...cell, fontWeight: 500 }}>Model</th>
                    {QUANTITIES.map((qty) => (
                      <th key={qty} scope="col" style={{ ...priceCell, fontWeight: 500 }}>{qty} pcs</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {samples.map((p) => (
                    <tr key={p.id} style={row}>
                      <th scope="row" style={{ ...cell, fontWeight: 400 }}>
                        <Link href={`/shop/${p.slug}`} className="link-gold">{p.name}</Link>
                      </th>
                      {QUANTITIES.map((qty) => (
                        <td key={qty} style={priceCell}>{formatRupiah(calculatePrice(p, qty).unitPrice)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link href="/shop" className="btn btn-primary" style={{ display: "inline-flex", marginTop: 28, textDecoration: "none" }}>
              Lihat semua model
            </Link>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: 64, marginBottom: 72 }}>
          <section>
            <h2 style={heading}>Cara menghitungnya</h2>
            <p style={body}>
              Jumlah dihitung per model dan warna. Contoh: 6 pcs hitam mendapat harga grosir, sedangkan 3 hitam dan 3 cokelat belum.
            </p>
          </section>
          <section>
            <h2 style={heading}>Cara memesan</h2>
            <ol style={{ ...body, margin: 0, paddingLeft: 20, listStyle: "decimal" }}>
              {STEPS.map((step) => (
                <li key={step} style={{ marginBottom: 8 }}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        <section style={{ maxWidth: 860, marginBottom: 72 }}>
          <h2 style={heading}>Grosir atau reseller?</h2>
          <div style={tableBox}>
            <table style={table}>
              <thead style={{ background: "var(--bg2)", color: "var(--text-muted)" }}>
                <tr>
                  <td style={cell} />
                  <th scope="col" style={{ ...cell, fontWeight: 500 }}>Grosir</th>
                  <th scope="col" style={{ ...cell, fontWeight: 500 }}>Reseller</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((c) => (
                  <tr key={c.label} style={row}>
                    <th scope="row" style={{ ...cell, fontWeight: 600 }}>{c.label}</th>
                    <td style={{ ...cell, color: "var(--text-muted)" }}>{c.wholesale}</td>
                    <td style={{ ...cell, color: "var(--text-muted)" }}>{c.reseller}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="daftar-reseller" style={{ maxWidth: 640, scrollMarginTop: 100 }}>
          <ResellerForm />
        </section>
      </div>
    </div>
  );
}
