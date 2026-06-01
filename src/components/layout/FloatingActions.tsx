import { Phone, CalendarCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { telHref, waHref } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className="relative size-14 grid place-items-center rounded-full bg-whatsapp text-white shadow-premium hover:scale-110 transition"
      >
        <span className="absolute inset-0 rounded-full bg-whatsapp animate-ping opacity-30" />
        <WhatsAppIcon className="size-7 relative" />
      </a>
      <a
        href={telHref}
        aria-label="Call Now"
        className="size-14 grid place-items-center rounded-full bg-gradient-cta text-primary-foreground shadow-premium hover:scale-110 transition"
      >
        <Phone className="size-6" />
      </a>
      <a
        href="/#book"
        aria-label="Book Service"
        className="hidden md:grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-premium hover:scale-110 transition"
      >
        <CalendarCheck className="size-6" />
      </a>
    </div>
  );
}
