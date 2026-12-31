"use server";

import { z } from "zod";
import { adjustBalance } from "@/lib/affiliate";
import { getCurrentUser } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

const CodeSchema = z.string().regex(/^[A-Z0-9]{3,15}$/);

// Server Action bisa dipanggil langsung tanpa form, jadi batas yang sama
// dengan form wajib diperiksa lagi di sini.
const WithdrawalSchema = z.object({
  amount: z.number().int().min(50_000).max(2_000_000_000),
  bankName: z.string().trim().min(1).max(80),
  accountName: z.string().trim().min(1).max(160),
  accountNumber: z.string().trim().min(1).max(40),
});

export async function generateAffiliateCode(code: string) {
  const { authUser } = await getCurrentUser();
  if (!authUser) return { error: "Silakan masuk terlebih dahulu." };

  const parsed = CodeSchema.safeParse(code);
  if (!parsed.success) return { error: "Kode harus 3–15 huruf atau angka." };

  const admin = getAdminClient();
  if (!admin) return { error: "Layanan belum dikonfigurasi." };

  const { error } = await admin
    .from("users")
    .update({ affiliate_code: parsed.data })
    .eq("id", authUser.id);
  if (error) {
    return {
      error:
        error.code === "23505"
          ? "Kode sudah digunakan oleh agen lain. Silakan pilih kode lain."
          : "Gagal membuat kode. Silakan coba lagi.",
    };
  }

  revalidatePath("/account/affiliate");
  return { success: true };
}

export async function requestWithdrawal(amount: number, bankName: string, accountName: string, accountNumber: string) {
  const { authUser } = await getCurrentUser();
  if (!authUser) return { error: "Silakan masuk terlebih dahulu." };

  const parsed = WithdrawalSchema.safeParse({ amount, bankName, accountName, accountNumber });
  if (!parsed.success) {
    return { error: "Data penarikan tidak valid. Minimal penarikan adalah Rp 50.000." };
  }

  const admin = getAdminClient();
  if (!admin) return { error: "Layanan belum dikonfigurasi." };

  // Saldo dipotong dulu agar dua permintaan bersamaan tidak memakai saldo yang sama.
  const deducted = await adjustBalance(admin, authUser.id, -parsed.data.amount);
  if (!deducted.ok) {
    return {
      error: deducted.reason === "insufficient" ? "Saldo tidak mencukupi" : "Penarikan gagal. Silakan coba lagi.",
    };
  }

  const { error: insertError } = await admin.from("withdrawals").insert({
    affiliate_id: authUser.id,
    amount: parsed.data.amount,
    bank_name: parsed.data.bankName,
    account_name: parsed.data.accountName,
    account_number: parsed.data.accountNumber,
  });
  if (insertError) {
    console.error("[affiliate] gagal menyimpan penarikan:", insertError.message);
    const restored = await adjustBalance(admin, authUser.id, parsed.data.amount);
    if (!restored.ok) console.error("[affiliate] saldo gagal dikembalikan untuk", authUser.id, parsed.data.amount);
    return { error: "Penarikan gagal. Silakan coba lagi." };
  }

  revalidatePath("/account/affiliate");
  return { success: true };
}
