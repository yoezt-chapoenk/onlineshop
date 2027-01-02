import { NextResponse } from "next/server";
import { pricesForVariant, type ResellerPrices } from "@/lib/pricing";
import { getAdminClient } from "@/lib/supabase/admin";
import { getCurrentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const HEADERS = { "Cache-Control": "private, no-store" };

interface Row {
  id: string;
  retail_price: number;
  reseller_price: number;
  product_variants: { id: string; price_override: number | null }[] | null;
}

/** Reseller prices, for approved reseller and wholesale accounts only. */
export async function GET() {
  // Same gate as /api/orders.
  const { profile } = await getCurrentUser();
  const isReseller =
    (profile?.role === "reseller" || profile?.role === "wholesale") &&
    profile.reseller_status === "approved";
  if (!isReseller) {
    return NextResponse.json(
      { error: "Khusus reseller yang sudah disetujui." },
      { status: 403, headers: HEADERS },
    );
  }

  const { data, error } =
    (await getAdminClient()
      ?.from("products")
      .select("id, retail_price, reseller_price, product_variants(id, price_override)")
      .not("reseller_price", "is", null)) ?? {};
  if (error || !data) {
    console.error("[reseller-prices]", error?.message ?? "no admin client");
    return NextResponse.json(
      { error: "Harga reseller belum bisa dimuat." },
      { status: 503, headers: HEADERS },
    );
  }

  const prices: ResellerPrices = {};
  for (const row of data as Row[]) {
    prices[row.id] = row.reseller_price;
    for (const variant of row.product_variants ?? []) {
      if (variant.price_override == null) continue;
      const own = pricesForVariant(
        {
          retailPrice: row.retail_price,
          resellerPrice: row.reseller_price,
          priceTiers: [],
        },
        variant.price_override,
      ).resellerPrice;
      if (own) prices[`${row.id}::${variant.id}`] = own;
    }
  }
  return NextResponse.json({ prices }, { headers: HEADERS });
}
