import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LazyImage } from "@/components/ui/lazy-image";
import { galleryImages, media } from "@/lib/catalog";
import { apiFetch } from "@/lib/api";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";
import { formatContactAddress, useSiteSettings } from "@/lib/use-site-settings";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Novasa | Premium Streetwear Gota, Ahmedabad" },
      {
        name: "description",
        content: `Contact Novasa — ${NOVASA_BUSINESS.phoneDisplay}, ${NOVASA_BUSINESS.locationShort}, ${NOVASA_BUSINESS.instagramHandle}.`,
      },
      { property: "og:title", content: "Contact Novasa" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { data: settings } = useSiteSettings();
  const contact = settings.contact;
  const address = formatContactAddress(contact);
  const phone = contact.phone?.trim() || NOVASA_BUSINESS.phoneDisplay;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneField, setPhoneField] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    try {
      await apiFetch("/submissions", {
        method: "POST",
        body: JSON.stringify({
          type: "contact",
          name,
          email,
          phone: phoneField,
          message,
          sourcePath: "/contact",
        }),
      });
      toast.success("Message sent — we will get back to you soon.");
      setName("");
      setEmail("");
      setPhoneField("");
      setMessage("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not send message");
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-screen bg-background px-5 pb-24 pt-40">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[.24em] text-accent">NOVASA</p>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl">Contact Us</h1>
          <p className="mt-4 font-display text-2xl text-primary">{NOVASA_BUSINESS.productLine}</p>
          <p className="mt-2 text-muted-foreground">{NOVASA_BUSINESS.qualityTagline}</p>
          <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              Instagram:{" "}
              <a
                href={NOVASA_BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground underline"
              >
                {NOVASA_BUSINESS.instagramHandle}
              </a>{" "}
              ({NOVASA_BUSINESS.audienceLabel})
            </p>
            <p>
              Phone:{" "}
              <a href={`tel:${NOVASA_BUSINESS.phoneTel}`} className="text-foreground underline">
                {phone}
              </a>
            </p>
            {address && (
              <p className="whitespace-pre-line">
                📍 {address}
                <br />
                <a
                  href={NOVASA_BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-foreground underline"
                >
                  Open in Google Maps
                </a>
              </p>
            )}
            <p>
              <a
                href={NOVASA_BUSINESS.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-[#25D366] px-4 py-2 font-semibold text-white hover:bg-[#20bd5a]"
              >
                Join WhatsApp group
              </a>
            </p>
          </div>
          <form className="mt-10 grid gap-4" onSubmit={onSubmit}>
            <input
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-input bg-background p-4 outline-none focus:border-primary"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-input bg-background p-4 outline-none focus:border-primary"
            />
            <input
              placeholder="Mobile (optional)"
              value={phoneField}
              onChange={(e) => setPhoneField(e.target.value)}
              className="border border-input bg-background p-4 outline-none focus:border-primary"
            />
            <textarea
              required
              placeholder="Your message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border border-input bg-background p-4 outline-none focus:border-primary"
            />
            <Button type="submit" disabled={sending}>
              {sending ? "Sending…" : "Send a message"}
            </Button>
          </form>
        </div>
        <LazyImage
          src={media.campaignImage}
          alt="Novasa streetwear"
          optimizeWidth={720}
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-3 gap-2 sm:grid-cols-6">
        {galleryImages.slice(0, 6).map((src, i) => (
          <LazyImage key={src} src={src} alt={`Novasa style ${i + 1}`} optimizeWidth={240} className="aspect-square object-cover" />
        ))}
      </div>
    </main>
  );
}