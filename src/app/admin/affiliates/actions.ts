"use server";

import { adminClientOrError } from "@/lib/admin/api";
import { adjustBalance } from "@/lib/affiliate";
import { revalidatePath } from "next/cache";

export async function processWithdrawal(id: string, action: "completed" | "rejected") {
  const ctx = await adminClientOrError();
  if (!ctx.ok) return { error: "Unauthorized" };

  if (action !== "completed" && action !== "rejected") return { error: "Aksi tidak valid" };

  // Hanya satu klik yang bisa memproses permintaan pending, sehingga penolakan
  // tidak mengembalikan saldo dua kali.
  const { data: withdrawal, error } = await ctx.supabase
    .from("withdrawals")
    .update({ status: action, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending")
    .select("affiliate_id, amount")
    .maybeSingle<{ affiliate_id: string; amount: number }>();
  if (error) return { error: error.message };
  if (!withdrawal) return { error: "Permintaan tidak ditemukan atau sudah diproses." };

  if (action === "rejected") {
    const refunded = await adjustBalance(ctx.supabase, withdrawal.affiliate_id, withdrawal.amount);
    if (!refunded.ok) return { error: "Penarikan ditolak, tetapi saldo gagal dikembalikan. Periksa saldo affiliate ini." };
  }

  revalidatePath("/admin/affiliates");
  return { success: true };
}
