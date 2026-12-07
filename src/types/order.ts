export type OrderType = "dine-in" | "takeaway";

export interface CartItem {
  /** Unique composite key: `${menuItemId}::${variantId ?? "default"}` */
  cartKey: string;
  menuItemId: string;
  name: string;
  image: string;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  mobile: string;
  orderType: OrderType;
  tableId?: string;
  specialInstructions?: string;
}

export interface OrderRecord {
  token: string;
  createdAt: string;
  customer: CustomerDetails;
  items: CartItem[];
  totalAmount: number;
}
