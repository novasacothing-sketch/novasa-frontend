import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CreditCard, Gem, Gift, HeartHandshake, PackageCheck, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/ui/lazy-image";
import { ProductCard } from "@/components/product-card";
import { SOCIAL, STORY_COPY } from "@/lib/cms-settings";
import { formatPrice } from "@/lib/catalog";
import { categoryNames } from "@/lib/product-categories";
import {
  MARKETING_CAMPAIGN_IMAGE,
  MARKETING_LOOK_IMAGE,
  MARKETING_STORY_IMAGE,
  categoryMarketingImage,
  galleryFromProducts,
} from "@/lib/marketing-images";
import { categoryToSlug, usePublicProducts } from "@/lib/use-public-products";
import { SectionHeading } from "@/components/home/section-heading";
import { useStore } from "@/components/store-provider";
import { apiFetch } from "@/lib/api";
import { toast } from "sonner";

export function CategorySection() {
  return (
    <section className="bg-background px-5 py-16 sm:py-20 lg:px-10 lg:py-24">
      <SectionHeading eyebrow="DISCOVER" title="Shop by Category" />
      <div className="no-scrollbar mx-auto flex max-w-7xl snap-x gap-3 overflow-x-auto pb-4 sm:gap-4 lg:grid lg:grid-cols-4 lg:gap-5">
        {categoryNames.map((name) => {
          const imageUrl = categoryMarketingImage(name);
          const body = (
            <>
              <div className="relative h-full w-full overflow-hidden bg-muted">
                <LazyImage
                  src={imageUrl}
                  alt={`${name} category — Novasa clothing`}
                  optimizeWidth={640}
                  width={640}
                  height={853}
                  sizes="(max-width: 768px) 72vw, (max-width: 1024px) 40vw, 25vw"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  priority={categoryNames.indexOf(name) < 2}
                />
              </div>
              <div className="absolute inset-0 bg-card-shade" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground sm:p-5">
                <h3 className="font-display text-xl sm:text-2xl">{name}</h3>
                <span className="mt-2 flex items-center gap-2 text-[10px] tracking-[0.16em] opacity-0 transition group-hover:opacity-100">
                  SHOP CATEGORY <ArrowRight className="size-3" />
                </span>
              </div>
            </>
          );
          const cls =
            "group relative aspect-[3/4] min-w-[72vw] snap-start overflow-hidden rounded-sm transition-transform hover:translate-y-[-2px] sm:min-w-[40vw] lg:min-w-0";
          return name === "New Arrivals" ? (
            <Link key={name} to="/new-arrivals" className={cls}>
              {body}
            </Link>
          ) : (
            <Link
              key={name}
              to="/shop"
              search={{ category: categoryToSlug(name) }}
              className={cls}
            >
              {body}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function NewArrivalsSection() {
  const { data: products = [] } = usePublicProducts();
  const picks = products.filter((p) => p.badge === "NEW").slice(0, 4);
  const shown = picks.length ? picks : products.slice(0, 4);
  return (
    <section className="bg-secondary px-5 py-16 sm:py-20 lg:px-10 lg:py-24">
      <SectionHeading
        eyebrow="NEW ARRIVALS"
        title="Just In ✨"
        subtitle="Fresh drops, zero filler."
      />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:gap-6">
        {shown.map((p, i) => (
          <ProductCard key={p.id} product={p} priority={i < 4} />
        ))}
      </div>
      <div className="mt-8 text-center sm:mt-12">
        <Button asChild variant="outline" size="lg">
          <Link to="/new-arrivals">
            VIEW ALL NEW ARRIVALS <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

export function CampaignVideoSection() {
  const videoUrl = "https://res.cloudinary.com/wqqwyp5t/video/upload/v1796736276/5899511-hd_1920_1080_24fps.mp4";
  const videoPosterUrl = MARKETING_CAMPAIGN_IMAGE;

  return (
    <section className="relative min-h-[50vh] w-full overflow-hidden bg-black sm:min-h-[70vh] md:min-h-[85vh]">
      {/* Video Background - Desktop */}
      <video
        className="absolute inset-0 hidden h-full w-full object-cover md:block"
        src={videoUrl}
        poster={videoPosterUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      {/* Video Background - Mobile & Tablet */}
      <video
        className="absolute inset-0 h-full w-full object-cover md:hidden"
        src={videoUrl}
        poster={videoPosterUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      {/* Fallback Image */}
      <picture>
        <source media="(min-width: 768px)" srcSet={MARKETING_CAMPAIGN_IMAGE} />
        <img
          src={MARKETING_CAMPAIGN_IMAGE}
          alt="Novasa streetwear campaign"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[50vh] w-full max-w-7xl items-center justify-start px-5 py-10 text-primary-foreground sm:min-h-[70vh] sm:px-6 md:min-h-[85vh] md:px-10">
        <div className="max-w-lg">
          <p className="text-xs tracking-[0.25em] text-accent">THE STREET EDIT</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-7xl">Built for the feed.</h2>
          <p className="mt-5 leading-7 text-primary-foreground/90">
            Layered fits, cargos, and chrome details — styled for women and men who dress loud.
          </p>
          <Button asChild className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link to="/shop">SHOP THE EDIT</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function CampaignSection() {
  return <CampaignVideoSection />;
}

export function ShopTheLookSection() {
  const [active, setActive] = useState(0);
  const { addToBag } = useStore();
  const { data: products = [] } = usePublicProducts();
  const lookProducts = products.slice(0, 4);
  const hotspots = [
    { x: "28%", y: "25%", product: lookProducts[0] },
    { x: "43%", y: "47%", product: lookProducts[1] },
    { x: "42%", y: "79%", product: lookProducts[2] },
    { x: "30%", y: "82%", product: lookProducts[3] },
  ].filter((h): h is { x: string; y: string; product: (typeof lookProducts)[0] } =>
    Boolean(h.product),
  );
  const selected = hotspots[active]?.product ?? lookProducts[0];
  const lookHero = MARKETING_LOOK_IMAGE;
  if (!selected) return null;

  return (
    <section className="grid gap-0 bg-secondary lg:grid-cols-[1.35fr_0.65fr]">
      {/* Image Container */}
      <div className="relative hidden h-full min-h-[560px] overflow-hidden bg-muted lg:block">
        <LazyImage
          src={lookHero}
          alt="Novasa celebration edit — premium clothing styled looks"
          optimizeWidth={1000}
          width={1000}
          height={667}
          className="h-full w-full object-cover"
          priority
        />
        {hotspots.map((h, i) => (
          <button
            key={h.product.id}
            type="button"
            aria-label={`View ${h.product.name}`}
            onClick={() => setActive(i)}
            className="absolute flex size-8 items-center justify-center rounded-full border border-primary-foreground bg-primary/85 text-primary-foreground shadow-lg transition hover:bg-primary lg:size-10"
            style={{ left: h.x, top: h.y }}
          >
            <Plus className="size-4 lg:size-5" />
          </button>
        ))}
      </div>

      {/* Mobile Image */}
      <div className="relative h-[300px] overflow-hidden bg-muted sm:h-[400px] lg:hidden">
        <LazyImage
          src={lookHero}
          alt="Novasa celebration edit look"
          optimizeWidth={500}
          width={500}
          height={400}
          className="h-full w-full object-cover"
          priority
        />
      </div>

      {/* Product Details */}
      <div className="flex items-center p-5 sm:p-8 lg:p-14">
        <div className="w-full">
          <p className="text-xs tracking-[0.24em] text-accent">SHOP THE LOOK</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl">The celebration edit</h2>
          <p className="mt-5 text-sm text-muted-foreground sm:text-base">
            Tap the details to discover every piece in this curated look.
          </p>
          <div className="mt-10 border-y border-border py-6">
            <p className="font-display text-xl sm:text-2xl">{selected.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{formatPrice(selected.price)}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => addToBag(selected)} className="w-full sm:w-auto">
                ADD TO BAG
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto">
                <Link to="/products/$slug" params={{ slug: selected.slug }}>
                  VIEW PRODUCT
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandStorySection() {
  const storyImageUrl = MARKETING_STORY_IMAGE || "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=80";

  return (
    <section className="grid gap-0 bg-blush lg:grid-cols-2">
      {/* Image - Hidden on mobile, shown on desktop */}
      <div className="relative hidden h-full min-h-[480px] overflow-hidden bg-gradient-to-br from-muted to-muted/50 lg:block">
        <LazyImage
          src={storyImageUrl}
          alt="Novasa brand story — premium streetwear for Gen Z women and men"
          optimizeWidth={900}
          width={900}
          height={600}
          className="h-full w-full object-cover"
          priority
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            img.src = "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80";
          }}
        />
      </div>

      {/* Mobile Image - Shown only on small screens */}
      <div className="relative h-[300px] overflow-hidden bg-gradient-to-br from-muted to-muted/50 sm:h-[400px] lg:hidden">
        <LazyImage
          src={storyImageUrl}
          alt="Novasa brand story — our clothing journey"
          optimizeWidth={500}
          width={500}
          height={400}
          className="h-full w-full object-cover"
          priority
          onError={(e) => {
            const img = e.target as HTMLImageElement;
            img.src = "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=500&q=80";
          }}
        />
      </div>

      {/* Content */}
      <div className="flex items-center px-5 py-12 sm:px-8 sm:py-16 lg:px-20 lg:py-20">
        <div className="w-full max-w-xl">
          <p className="text-xs tracking-[0.25em] text-accent">ABOUT NOVASA</p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl">{STORY_COPY.headline}</h2>
          <p className="mt-6 whitespace-pre-line leading-7 text-muted-foreground sm:leading-8">
            {STORY_COPY.body}
          </p>
          <p className="mt-7 font-script text-2xl sm:text-3xl text-primary">{STORY_COPY.highlight}</p>
          <Button asChild variant="outline" className="mt-8">
            <Link to="/about">OUR STORY</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function WhyNovasaSection() {
  const items = [
    [Gem, "Trend-Forward Cuts"],
    [HeartHandshake, "Unisex Friendly"],
    [CreditCard, "Secure Checkout"],
    [PackageCheck, "Quality Fabrics"],
    [Gift, "Drop Packaging"],
  ] as const;
  return (
    <section className="bg-background px-5 py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 text-center md:grid-cols-5">
        {items.map(([Icon, label]) => (
          <div key={label}>
            <Icon className="mx-auto size-7 stroke-1 text-accent" />
            <p className="mt-4 font-display text-lg">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SocialSection() {
  const { data: products = [] } = usePublicProducts();
  const grid = galleryFromProducts(products, 24);
  return (
    <section className="bg-secondary px-5 py-16 sm:py-20 lg:py-24">
      <SectionHeading eyebrow="WEAR IT · STYLE IT · MAKE IT YOURS" title={SOCIAL.instagramHandle} />
      <p className="-mt-4 mb-8 text-center text-xs text-muted-foreground sm:-mt-6 sm:mb-10 sm:text-sm">
        Wear it. Style it. Make it yours.
      </p>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 sm:gap-2 sm:grid-cols-3 md:grid-cols-4 lg:gap-3 lg:grid-cols-6">
        {grid.map((src, i) => (
          <div key={`${src}-${i}`} className="relative overflow-hidden rounded-sm bg-muted">
            <LazyImage
              src={src}
              alt={`Novasa style inspiration ${i + 1} — clothing fashion`}
              optimizeWidth={320}
              width={320}
              height={320}
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
              className="aspect-square w-full object-cover transition duration-300 hover:scale-110"
              loading={i < 6 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
      <div className="mt-8 text-center sm:mt-12">
        <Button asChild variant="outline">
          <a href={SOCIAL.instagramUrl} target="_blank" rel="noopener noreferrer">
            FOLLOW OUR JOURNEY
          </a>
        </Button>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await apiFetch("/submissions", {
        method: "POST",
        body: JSON.stringify({ type: "newsletter", email, sourcePath: "/" }),
      });
      toast.success("You're on the Novasa list!");
      setEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not subscribe");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="bg-primary px-5 py-20 text-center text-primary-foreground border-t-4 border-accent">
      <p className="font-script text-sm tracking-[0.35em] text-accent">EARLY ACCESS</p>
      <h2 className="mt-3 font-display text-5xl">Join the Novasa List</h2>
      <p className="mx-auto mt-4 max-w-xl text-primary-foreground/70">
        Be the first to discover new drops and exclusive collections.
      </p>
      <form
        className="mx-auto mt-8 flex max-w-xl border-b border-primary-foreground/50"
        onSubmit={onSubmit}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="w-full bg-transparent px-2 py-4 outline-none placeholder:text-primary-foreground/50"
        />
        <Button type="submit" variant="ghost" className="text-primary-foreground" disabled={sending}>
          {sending ? "…" : "JOIN NOW"} <ArrowRight />
        </Button>
      </form>
    </section>
  );
}
