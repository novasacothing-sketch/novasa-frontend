import { catalogEntries } from "@/lib/catalog-data.generated";
import { categoryMarketingImage } from "@/lib/category-marketing-images";
import {
  MARKETING_CAMPAIGN_IMAGE,
  MARKETING_HERO_STILL,
  MARKETING_LOOK_IMAGE,
  MARKETING_STORY_IMAGE,
  STREETWEAR_MARKETING_GALLERY,
} from "@/lib/streetwear-marketing-images";
import { displayCategoryLabel } from "@/lib/product-categories";

export type Product = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  mrp?: number;
  badge?: "NEW" | "BESTSELLER";
  rating: number;
  reviews: number;
  image: string;
  altImage: string;
  images: readonly string[];
  inStock?: boolean;
  featured?: boolean;
};

const defaultCatalogImage = catalogEntries[0]?.images[0] ?? MARKETING_HERO_STILL;

export const products: Product[] = catalogEntries.map((entry, i) => ({
  id: `p${i + 1}`,
  slug: entry.slug,
  sku: entry.sku,
  name: entry.name,
  category: displayCategoryLabel(entry.category),
  price: entry.price,
  badge: entry.badge,
  rating: entry.rating,
  reviews: entry.reviews,
  image: entry.images[0] ?? defaultCatalogImage,
  altImage: entry.images[1] ?? entry.images[0] ?? defaultCatalogImage,
  images: entry.images,
}));

const pick = (sku: string, n = 1) => {
  const entry = catalogEntries.find((e) => e.sku === sku);
  return entry?.images[n - 1] ?? entry?.images[0] ?? products[0]?.image ?? "";
};

export const media = {
  heroImage: pick("NEC-57165", 1) || MARKETING_HERO_STILL,
  categoriesImage: pick("NEC-57165-1", 1) || MARKETING_CAMPAIGN_IMAGE,
  campaignImage: pick("NEC-53655", 1) || MARKETING_CAMPAIGN_IMAGE,
  lookImage: pick("BRA-04", 1) || MARKETING_LOOK_IMAGE,
  storyImage: pick("NEC-54155", 2) || MARKETING_STORY_IMAGE,
};

/** Frames for scroll-scrub hero when no hero video is uploaded yet. */
export const heroScrollFrames: string[] = (
  [
    pick("NEC-57165", 1),
    pick("NEC-57165", 2),
    pick("NEC-57165", 3),
    pick("NEC-57165", 4),
    pick("NEC-57165-1", 1),
    pick("NEC-57165-1", 2),
    pick("NEC-53655", 1),
    pick("BRA-04", 1),
  ].filter(Boolean) as string[]
).concat([...STREETWEAR_MARKETING_GALLERY]).slice(0, 12);

/** Every catalog photo for grids, social, and editorial sections. */
export const allCatalogImages: string[] =
  catalogEntries.length > 0
    ? catalogEntries.flatMap((e) => [...e.images])
    : [...STREETWEAR_MARKETING_GALLERY];

export const galleryImages: string[] =
  allCatalogImages.length > 0 ? allCatalogImages.slice(0, 24) : [...STREETWEAR_MARKETING_GALLERY];

export function categoryHeroImage(category: string): string {
  return categoryMarketingImage(displayCategoryLabel(category));
}

export { categoryNames } from "@/lib/product-categories";

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    price,
  );
