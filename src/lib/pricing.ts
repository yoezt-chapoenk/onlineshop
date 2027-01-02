import type { CartItem, Product } from "./types";

type PricedProduct = Pick<
  Product,
  "retailPrice" | "promotionalPrice" | "priceTiers"
> & { resellerPrice?: number };

/**
 * Reseller prices sent only to approved resellers by /api/reseller-prices.
 * Keyed by product id, plus `${productId}::${variantId}` for variants that
 * have their own price.
 */
export type ResellerPrices = Record<string, number>;

export function resellerPriceFor(
  prices: ResellerPrices | null,
  productId: string,
  variantId?: string,
): number | undefined {
  return prices?.[`${productId}::${variantId}`] ?? prices?.[productId];
}

export type AppliedPriceType = "retail" | "promo" | "wholesale" | "reseller";

export interface PriceCalculation {
  unitPrice: number;
  appliedType: AppliedPriceType;
  tierLabel: string | null;
  subtotal: number;
}

/** Pieces per product and colour needed before the reseller price applies. */
export const RESELLER_MIN_QTY = 6;

/**
 * Implements the pricing rules from PRD §7.4:
 *
 *   IF user_role = reseller AND reseller_price exists
 *      AND quantity >= RESELLER_MIN_QTY               -> reseller_price
 *   ELSE IF quantity >= wholesale_tier.min_qty       -> matching wholesale tier
 *   ELSE IF promotional_price exists                 -> promotional_price
 *   ELSE                                              -> retail_price
 */
export function calculatePrice(
  product: PricedProduct,
  quantity: number,
  isReseller = false,
): PriceCalculation {
  const qty = Math.max(1, Math.floor(quantity));

  if (isReseller && product.resellerPrice && qty >= RESELLER_MIN_QTY) {
    return {
      unitPrice: product.resellerPrice,
      appliedType: "reseller",
      tierLabel: "Reseller price",
      subtotal: product.resellerPrice * qty,
    };
  }

  // Find the highest-min-qty tier that applies. A tier applies when the
  // quantity falls within [minQty, maxQty]; maxQty=null means open-ended.
  // This matters when admins configure non-contiguous tiers (e.g.
  // 6-11 then 20+): without the maxQty check, a qty of 15 would
  // incorrectly receive the 6-11 tier price.
  const applicableTier = [...product.priceTiers]
    .filter(
      (tier) =>
        qty >= tier.minQty && (tier.maxQty === null || qty <= tier.maxQty),
    )
    .sort((a, b) => b.minQty - a.minQty)[0];

  if (applicableTier) {
    return {
      unitPrice: applicableTier.unitPrice,
      appliedType: "wholesale",
      tierLabel: applicableTier.label,
      subtotal: applicableTier.unitPrice * qty,
    };
  }

  if (product.promotionalPrice && product.promotionalPrice < product.retailPrice) {
    return {
      unitPrice: product.promotionalPrice,
      appliedType: "promo",
      tierLabel: "Promo price",
      subtotal: product.promotionalPrice * qty,
    };
  }

  return {
    unitPrice: product.retailPrice,
    appliedType: "retail",
    tierLabel: null,
    subtotal: product.retailPrice * qty,
  };
}

/**
 * Prices for one variant. A variant with its own price (`priceOverride`)
 * replaces the retail price and drops the promo price, but keeps the product's
 * quantity and reseller discounts at the same percentage: with retail 10.000,
 * tier 9.000 and override 8.000, the variant's tier price is 7.200.
 *
 * Used by the product page, the cart and the orders API, so the price shown
 * is always the price charged.
 */
export function pricesForVariant(
  product: PricedProduct,
  priceOverride?: number | null,
): PricedProduct {
  const { retailPrice, promotionalPrice, resellerPrice, priceTiers } = product;
  // `== null` (not falsy) so an override of 0 is honoured.
  if (priceOverride == null) {
    return { retailPrice, promotionalPrice, resellerPrice, priceTiers };
  }
  const scale = (price: number) =>
    Math.round((priceOverride * price) / retailPrice);
  return {
    retailPrice: priceOverride,
    promotionalPrice: undefined,
    resellerPrice:
      retailPrice > 0 && resellerPrice ? scale(resellerPrice) : undefined,
    priceTiers:
      retailPrice > 0
        ? priceTiers.map((tier) => ({ ...tier, unitPrice: scale(tier.unitPrice) }))
        : [],
  };
}

export interface CartTotals {
  subtotal: number;
  itemCount: number;
  weightGram: number;
  lineItems: {
    item: CartItem;
    pricing: PriceCalculation;
  }[];
}

export function calculateCartTotals(
  items: CartItem[],
  resellerPrices: ResellerPrices | null = null,
): CartTotals {
  let subtotal = 0;
  let itemCount = 0;
  let weightGram = 0;

  const lineItems = items.map((item) => {
    const pricing = calculatePrice(
      {
        retailPrice: item.retailPrice,
        promotionalPrice: item.promotionalPrice,
        resellerPrice: resellerPriceFor(
          resellerPrices,
          item.productId,
          item.variantId,
        ),
        priceTiers: item.priceTiers ?? [],
      },
      item.quantity,
      resellerPrices !== null,
    );
    subtotal += pricing.subtotal;
    itemCount += item.quantity;
    weightGram += item.weightGram * item.quantity;
    return { item, pricing };
  });

  return { subtotal, itemCount, weightGram, lineItems };
}
