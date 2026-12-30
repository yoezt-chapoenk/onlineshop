import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Schema = z.object({
  email: z.string().trim().toLowerCase().max(254).pipe(z.email()),
});

// Pendaftar disimpan di contact_messages supaya langsung muncul di
// /admin/contact-messages tanpa migrasi database.
const SUBJECT = "Pendaftaran newsletter";

export async function POST(request: Request) {
  const parsed = Schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Alamat email tidak valid." }, { status: 400 });
  }

  const failed = () =>
    NextResponse.json(
      { error: "Pendaftaran gagal. Silakan coba lagi nanti." },
      { status: 503 },
    );

  const supabase = getAdminClient();
  if (!supabase) return failed();

  const { email } = parsed.data;
  const { data: existing, error: lookupError } = await supabase
    .from("contact_messages")
    .select("id")
    .eq("email", email)
    .eq("subject", SUBJECT)
    .limit(1);
  if (lookupError) {
    console.error("[newsletter] gagal memeriksa pendaftar:", lookupError.message);
    return failed();
  }

  if (existing.length === 0) {
    const { error } = await supabase.from("contact_messages").insert({
      name: "Newsletter",
      email,
      subject: SUBJECT,
      message: "Mendaftar lewat form newsletter di beranda.",
    });
    if (error) {
      console.error("[newsletter] gagal menyimpan pendaftar:", error.message);
      return failed();
    }
  }

  return NextResponse.json({ ok: true });
}
