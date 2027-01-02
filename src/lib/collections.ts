import type { Category, CategorySlug } from "@/lib/types";

interface CollectionPresentation {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

/** Storefront name, text and photo for each collection we actually sell. */
const COLLECTIONS: Partial<Record<CategorySlug, CollectionPresentation>> = {
  sunglasses: {
    name: "Kacamata Hitam",
    description:
      "Kacamata hitam (sunglasses) untuk wanita, pria, dan anak: model cat eye, kotak, bulat, oval, sampai frameless. Harga grosir mulai 6 pcs.",
    image: "/images/koleksi-kacamata-hitam.webp",
    imageAlt: "Kacamata hitam kotak di atas batu dengan bayangan daun palem",
  },
  "blue-light": {
    name: "Kacamata Anti Radiasi",
    description:
      "Kacamata anti radiasi (blue light) untuk pemakaian di depan laptop dan HP, dengan frame bulat, kotak, dan cat eye. Harga grosir mulai 6 pcs.",
    image: "/images/koleksi-anti-radiasi.webp",
    imageAlt: "Kacamata anti radiasi cat eye di meja kerja dekat laptop",
  },
  eyeglasses: {
    name: "Kacamata Photochromic",
    description:
      "Kacamata photochromic (photocromic) dengan lensa bening yang menggelap saat terkena sinar matahari. Ada model kotak, cat eye, oval, dan browline.",
    image: "/images/koleksi-photochromic.webp",
    imageAlt: "Kacamata photochromic dengan satu lensa bening dan satu lensa gelap",
  },
};

/** Text shipped with the database template, before anyone edits it in admin. */
const TEMPLATE_TEXT = new Set([
  "Eyeglasses",
  "Everyday optical frames crafted from acetate, titanium, and TR-90.",
  "Sunglasses",
  "UV400-protected fashion and sport sunglasses.",
  "Blue Light Glasses",
  "Anti-blue-light lenses for long screen days.",
]);

/** Replaces leftover template text; anything edited in admin is kept. */
export function withCollectionText(category: Category): Category {
  const ours = COLLECTIONS[category.slug];
  if (!ours) return category;
  return {
    ...category,
    name: TEMPLATE_TEXT.has(category.name) ? ours.name : category.name,
    description: TEMPLATE_TEXT.has(category.description)
      ? ours.description
      : category.description,
  };
}

export function collectionPhoto(slug: CategorySlug) {
  const ours = COLLECTIONS[slug];
  return ours ? { src: ours.image, alt: ours.imageAlt } : null;
}
