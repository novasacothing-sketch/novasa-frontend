/** Auto-generated from public/catalog — run: node scripts/generate-catalog.mjs */
export type CatalogEntry = {
  sku: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  mrp: number;
  badge?: "NEW" | "BESTSELLER";
  rating: number;
  reviews: number;
  images: readonly string[];
};

export const catalogEntries: readonly CatalogEntry[] = [] as const;
