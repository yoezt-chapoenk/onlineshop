import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

// Bukti transfer memuat nama dan rekening pembeli, jadi disimpan di bucket
// Supabase yang tertutup, bukan di R2 yang publik.
const BUCKET = "receipts";

export async function uploadReceipt(
  supabase: SupabaseClient,
  file: File,
  ext: string,
): Promise<string | null> {
  const path = `${crypto.randomUUID()}.${ext}`;
  const upload = () =>
    supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type });

  let { error } = await upload();
  if (error && /bucket not found/i.test(error.message)) {
    // Unggahan pertama: bucket belum ada.
    await supabase.storage.createBucket(BUCKET, { public: false });
    ({ error } = await upload());
  }
  if (error) {
    console.error("Unggah bukti transfer gagal:", error.message);
    return null;
  }
  return path;
}

/** Membuka foto lewat tautan sementara. Pemanggil wajib memeriksa akses dulu. */
export async function receiptResponse(
  supabase: SupabaseClient,
  path: string | undefined,
): Promise<Response> {
  const { data } = path
    ? await supabase.storage.from(BUCKET).createSignedUrl(path, 60)
    : { data: null };
  if (!data) return new Response("Bukti transfer tidak ditemukan.", { status: 404 });
  return new Response(null, {
    status: 302,
    headers: { Location: data.signedUrl, "Cache-Control": "private, no-store" },
  });
}
