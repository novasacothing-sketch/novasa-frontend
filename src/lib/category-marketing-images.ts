import { categoryNames } from "@/lib/product-categories";

const unsplash = (photoId: string, width = 640) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;

/** Homepage “Shop by Category” + collection hero tiles (Unsplash). */
export const CATEGORY_MARKETING_IMAGES: Record<(typeof categoryNames)[number], string> = {
  Women: unsplash("photo-1483985988355-763728f37723"),
  Men: unsplash("photo-1617137968427-85924c800a22"),
  Hoodies: unsplash("photo-1556821840-3a63f95609a7"),
  Tees: unsplash("photo-1521572163474-6864f9cf17ab"),
  Streetwear: unsplash("photo-1515886657613-9f3515b0c78f"),
  "New Arrivals": unsplash("photo-1441984904996-e0f87a229b92"),
};

const FALLBACK = unsplash("photo-1441984904996-e0f87a229b92");

export function categoryMarketingImage(category: string): string {
  const key = category as (typeof categoryNames)[number];
  return CATEGORY_MARKETING_IMAGES[key] ?? FALLBACK;
}