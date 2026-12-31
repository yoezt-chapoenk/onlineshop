import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import {
  getAllProductSlugs,
  getProductBySlug,
  getProductSlugBySku,
  getRelatedProductSummaries,
} from "@/lib/data";
import ProductDetailClient from "./ProductDetailClient";
import ProductCard from "@/components/products/ProductCard";
import JsonLd from "@/components/seo/JsonLd";
import { CANONICAL_URL, SITE_NAME } from "@/lib/constants";

export const revalidate = 3600; // revalidate every hour

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Produk tidak ditemukan" };
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      url: `/shop/${product.slug}`,
      type: "website",
      siteName: SITE_NAME,
      locale: "id_ID",
      images: product.imageUrls?.slice(0, 1),
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    // Slugs used to end with the product code (…-e75); forward those links.
    const code = slug.split("-").at(-1) ?? "";
    const currentSlug = await getProductSlugBySku(`JG-${code.toUpperCase()}`);
    if (currentSlug && currentSlug !== slug) {
      permanentRedirect(`/shop/${currentSlug}`);
    }
    notFound();
  }

  const related = await getRelatedProductSummaries(product, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    ...(product.imageUrls && product.imageUrls.length > 0 && { "image": product.imageUrls }),
    "description": product.shortDescription,
    "sku": product.sku,
    "brand": {
      "@type": "Brand",
      "name": "Juragan Grosir"
    },
    "offers": {
      "@type": "Offer",
      "url": `${CANONICAL_URL}/shop/${product.slug}`,
      "priceCurrency": "IDR",
      "price": product.retailPrice,
      "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    },
    ...(product.reviewCount > 0 && {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.rating,
        "reviewCount": product.reviewCount
      }
    })
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { name: "Beranda", path: "/" },
      { name: "Belanja", path: "/shop" },
      { name: product.categoryLabel, path: `/collections/${product.category}` },
      { name: product.name, path: `/shop/${product.slug}` },
    ].map((crumb, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": crumb.name,
      "item": `${CANONICAL_URL}${crumb.path}`,
    })),
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <section style={{ borderBottom: "1px solid var(--border)", padding: "120px 8% 24px" }}>
        <nav aria-label="Breadcrumb">
          <ol style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)" }}>
            <li>
              <Link href="/" style={{ color: "inherit", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
                <Home style={{ width: 14, height: 14 }} />
              </Link>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ChevronRight style={{ width: 14, height: 14, color: "var(--border)" }} />
              <Link href="/shop" className="link-muted" style={{ color: "inherit", textDecoration: "none" }}>
                Belanja
              </Link>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ChevronRight style={{ width: 14, height: 14, color: "var(--border)" }} />
              <Link href={`/collections/${product.category}`} className="link-muted" style={{ color: "inherit", textDecoration: "none" }}>
                {product.categoryLabel}
              </Link>
            </li>
            <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ChevronRight style={{ width: 14, height: 14, color: "var(--border)" }} />
              <span style={{ color: "var(--text)" }}>
                {product.name}
              </span>
            </li>
          </ol>
        </nav>
      </section>

      <div style={{ padding: "40px 8% 64px" }}>
        <ProductDetailClient product={product} />

        {related.length > 0 && (
          <div style={{ marginTop: 96 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400, color: "var(--text)", marginBottom: 32 }}>
              Anda mungkin juga suka
            </h2>
            <div className="related-grid">
              {related.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
