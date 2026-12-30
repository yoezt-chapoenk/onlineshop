import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Mengubah saldo affiliate tanpa menimpa perubahan lain yang terjadi
 * bersamaan: update hanya berlaku bila saldo masih sama dengan yang dibaca,
 * lalu dicoba lagi bila sudah berubah.
 *
 * Bawaan: menolak bila saldo akan minus. `clampToZero` dipakai saat menarik
 * kembali komisi yang mungkin sudah dicairkan.
 */
export async function adjustBalance(
  admin: SupabaseClient,
  userId: string,
  delta: number,
  { clampToZero = false }: { clampToZero?: boolean } = {},
): Promise<{ ok: true } | { ok: false; reason: "insufficient" | "failed" }> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const { data: user, error } = await admin
      .from("users")
      .select("balance")
      .eq("id", userId)
      .maybeSingle<{ balance: number }>();
    if (error || !user) return { ok: false, reason: "failed" };

    let next = user.balance + delta;
    if (next < 0) {
      if (!clampToZero) return { ok: false, reason: "insufficient" };
      next = 0;
    }

    const { data: updated, error: updateError } = await admin
      .from("users")
      .update({ balance: next })
      .eq("id", userId)
      .eq("balance", user.balance)
      .select("id");
    if (updateError) return { ok: false, reason: "failed" };
    if (updated && updated.length > 0) return { ok: true };
  }
  return { ok: false, reason: "failed" };
}
