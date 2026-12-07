export type CategoryId =
  | "tea-coffee"
  | "sandwich"
  | "chinese"
  | "pizza"
  | "indian-meals"
  | "dosa"
  | "burger"
  | "snacks"
  | "shakes"
  | "mocktails";

export interface MenuVariant {
  id: string;
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  image: string;
  /** Base price for single-price items. For items with variants, variants hold exact prices. */
  price?: number;
  variants?: MenuVariant[];
  available: boolean;
  featured?: boolean;
  bestseller?: boolean;
  /**
   * Optional flag for configurable labels/notes (e.g. pizza size labels
   * pending owner naming, or board spelling confirmations).
   */
  needsOwnerVerification?: boolean;
  verificationNote?: string;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  accentColor: string;
  badgeBg: string;
  image: string;
}
