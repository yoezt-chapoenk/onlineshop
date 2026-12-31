"use server";

import { getCurrentUser } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/supabase/admin";
import { uploadReceipt } from "@/lib/storage/receipts";
import { revalidatePath } from "next/cache";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel menolak kiriman di atas 4,5 MB
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function submitPaymentConfirmation(formData: FormData) {
  const { authUser } = await getCurrentUser();
  if (!authUser?.email) return { error: "Silakan masuk terlebih dahulu." };

  const adminClient = getAdminClient();
  if (!adminClient) return { error: "Layanan belum dikonfigurasi." };

  const orderNumber = formData.get("order_number") as string;
  const accountName = formData.get("account_name") as string;
  const bankName = formData.get("bank_name") as string;
  const amountStr = formData.get("amount") as string;
  const file = formData.get("receipt_image") as File | null;

  if (!orderNumber || !accountName || !bankName || !amountStr || !file) {
    return { error: "Semua field harus diisi" };
  }

  const amount = parseInt(amountStr.replace(/\D/g, ""), 10);
  if (isNaN(amount) || amount <= 0) {
    return { error: "Nominal tidak valid" };
  }

  // 1. Verify that the order belongs to this customer
  const { data: order } = await adminClient
    .from("orders")
    .select("id, status")
    .eq("order_number", orderNumber)
    .eq("customer_email", authUser.email)
    .maybeSingle();

  if (!order) {
    return { error: "Pesanan tidak ditemukan atau bukan milik Anda" };
  }

  if (order.status !== "pending") {
    return { error: "Pesanan ini tidak membutuhkan konfirmasi pembayaran saat ini" };
  }

  // 2. Simpan foto di bucket tertutup
  if (file.size > MAX_BYTES) {
    return { error: "File terlalu besar (maksimal 4MB)" };
  }
  if (!ALLOWED.has(file.type)) {
    return { error: `Tipe file tidak didukung` };
  }

  const receiptPath = await uploadReceipt(adminClient, file, EXT[file.type]);
  if (!receiptPath) return { error: "Gagal mengunggah gambar bukti transfer" };

  // 3. Save to database (no insert policy, so this uses the service role)
  const { error: insertError } = await adminClient
    .from("payment_confirmations")
    .insert({
      order_number: orderNumber,
      account_name: accountName,
      bank_name: bankName,
      amount,
      receipt_url: receiptPath,
    });

  if (insertError) {
    return { error: "Gagal menyimpan data konfirmasi: " + insertError.message };
  }

  revalidatePath("/account/payment-confirmation");
  revalidatePath(`/account/orders/${order.id}`);
  
  return { success: true };
}
