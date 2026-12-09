import { Link } from "@tanstack/react-router";
import { BrandLogo } from "@/components/brand-logo";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";

export function SiteFooter() {
  return (
    <footer className="mb-16 border-t border-border bg-background px-5 py-14 md:mb-0 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <BrandLogo />
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            {NOVASA_BUSINESS.productLine}. {NOVASA_BUSINESS.qualityTagline}.{" "}
            {NOVASA_BUSINESS.audienceLabel} —{" "}
            <a
              href={NOVASA_BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:underline"
            >
              {NOVASA_BUSINESS.instagramHandle}
            </a>
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            <a href={`tel:${NOVASA_BUSINESS.phoneTel}`} className="hover:text-foreground">
              📞 {NOVASA_BUSINESS.phoneDisplay}
            </a>
            <br />
            📍 {NOVASA_BUSINESS.locationShort}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={NOVASA_BUSINESS.whatsappGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-wide text-[#25D366] hover:underline"
            >
              WhatsApp group
            </a>
            <a
              href={NOVASA_BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-wide text-foreground hover:underline"
            >
              Google Maps
            </a>
          </div>
        </div>
        <FooterColumn
          title="SHOP"
          links={[
            ["New Arrivals", "/new-arrivals"],
            ["Shop All", "/shop"],
          ]}
        />
        <FooterColumn
          title="ABOUT"
          links={[
            ["Our Story", "/about"],
            ["FAQ", "/faq"],
            ["Contact", "/contact"],
          ]}
        />
        <FooterColumn
          title="CUSTOMER CARE"
          links={[
            ["Track Order", "/track-order"],
            ["Shipping Policy", "/shipping-policy"],
            ["Sales Policy", "/return-policy"],
            ["Terms & Conditions", "/terms"],
            ["Privacy Policy", "/privacy"],
          ]}
        />
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>© 2026 Novasa · {NOVASA_BUSINESS.city}</span>
        <span>Secure online payments</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold tracking-[0.2em]">{title}</h3>
      <div className="mt-5 flex flex-col gap-3">
        {links.map(([label, to]) => (
          <Link key={to} to={to} className="text-sm text-muted-foreground hover:text-primary">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}