/** Editable storefront copy — wire to admin CMS when backend is live. */

import { NOVASA_BUSINESS } from "@/lib/novasa-business";
import { NOVASA_ANNOUNCEMENT_BAR } from "@/lib/promotions";

export const BRAND = {
  name: "Novasa",
  subBrand: `${NOVASA_BUSINESS.productLine} · ${NOVASA_BUSINESS.qualityTagline}`,
  tagline: `${NOVASA_BUSINESS.audienceLabel} · ${NOVASA_BUSINESS.instagramHandle}`,
  category: "Premium Streetwear",
} as const;

export const ANNOUNCEMENT_BAR = NOVASA_ANNOUNCEMENT_BAR;

export const SOCIAL = {
  instagramHandle: NOVASA_BUSINESS.instagramHandle,
  instagramUrl: NOVASA_BUSINESS.instagramUrl,
} as const;

export const RETURN_REFUND_POLICY =
  "Easy returns within 7 days on unworn items with tags. Refunds processed after quality check.";

export const STORY_COPY = {
  headline: NOVASA_BUSINESS.productLine,
  body: `${NOVASA_BUSINESS.qualityTagline}. Based in ${NOVASA_BUSINESS.locationShort}, we drop premium streetwear tees and fits made for women who want quality fabric, trending cuts, and honest pricing. DM us on ${NOVASA_BUSINESS.instagramHandle} or join our WhatsApp community for restocks and new drops.`,
  highlight: "Best quality. Most trending.",
} as const;

export const FOUNDER_STORY = {
  title: "Built for the scroll generation",
  subtitle: "Why Novasa exists",
  paragraphs: [
    "We got tired of basics that look good online and feel mid in person.",
    "Novasa started as a mood board — Y2K layers, baggy denim, chrome accessories, and unisex fits that don't gatekeep.",
    "Today we're a full clothing label for women and men: drops you can swap in admin, hero videos you control, and pricing that respects your cart.",
    "This isn't quiet luxury. It's loud, wearable, and made to be restyled.",
    "Thanks for pulling up — tag us when you style your fit.",
  ],
  signOff: {
    closing: "Stay loud,",
    name: "Team Novasa",
    role: "Novasa Studio",
  },
  tagline: "Dress loud. Move different.",
} as const;

const heroScrollLegacy =
  (import.meta.env.VITE_HERO_SCROLL_VIDEO as string | undefined)?.trim() || undefined;

const DEFAULT_HERO_VIDEO_DESKTOP =
  "https://res.cloudinary.com/wqqwyp5t/video/upload/v1796734710/10378786-uhd_4096_2160_25fps.mp4";
const DEFAULT_HERO_VIDEO_MOBILE =
  "https://res.cloudinary.com/wqqwyp5t/video/upload/v1796734705/7667424-uhd_4096_2160_25fps.mp4";

export const HERO_VIDEO_MOBILE_SRC =
  (import.meta.env.VITE_HERO_VIDEO_MOBILE as string | undefined)?.trim() ||
  heroScrollLegacy ||
  DEFAULT_HERO_VIDEO_MOBILE;

export const HERO_VIDEO_DESKTOP_SRC =
  (import.meta.env.VITE_HERO_VIDEO_DESKTOP as string | undefined)?.trim() ||
  DEFAULT_HERO_VIDEO_DESKTOP;

export const HERO_SCROLL_VIDEO_SRC = HERO_VIDEO_MOBILE_SRC;

export const ADMIN_LOGIN_VIDEO_SRC =
  (import.meta.env.VITE_ADMIN_LOGIN_VIDEO as string | undefined)?.trim() || HERO_VIDEO_DESKTOP_SRC;

export const CATALOG_DEMO_NOTICE =
  "Product photos and videos are placeholders — replace them anytime from admin (products, offers, hero).";
