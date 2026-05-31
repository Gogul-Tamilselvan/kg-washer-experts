import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Users, Wrench, Award } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KG Home Care" },
      { name: "description", content: "10+ years of washing machine service expertise. Meet the team behind Chennai's trusted home appliance repair brand." },
      { property: "og:title", content: "About — KG Home Care" },
      { property: "og:description", content: "10+ years of washing machine service expertise across Chennai." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-hero py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-accent text-primary text-xs font-semibold uppercase">About Us</span>
          <h1 className="mt-4 text-4xl md:text-5xl font-bold">A decade of trusted washing machine care</h1>
          <p className="mt-5 text-muted-foreground text-lg">
            KG Home Care was founded with one mission — make professional washing machine
            service simple, honest, and affordable for every household in Chennai.
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <SectionHeader center={false} eyebrow="Our Story" title="Built on craftsmanship and trust" />
            <p className="mt-4 text-muted-foreground">
              What started as a single-technician workshop has grown into Chennai's leading
              washing machine specialist — serving 5,000+ homes with same-day doorstep service,
              genuine spare parts, and a 30-day warranty on every fix.
            </p>
            <ul className="mt-6 space-y-3">
              {["Brand-certified technicians", "Only OEM-grade spare parts", "Transparent flat-rate pricing", "No-fix no-fee guarantee"].map((p) => (
                <li key={p} className="flex gap-2"><CheckCircle2 className="size-5 text-success" /> {p}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Users, t: "5,000+", d: "Happy customers" },
              { icon: Wrench, t: "12+", d: "Service categories" },
              { icon: Award, t: "10+ yrs", d: "Experience" },
              { icon: CheckCircle2, t: "4.9 / 5", d: "Avg. rating" },
            ].map((s) => (
              <div key={s.d} className="rounded-2xl bg-card border border-border p-6 text-center shadow-soft">
                <s.icon className="size-7 text-primary mx-auto" />
                <div className="mt-3 text-2xl font-bold">{s.t}</div>
                <div className="text-sm text-muted-foreground">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
