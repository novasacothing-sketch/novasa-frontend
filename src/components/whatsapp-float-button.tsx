import { MessageCircle } from "lucide-react";
import { NOVASA_BUSINESS } from "@/lib/novasa-business";
import { cn } from "@/lib/utils";

type WhatsAppFloatButtonProps = {
  className?: string;
};

export function WhatsAppFloatButton({ className }: WhatsAppFloatButtonProps) {
  return (
    <a
      href={NOVASA_BUSINESS.whatsappGroupUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#20bd5a] md:bottom-6",
        className,
      )}
      aria-label={NOVASA_BUSINESS.whatsappGroupLabel}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}