import type { Metadata } from "next";
import { getCategories, getProductSummaries } from "@/lib/data";
import ShopClient from "./ShopClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Semua Kacamata Ecer dan Grosir",
  description:
    "Katalog kacamata hitam, anti radiasi, dan photochromic: cat eye, kotak, bulat, oval, dan frameless. Bisa beli satuan, lebih murah mulai 6 pcs.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    getProductSummaries(),
    getCategories(),
  ]);
  return <ShopClient products={products} categories={categories} />;
}
