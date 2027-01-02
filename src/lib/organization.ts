import {
  CANONICAL_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  STORE_ORIGIN_POSTAL_CODE,
  STORE_PHONE,
} from "@/lib/constants";

/** Data toko untuk Google. Dipakai di beranda dan /about dengan @id yang sama. */
export const organizationJsonLd = {
  "@type": "OnlineStore",
  "@id": `${CANONICAL_URL}/#organization`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${CANONICAL_URL}/`,
  logo: `${CANONICAL_URL}/icon.png`,
  telephone: STORE_PHONE,
  foundingDate: "2022",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dusun Krajan 1, RT 002/008 Jombang, Kec. Jombang",
    addressLocality: "Kabupaten Jember",
    addressRegion: "Jawa Timur",
    postalCode: STORE_ORIGIN_POSTAL_CODE,
    addressCountry: "ID",
  },
};
