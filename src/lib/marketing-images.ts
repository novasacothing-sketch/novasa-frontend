import type { Product } from "@/lib/catalog";
import { productMatchesCategoryLabels } from "@/lib/product-categories";
import { isCloudinaryUrl } from "@/lib/product-images";
import {
  MARKETING_CAMPAIGN_IMAGE,
  MARKETING_HERO_STILL,
  STREETWEAR_MARKETING_GALLERY,
  marketingImageAt,
} from "@/lib/streetwear-marketing-images";

export { CATEGORY_MARKETING_IMAGES, categoryMarketingImage } from "@/lib/category-marketing-images";
export {
  MARKETING_CAMPAIGN_IMAGE,
  MARKETING_LOOK_IMAGE,
  MARKETING_STORY_IMAGE,
  STREETWEAR_MARKETING_GALLERY,
  marketingImageAt,
} from "@/lib/streetwear-marketing-images";

/** Legacy Twinklingz jewellery placeholders — replaced on the storefront. */
export function isLegacyJewelleryImage(url: string): boolean {
  if (!url) return true;
  const u = url.toLowerCase();
  if (u.includes("/catalog/nec") || u.includes("twinklingz")) return true;
  if (/nec-[a-z0-9]|bra-[a-z0-9]|\/nec\//i.test(u)) return true;
  if (u.includes("cozu2jtr")) return true;
  return false;
}

export const MARKETING_IMAGE_FALLBACK = MARKETING_CAMPAIGN_IMAGE;

export function pickMarketingImage(index = 0): string {
  return marketingImageAt(index, 900);
}

/** Campaign / story / edit hero — always clothing editorial, not legacy catalogue shots. */
export function pickCloudinaryImage(_products: Product[], fallback = MARKETING_IMAGE_FALLBACK): string {
  return isLegacyJewelleryImage(fallback) ? MARKETING_IMAGE_FALLBACK : fallback;
}

export function categoryImageFromProducts(
  products: Product[],
  category: string,
  staticFallback: string,
): string {
  if (category === "New Arrivals") {
    const newPick = products.find((p) => p.badge === "NEW" && !isLegacyJewelleryImage(p.image));
    if (newPick) return newPick.image;
  }
  const match = products.find(
    (p) => productMatchesCategoryLabels(p, [category]) && !isLegacyJewelleryImage(p.image),
  );
  if (match) return match.image;
  return isLegacyJewelleryImage(staticFallback) ? MARKETING_IMAGE_FALLBACK : staticFallback;
}

export function galleryFromProducts(_products: Product[], limit = 24): string[] {
  return [...STREETWEAR_MARKETING_GALLERY].slice(0, limit);
}

export function marketingGallery(limit = 24): string[] {
  return [...STREETWEAR_MARKETING_GALLERY].slice(0, limit);
}

export function resolveStorefrontImage(url: string | undefined, seed: number, width = 900): string {
  if (url && !isLegacyJewelleryImage(url) && !url.startsWith("/catalog/")) return url;
  return marketingImageAt(seed, width);
}

export { MARKETING_HERO_STILL };