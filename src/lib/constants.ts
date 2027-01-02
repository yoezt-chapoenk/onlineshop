export const SITE_NAME = "Juragan Grosir";
export const SITE_TAGLINE = "Grosir Kacamata & Aksesoris";
/** Keterangan singkat toko: footer, /about, meta beranda, dan data untuk Google. */
export const SITE_DESCRIPTION =
  "Supplier kacamata & Aksesoris murah. Tersedia lebih dari 80 pilihan model dengan harga grosir, dari Jember ke seluruh Indonesia.";
// Read from NEXT_PUBLIC_SITE_URL so production sitemap, robots.txt,
// metadataBase OG-image URLs, and WhatsApp product share links all
// point to the real domain. Falls back to the example placeholder
// only for local dev when the env var is unset. Trailing slash is
// stripped to keep `${SITE_URL}/path` joins clean.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://juragangrosir.example.com"
).replace(/\/$/, "");

// Host yang dipakai untuk canonical, sitemap, robots, dan JSON-LD. Sengaja
// tidak dibaca dari NEXT_PUBLIC_SITE_URL: apex dialihkan ke www, sedangkan env
// itu juga dipakai untuk link auth Supabase.
export const CANONICAL_URL = "https://www.juragangrosir.com";

// Customer support — used by the floating WhatsApp button and contact CTAs.
// In production this should come from admin site_settings.
export const WHATSAPP_NUMBER = "6282251220020";
export const STORE_PHONE = "+62 822 5122 0020";
export const STORE_HOURS = "08.00–17.00 WIB";
export const SHOPEE_URL = "https://s.shopee.co.id/7Kzjj28ttD";
export const TIKTOK_URL = "https://vt.tiktok.com/ZS9mP5Bjr8nTs-ruBVv/";
export const STORE_ADDRESS = "Dusun Krajan 1, RT 002/008 Jombang, Kec. Jombang, Kab. Jember, Jawa Timur 68168";
export const STORE_ORIGIN_POSTAL_CODE = "68168";

export const NAV_LINKS = [
  { label: "Beranda", href: "/" },
  { label: "Belanja", href: "/shop" },
  { label: "Koleksi", href: "/collections" },
] as const;

export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/** Photos from this host go through the Next.js image optimizer. */
export const OPTIMIZED_IMAGE_PREFIX = "https://img.juragangrosir.com/";
