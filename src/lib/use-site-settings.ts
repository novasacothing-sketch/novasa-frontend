import { useQuery } from "@tanstack/react-query";
import { apiFetch, type PublicSiteSettings } from "@/lib/api";
import { ANNOUNCEMENT_BAR, BRAND, RETURN_REFUND_POLICY, SOCIAL, STORY_COPY } from "@/lib/cms-settings";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";

const fallback: PublicSiteSettings = {
  brandName: BRAND.name,
  subBrand: BRAND.subBrand,
  tagline: BRAND.tagline,
  announcementBar: ANNOUNCEMENT_BAR,
  contact: {
    email: "",
    phone: NOVASA_BUSINESS.phoneDisplay,
    whatsapp: NOVASA_BUSINESS.phoneDisplay,
    addressLine1: NOVASA_BUSINESS.addressLine1,
    addressLine2: "",
    city: "Gota",
    state: NOVASA_BUSINESS.state,
    pinCode: NOVASA_BUSINESS.pinCode,
    country: NOVASA_BUSINESS.country,
  },
  social: { ...SOCIAL },
  returnRefundPolicy: RETURN_REFUND_POLICY,
  storyCopy: { ...STORY_COPY },
  offerBannerImage: "",
  offerBannerImageMobile: "",
  heroVideoDesktop: "",
  heroVideoMobile: "",
};

export function useSiteSettings() {
  return useQuery({
    queryKey: ["public", "settings"],
    queryFn: async () => {
      try {
        const res = await apiFetch<{ settings: PublicSiteSettings }>("/settings");
        return res.settings;
      } catch {
        return fallback;
      }
    },
    staleTime: 60_000,
    initialData: fallback,
  });
}

export function formatContactAddress(contact: PublicSiteSettings["contact"]) {
  return [
    contact.addressLine1,
    contact.addressLine2,
    [contact.city, contact.state, contact.pinCode].filter(Boolean).join(", "),
    contact.country,
  ]
    .filter(Boolean)
    .join("\n");
}
