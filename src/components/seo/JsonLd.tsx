/**
 * JSON-LD sebagai <script> biasa, bukan next/script, supaya ikut di HTML server
 * dan terbaca crawler yang tidak menjalankan JavaScript. "<" di-escape agar isi
 * dari database tidak bisa menutup tag script.
 */
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
