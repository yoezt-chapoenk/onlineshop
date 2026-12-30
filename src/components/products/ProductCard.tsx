import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/lib/types";
import { formatRupiah } from "@/lib/format";
import { GlassesPlaceholder } from "@/components/ui/GlassesPlaceholder";
import { FRAME_COLOR } from "@/lib/frame-colors";
import AddToBagButton from "./AddToBagButton";

interface Props {
  product: ProductSummary;
  className?: string;
}

// next/image menolak domain di luar next.config, dan satu foto seperti itu
// akan menggagalkan seluruh katalog. Foto dari domain lain dimuat apa adanya.
const OPTIMIZED_IMAGE_PREFIX = "https://img.juragangrosir.com/";

export default function ProductCard({ product, className }: Props) {
  const tag = product.isNewArrival
    ? "New"
    : product.isBestSeller
    ? "Bestseller"
    : null;

  return (
    <div className={`product-card ${className ?? ""}`.trim()}>
      <Link
        href={`/shop/${product.slug}`}
        style={{ textDecoration: "none", display: "block" }}
      >
        <div className="product-card-media">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: 120,
            }}
          >
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                unoptimized={!product.imageUrl.startsWith(OPTIMIZED_IMAGE_PREFIX)}
                style={{ objectFit: "contain", padding: 16 }}
              />
            ) : (
              <GlassesPlaceholder
                color={FRAME_COLOR[product.frameColor] ?? "var(--frame-dark)"}
                shape={product.frame}
                width={220}
                height={110}
              />
            )}
          </div>
          {tag && (
            <div
              style={{
                position: "absolute",
                top: 16,
                left: 16,
                background: tag === "New" ? "var(--gold)" : "var(--surface2)",
                color: tag === "New" ? "var(--bg)" : "var(--gold)",
                fontSize: 9,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "4px 10px",
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          )}
          <div className="product-card-overlay">
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--text)",
                border: "1px solid rgba(242,237,230,0.3)",
                padding: "10px 24px",
              }}
            >
              Quick View
            </span>
          </div>
        </div>
      </Link>

      <div
        style={{
          padding: "18px 0 0",
          display: "flex",
          gap: 12,
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 17,
              fontWeight: 400,
              color: "var(--text)",
              marginBottom: 2,
            }}
          >
            {product.name}
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--text-muted)",
              letterSpacing: "0.08em",
            }}
          >
            {product.categoryLabel}
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 16, color: "var(--gold)", fontWeight: 400 }}>
            {formatRupiah(product.retailPrice)}
          </div>
          {product.hasVariants ? (
            <Link
              href={`/shop/${product.slug}`}
              className="product-card-cta"
              style={{
                marginTop: 6,
                display: "inline-block",
                fontSize: 10,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--text-dim)",
                fontFamily: "var(--font-sans)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              View Options
            </Link>
          ) : (
            <AddToBagButton
              product={product}
              className="product-card-cta"
            />
          )}
        </div>
      </div>
    </div>
  );
}
