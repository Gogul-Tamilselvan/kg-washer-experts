import { Phone, Clock, Zap } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SITE, telHref, waHref } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden lg:block bg-gradient-primary text-primary-foreground text-sm">
      <div className="mx-auto max-w-7xl px-6 py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={telHref} className="flex items-center gap-2 hover:text-sky transition">
            <Phone className="size-4" /> {SITE.phoneDisplay}
          </a>
          <a href={waHref} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-sky transition">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
          <span className="flex items-center gap-2 opacity-90">
            <Clock className="size-4" /> {SITE.hours}
          </span>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 font-medium">
          <Zap className="size-4 text-success" /> Same Day Washing Machine Service Available
        </span>
      </div>
    </div>
  );
}
