"use server";

import { adminClientOrError } from "@/lib/admin/api";
import { revalidatePath } from "next/cache";

export async function processPaymentConfirmation(id: string, action: "approved" | "rejected") {
  const ctx = await adminClientOrError();
  if (!ctx.ok) return { error: "Unauthorized" };
  if (action !== "approved" && action !== "rejected") return { error: "Aksi tidak valid" };

  const { data: confirmation } = await ctx.supabase
    .from("payment_confirmations")
    .select("order_number")
    .eq("id", id)
    .eq("status", "pending")
    .maybeSingle<{ order_number: string }>();
  if (!confirmation) return { error: "Konfirmasi tidak ditemukan atau sudah diproses." };

  // Pesanan diubah lebih dulu: bila sudah dibatalkan (stok sudah kembali) atau
  // sudah dikirim, statusnya tidak boleh mundur menjadi paid.
  if (action === "approved") {
    const { data: paid, error: orderError } = await ctx.supabase
      .from("orders")
      .update({ status: "paid", updated_at: new Date().toISOString() })
      .eq("order_number", confirmation.order_number)
      .eq("status", "pending")
      .select("id");
    if (orderError) return { error: orderError.message };
    if (!paid?.length) {
      return { error: "Pesanan ini tidak lagi menunggu pembayaran. Periksa statusnya, lalu tolak konfirmasi ini bila tidak berlaku." };
    }
  }

  const { error: confError } = await ctx.supabase
    .from("payment_confirmations")
    .update({ status: action })
    .eq("id", id)
    .eq("status", "pending");
  if (confError) return { error: confError.message };

  revalidatePath("/admin/payments");
  revalidatePath("/admin/orders");
  return { success: true };
}
