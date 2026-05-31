import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const areas = ["Chennai", "Tambaram", "Velachery", "Anna Nagar", "Porur", "Avadi", "Ambattur", "Adyar", "T. Nagar", "OMR", "Mylapore", "Guindy"];

export function ServiceAreas() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Service Areas" title="Doorstep Service Across Chennai" sub="We cover every corner of the city — same-day visits available." />
        <div className="mt-12 grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="rounded-3xl bg-card border border-border p-8 shadow-soft">
            <div className="flex flex-wrap gap-3">
              {areas.map((a) => (
                <span key={a} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-primary text-sm font-medium hover:bg-gradient-cta hover:text-primary-foreground transition cursor-default">
                  <MapPin className="size-4" /> {a}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Don't see your area? <a href="#book" className="text-primary font-medium underline-offset-4 hover:underline">Check availability</a> — we're expanding fast.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden border border-border shadow-soft min-h-[320px]">
            <iframe
              title="KG Home Care Service Area"
              src="https://www.google.com/maps?q=Chennai&output=embed"
              className="w-full h-full min-h-[320px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
