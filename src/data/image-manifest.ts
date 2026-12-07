import { categories } from "@/data/categories";
import { menuItems } from "@/data/menu";

export interface ImageManifestEntry {
  productId: string;
  productName: string;
  categoryId: string;
  imagePath: string;
}

export const brandImageManifest = {
  logo: "/logo/roof-pi-logo.jpg",
  favicon: "/icons/roof-pi-icon-512.png",
  heroSpread: "/food/hero-spread.png",
} as const;

export const categoryImageManifest = Object.fromEntries(
  categories.map((cat) => [cat.id, cat.image])
);

export const productImageManifest: ImageManifestEntry[] = menuItems.map(
  (item) => ({
    productId: item.id,
    productName: item.name,
    categoryId: item.category,
    imagePath: item.image,
  })
);
