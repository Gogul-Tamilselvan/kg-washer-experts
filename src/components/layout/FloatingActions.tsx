import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { telHref, waHref } from "@/lib/site";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="size-14 grid place-items-center rounded-full bg-whatsapp text-white shadow-premium hover:scale-110 transition"
      >
        <MessageCircle className="size-6" />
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
