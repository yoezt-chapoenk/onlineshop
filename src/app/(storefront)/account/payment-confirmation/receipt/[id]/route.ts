import { getAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/supabase/server";
import { receiptResponse } from "@/lib/storage/receipts";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { authUser } = await getCurrentUser();
  const supabase = getAdminClient();
  if (!authUser?.email || !supabase) {
    return new Response("Silakan masuk terlebih dahulu.", { status: 401 });
  }
  const { id } = await params;
  // Hanya pemilik pesanan yang boleh membuka buktinya.
  const { data } = await supabase
    .from("payment_confirmations")
    .select("receipt_url, orders!inner(customer_email)")
    .eq("id", id)
    .eq("orders.customer_email", authUser.email)
    .maybeSingle<{ receipt_url: string }>();
  return receiptResponse(supabase, data?.receipt_url);
}
