import { STOREFRONT_CATEGORIES, categoryToSlug } from "@/lib/product-categories";

export type StorefrontNavItem =
  | { kind: "link"; label: string; to: "/new-arrivals" | "/shop" | "/about" }
  | { kind: "category"; label: string; slug: string };

const categoryItems: StorefrontNavItem[] = STOREFRONT_CATEGORIES.map((name) => ({
  kind: "category",
  label: name.toUpperCase(),
  slug: categoryToSlug(name),
}));

/** Header + mobile menu links. */
export const storefrontNav: StorefrontNavItem[] = [
  { kind: "link", label: "NEW IN", to: "/new-arrivals" },
  ...categoryItems,
  { kind: "link", label: "SHOP ALL", to: "/shop" },
  { kind: "link", label: "ABOUT", to: "/about" },
];
