import { siteConfig } from "@/data/site-config";
import type { MenuItem, MenuVariant } from "@/types/menu";
import type { CartItem } from "@/types/order";

export function formatINR(amount: number): string {
  return `${siteConfig.currencySymbol}${amount}`;
}

export function getDefaultVariant(item: MenuItem): MenuVariant | undefined {
  return item.variants && item.variants.length > 0 ? item.variants[0] : undefined;
}

export function getVariantById(
  item: MenuItem,
  variantId?: string
): MenuVariant | undefined {
  if (!item.variants || item.variants.length === 0) return undefined;
  if (!variantId) return item.variants[0];
  return item.variants.find((v) => v.id === variantId) ?? item.variants[0];
}

export function getItemUnitPrice(item: MenuItem, variantId?: string): number {
  if (item.variants && item.variants.length > 0) {
    const selected = getVariantById(item, variantId);
    return selected ? selected.price : 0;
  }
  return item.price ?? 0;
}

export function getItemStartingPrice(item: MenuItem): number {
  if (item.variants && item.variants.length > 0) {
    return Math.min(...item.variants.map((v) => v.price));
  }
  return item.price ?? 0;
}

export function getItemPriceLabel(item: MenuItem): string {
  if (item.variants && item.variants.length > 0) {
    const prices = item.variants.map((v) => v.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min === max) return formatINR(min);
    if (prices.length === 2) return `${formatINR(prices[0])} / ${formatINR(prices[1])}`;
    return `${formatINR(min)} – ${formatINR(max)}`;
  }
  return formatINR(item.price ?? 0);
}

export function calculateLineTotal(unitPrice: number, quantity: number): number {
  return Math.max(0, unitPrice) * Math.max(0, quantity);
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  grandTotal: number;
} {
  let itemCount = 0;
  let grandTotal = 0;
  for (const item of items) {
    itemCount += item.quantity;
    grandTotal += calculateLineTotal(item.unitPrice, item.quantity);
  }
  return { itemCount, grandTotal };
}
