/** Product photos are served from Cloudinary in production. */

import { isLegacyJewelleryImage, marketingImageAt, resolveStorefrontImage } from "@/lib/marketing-images";

export function isCloudinaryUrl(url: string): boolean {
  if (!url) return false;
  return /res\.cloudinary\.com/i.test(url) || /cloudinary\.com/i.test(url);
}

export function filterCloudinaryUrls(urls: string[]): string[] {
  return urls.filter((u) => typeof u === "string" && isCloudinaryUrl(u));
}

function seedFromString(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i++) h = (h * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function collectImageUrls(input: {
  images?: string[];
  image?: string;
  altImage?: string;
  sku?: string;
  slug?: string;
}): string[] {
  const merged = productGalleryUrls(input);
  const cloud = filterCloudinaryUrls(merged);
  if (cloud.length > 0) return [...new Set(cloud)];
  return merged;
}

/** Unique gallery order: extra images, then primary, then alt (legacy jewellery → streetwear stills). */
export function productGalleryUrls(input: {
  images?: string[];
  image?: string;
  altImage?: string;
  sku?: string;
  slug?: string;
}): string[] {
  const seedBase = seedFromString(input.sku || input.slug || "novasa");
  const legacySku = /^(nec|bra)-/i.test((input.sku || "").trim());
  const raw = [...(input.images ?? []), input.image, input.altImage].filter(Boolean) as string[];
  const unique = [...new Set(raw)];
  const mapped = unique.map((url, i) => resolveStorefrontImage(url, seedBase + i));
  const allLegacy =
    legacySku ||
    unique.length === 0 ||
    unique.every((url) => isLegacyJewelleryImage(url) || url.startsWith("/catalog/"));

  if (allLegacy) {
    return [marketingImageAt(seedBase), marketingImageAt(seedBase + 1), marketingImageAt(seedBase + 2)];
  }
  return mapped;
}