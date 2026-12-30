import type { MetadataRoute } from "next";
import { CANONICAL_URL } from "@/lib/constants";
import { getAllProductSlugs, getCategories } from "@/lib/data";
import { getPublicClient } from "@/lib/supabase/public";

export const revalidate = 3600; // revalidate sitemap every hour

const STATIC_PATHS = [
  "/",
  "/shop",
  "/collections",
  "/wholesale",
  "/affiliate",
  "/about",
  "/contact",
  "/legal/privacy",
  "/legal/terms",
  "/legal/returns",
  "/legal/shipping",
];

// lastModified hanya diisi bila tanggalnya nyata. Tabel products tidak punya
// kolom updated_at.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [productSlugs, categories, articles] = await Promise.all([
    getAllProductSlugs(),
    getCategories(),
    getPublishedArticles(),
  ]);

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${CANONICAL_URL}${path}` })),
    ...categories.map((c) => ({ url: `${CANONICAL_URL}/collections/${c.slug}` })),
    ...productSlugs.map((slug) => ({ url: `${CANONICAL_URL}/shop/${slug}` })),
    // /blog baru masuk setelah ada artikel yang terbit.
    ...(articles.length > 0 ? [{ url: `${CANONICAL_URL}/blog` }] : []),
    ...articles.map((a) => ({
      url: `${CANONICAL_URL}/blog/${a.slug}`,
      lastModified: a.updated_at,
    })),
  ];
}

async function getPublishedArticles(): Promise<
  { slug: string; updated_at: string }[]
> {
  const supabase = getPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("articles")
    .select("slug, updated_at")
    .eq("is_published", true);
  if (error) console.warn("[sitemap] gagal memuat artikel:", error.message);
  return data ?? [];
}
