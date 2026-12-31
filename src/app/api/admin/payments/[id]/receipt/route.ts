import { adminClientOrError } from "@/lib/admin/api";
import { receiptResponse } from "@/lib/storage/receipts";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const ctx = await adminClientOrError();
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  const { data } = await ctx.supabase
    .from("payment_confirmations")
    .select("receipt_url")
    .eq("id", id)
    .maybeSingle<{ receipt_url: string }>();
  return receiptResponse(ctx.supabase, data?.receipt_url);
}
