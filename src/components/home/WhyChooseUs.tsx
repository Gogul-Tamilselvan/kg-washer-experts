import { motion } from "framer-motion";
import { Award, PackageCheck, Home, Zap, IndianRupee, ShieldCheck, Eye, Timer } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const features = [
  { icon: Award, t: "Certified Technicians", d: "Background-verified, trained experts." },
  { icon: PackageCheck, t: "Genuine Spare Parts", d: "OEM parts with brand warranty." },
  { icon: Home, t: "Doorstep Service", d: "We come to you — no machine pickup." },
  { icon: Zap, t: "Same Day Support", d: "Book today, fixed today." },
  { icon: IndianRupee, t: "Affordable Pricing", d: "Transparent flat-rate fees." },
  { icon: ShieldCheck, t: "Service Warranty", d: "30-day post-service guarantee." },
  { icon: Eye, t: "Transparent Charges", d: "Quote shared before any work." },
  { icon: Timer, t: "Quick Response", d: "60-minute callback window." },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-gradient-hero">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Why Choose Us" title="The KG Home Care Difference" sub="Service you can trust — built on transparency, skill, and care." />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="rounded-2xl bg-card border border-border p-6 shadow-soft hover:border-electric/40 hover:shadow-premium transition-all"
            >
              <div className="size-12 grid place-items-center rounded-xl bg-gradient-cta text-primary-foreground">
                <f.icon className="size-6" />
              </div>
              <h3 className="mt-4 font-semibold">{f.t}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
