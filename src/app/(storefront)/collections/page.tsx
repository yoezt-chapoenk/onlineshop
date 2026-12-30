import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { collectionPhoto } from "@/lib/collections";
import { getCategories } from "@/lib/data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Koleksi",
  description:
    "Telusuri koleksi Juragan Grosir: kacamata hitam, anti radiasi, dan photochromic, dengan harga ecer dan grosir.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const categories = await getCategories();

  return (
    <div style={{ paddingTop: 64, minHeight: "100vh", background: "var(--bg)" }}>
      <div style={{ padding: "60px 8% 48px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ fontSize: 10, letterSpacing: "0.28em", color: "var(--gold)", textTransform: "uppercase", marginBottom: 10 }}>JURAGAN GROSIR</div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 56px)", fontWeight: 400, color: "var(--text)" }}>Koleksi</h1>
      </div>
      <div style={{ padding: "64px 8%" }}>
        {categories.map((col) => {
          const photo = collectionPhoto(col.slug);
          return (
          <Link key={col.slug} href={`/collections/${col.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
            <div className="card-hover grid grid-cols-1 md:grid-cols-2" style={{
              gap: 0, marginBottom: 2, cursor: "pointer",
              background: "var(--surface)"
            }}>
              
              <div style={{ padding: "64px 8%", display: "flex", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: "0.22em", color: "var(--gold-dim)", textTransform: "uppercase", marginBottom: 8 }}>
                    {col.productCount} model
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 3vw, 48px)", fontWeight: 400, color: "var(--text)", marginBottom: 12 }}>
                    {col.name}
                  </h2>
                  <p style={{ fontSize: 14, color: "var(--text-muted)", marginBottom: 28, lineHeight: 1.6 }}>{col.description}</p>
                  <span style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)", borderBottom: "1px solid var(--gold-dim)", paddingBottom: 2 }}>
                    Lihat Produk →
                  </span>
                </div>
              </div>
              
              {photo && (
                <div style={{ position: "relative", aspectRatio: "4 / 3" }}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 42vw, 84vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )}
            </div>
          </Link>
          );
        })}
      </div>
    </div>
  );
}
