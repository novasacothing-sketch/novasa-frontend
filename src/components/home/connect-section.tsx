import { Instagram, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";

export function ConnectSection() {
  return (
    <section className="border-y border-border bg-secondary px-5 py-16 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-xs tracking-[0.24em] text-accent">NOVASA · GOTA, AHMEDABAD</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">{NOVASA_BUSINESS.productLine}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{NOVASA_BUSINESS.qualityTagline}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {NOVASA_BUSINESS.audienceLabel} ·{" "}
            <a
              href={NOVASA_BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline-offset-4 hover:underline"
            >
              {NOVASA_BUSINESS.instagramHandle}
            </a>
          </p>
          <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Phone className="size-4 shrink-0 text-accent" aria-hidden />
              <a href={`tel:${NOVASA_BUSINESS.phoneTel}`} className="hover:text-foreground">
                {NOVASA_BUSINESS.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>
                {NOVASA_BUSINESS.addressLine1}
                <br />
                {NOVASA_BUSINESS.city}, {NOVASA_BUSINESS.state} {NOVASA_BUSINESS.pinCode}
              </span>
            </li>
          </ul>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button asChild size="lg" className="w-full bg-[#25D366] text-white hover:bg-[#20bd5a]">
            <a href={NOVASA_BUSINESS.whatsappGroupUrl} target="_blank" rel="noopener noreferrer">
              Join WhatsApp group
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <a href={NOVASA_BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full">
            <a href={NOVASA_BUSINESS.instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram className="mr-2 size-4" />
              Follow {NOVASA_BUSINESS.instagramHandle}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}