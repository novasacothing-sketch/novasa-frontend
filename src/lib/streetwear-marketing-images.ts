const unsplash = (photoId: string, width = 900) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=80`;

/** Editorial / grid photos — streetwear & Gen Z clothing (Unsplash). */
export const STREETWEAR_MARKETING_GALLERY: readonly string[] = [
  unsplash("photo-1515886657613-9f3515b0c78f", 900),
  unsplash("photo-1556821840-3a63f95609a7", 900),
  unsplash("photo-1521572163474-6864f9cf17ab", 900),
  unsplash("photo-1490481651871-ab68de25d43d", 900),
  unsplash("photo-1617137968427-85924c800a22", 900),
  unsplash("photo-1469334031218-e382a71b716b", 900),
  unsplash("photo-1503342397331-f5ce78325d1e", 900),
  unsplash("photo-1445205170230-053b83016050", 900),
  unsplash("photo-1496747611176-843222e1e91c", 900),
  unsplash("photo-1539109136884-7d06e4aa4a0f", 900),
  unsplash("photo-1512436996611-fbd65884d0f0", 900),
  unsplash("photo-1543269663-7bbf50ebb8ce", 900),
  unsplash("photo-1509631179647-0177331693ae", 900),
  unsplash("photo-1552374196-1ab2a1c593e8", 900),
  unsplash("photo-1578587018457-9a59e5c19c88", 900),
  unsplash("photo-1624373519768-483f8cf19c4e", 900),
  unsplash("photo-1539533118728-dee9daead29a", 900),
  unsplash("photo-1583743814966-8936f5b7be1a", 900),
  unsplash("photo-1591047139829-d91aecb6caea", 900),
  unsplash("photo-1479064559602-3cc3feaa0890", 900),
  unsplash("photo-1490481651871-ab68de25d43d", 900),
  unsplash("photo-1529139574484-303536f2e83c", 900),
  unsplash("photo-1551028719-22167cc9a930", 900),
  unsplash("photo-1618356658953-9f0c5e6ccfd6", 900),
] as const;

export const MARKETING_HERO_STILL = STREETWEAR_MARKETING_GALLERY[6];
export const MARKETING_CAMPAIGN_IMAGE = STREETWEAR_MARKETING_GALLERY[0];
export const MARKETING_LOOK_IMAGE = STREETWEAR_MARKETING_GALLERY[5];
// Brand story - lifestyle clothing shot
export const MARKETING_STORY_IMAGE = unsplash("photo-1591195853828-11db59a44f6b", 900);
export const MARKETING_STORY_IMAGE_FALLBACK = STREETWEAR_MARKETING_GALLERY[2];

export function marketingImageAt(index: number, width = 900): string {
  const gallery = STREETWEAR_MARKETING_GALLERY;
  const id = gallery[((index % gallery.length) + gallery.length) % gallery.length]!;
  if (width === 900) return id;
  const photoId = id.match(/photo-[a-zA-Z0-9-]+/)?.[0];
  return photoId ? unsplash(photoId, width) : id;
}