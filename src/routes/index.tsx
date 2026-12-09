import { createFileRoute } from "@tanstack/react-router";
import { CinematicHero } from "@/components/home/cinematic-hero";
import { ConnectSection } from "@/components/home/connect-section";
import { DiwaliOfferSection } from "@/components/home/diwali-offer-section";
import {
  BrandStorySection,
  CampaignSection,
  CategorySection,
  NewArrivalsSection,
  NewsletterSection,
  SocialSection,
  WhyNovasaSection,
} from "@/components/home/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Novasa | Gen Z Clothing for Women & Men" },
      {
        name: "description",
        content: "Shop bold Gen Z clothing — hoodies, streetwear, tees and accessories for women and men.",
      },
      { property: "og:title", content: "Novasa Studio" },
      { property: "og:description", content: "Dress loud. Move different." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <CinematicHero />
      <CategorySection />
      <NewArrivalsSection />
      <DiwaliOfferSection />
      <CampaignSection />
      <BrandStorySection />
      <WhyNovasaSection />
      <SocialSection />
      <ConnectSection />
      <NewsletterSection />
    </main>
  );
}
