import { menuItems } from "@/data/menu";
import { getItemUnitPrice, getVariantById } from "@/lib/pricing";
import type { CartItem } from "@/types/order";

export function makeCartKey(menuItemId: string, variantId?: string): string {
  return `${menuItemId}::${variantId ?? "default"}`;
}

export function addItemToCart(
  items: CartItem[],
  menuItemId: string,
  variantId?: string,
  quantityToAdd: number = 1
): CartItem[] {
  const menuItem = menuItems.find((m) => m.id === menuItemId);
  if (!menuItem || !menuItem.available || quantityToAdd <= 0) {
    return items;
  }

  const variant = getVariantById(menuItem, variantId);
  const resolvedVariantId = variant?.id;
  const resolvedVariantLabel = variant?.label;
  const unitPrice = getItemUnitPrice(menuItem, resolvedVariantId);
  const cartKey = makeCartKey(menuItem.id, resolvedVariantId);

  const existingIndex = items.findIndex((i) => i.cartKey === cartKey);
  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + quantityToAdd }
        : item
    );
  }

  return [
    ...items,
    {
      cartKey,
      menuItemId: menuItem.id,
      name: menuItem.name,
      image: menuItem.image,
      variantId: resolvedVariantId,
      variantLabel: resolvedVariantLabel,
      unitPrice,
      quantity: quantityToAdd,
    },
  ];
}

export function updateCartItemQuantity(
  items: CartItem[],
  cartKey: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter((item) => item.cartKey !== cartKey);
  }
  return items.map((item) =>
    item.cartKey === cartKey ? { ...item, quantity: nextQuantity } : item
  );
}

export function removeCartItem(items: CartItem[], cartKey: string): CartItem[] {
  return items.filter((item) => item.cartKey !== cartKey);
}

/**
 * Updates the selected variant of an existing cart line item.
 * If the target variant already exists in the cart, quantities are merged cleanly
 * to prevent duplicate entries.
 */
export function updateCartItemVariant(
  items: CartItem[],
  currentCartKey: string,
  nextVariantId: string
): CartItem[] {
  const currentItem = items.find((i) => i.cartKey === currentCartKey);
  if (!currentItem) return items;

  const menuItem = menuItems.find((m) => m.id === currentItem.menuItemId);
  if (!menuItem || !menuItem.variants || menuItem.variants.length === 0) {
    return items;
  }

  const nextVariant = getVariantById(menuItem, nextVariantId);
  if (!nextVariant) return items;

  const nextCartKey = makeCartKey(menuItem.id, nextVariant.id);
  if (nextCartKey === currentCartKey) return items;

  const duplicateTarget = items.find((i) => i.cartKey === nextCartKey);
  if (duplicateTarget) {
    return items
      .filter((i) => i.cartKey !== currentCartKey)
      .map((i) =>
        i.cartKey === nextCartKey
          ? { ...i, quantity: i.quantity + currentItem.quantity }
          : i
      );
  }

  return items.map((item) =>
    item.cartKey === currentCartKey
      ? {
          ...item,
          cartKey: nextCartKey,
          variantId: nextVariant.id,
          variantLabel: nextVariant.label,
          unitPrice: nextVariant.price,
        }
      : item
  );
}

/**
 * Reconciles persisted cart items against the latest central menu config
 * so prices and availability always reflect `src/data/menu.ts`.
 */
export function syncCartWithMenu(persistedItems: CartItem[]): CartItem[] {
  const validItems: CartItem[] = [];
  for (const item of persistedItems) {
    const menuItem = menuItems.find((m) => m.id === item.menuItemId);
    if (!menuItem || !menuItem.available || item.quantity <= 0) continue;
    const variant = getVariantById(menuItem, item.variantId);
    const unitPrice = getItemUnitPrice(menuItem, variant?.id);
    const cartKey = makeCartKey(menuItem.id, variant?.id);

    const existing = validItems.find((v) => v.cartKey === cartKey);
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      validItems.push({
        cartKey,
        menuItemId: menuItem.id,
        name: menuItem.name,
        image: menuItem.image,
        variantId: variant?.id,
        variantLabel: variant?.label,
        unitPrice,
        quantity: item.quantity,
      });
    }
  }
  return validItems;
}
