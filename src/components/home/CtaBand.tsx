import { Phone, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, telHref } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="py-16 bg-gradient-cta text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 [background:radial-gradient(60%_60%_at_80%_20%,white_0%,transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">Washing machine acting up? We'll fix it today.</h2>
          <p className="mt-3 text-primary-foreground/85">Talk to a real expert in under 60 seconds.</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button asChild size="lg" className="rounded-full h-12 px-7 bg-card text-primary hover:bg-card/90">
            <a href={telHref}><Phone className="size-5" /> {SITE.phoneDisplay}</a>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-white/40 text-primary-foreground bg-white/10 hover:bg-white/20">
            <a href="#book"><CalendarCheck className="size-5" /> Book Service</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
