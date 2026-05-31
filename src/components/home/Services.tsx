import { motion } from "framer-motion";
import {
  Wrench, Settings2, Sparkles, Droplets, Cpu, Cog, Lock, RotateCw, ShieldCheck, SprayCan, ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

export const services = [
  { icon: Wrench, title: "Washing Machine Repair", desc: "Diagnosis & fix for all faults, top-load and front-load." },
  { icon: Settings2, title: "Installation Service", desc: "Safe setup, water/drain connections, leveling & testing." },
  { icon: Sparkles, title: "Drum Cleaning", desc: "Deep drum descaling to remove odor and bacteria." },
  { icon: Droplets, title: "Water Leakage Repair", desc: "Pump, hose & seal repair to stop drips for good." },
  { icon: Cpu, title: "PCB Repair", desc: "Electronic control board repair or replacement." },
  { icon: Cog, title: "Motor Repair", desc: "Motor rewinding, bearing & belt replacement." },
  { icon: Lock, title: "Door Lock Repair", desc: "Door interlock and latch replacement for front-loaders." },
  { icon: RotateCw, title: "Spin Issue Repair", desc: "Fix spin failures, vibrations & unbalanced drums." },
  { icon: ShieldCheck, title: "Annual Maintenance", desc: "AMC with priority service & free preventive checks." },
  { icon: SprayCan, title: "Deep Cleaning Service", desc: "Internal & external cleaning to keep your machine like-new." },
];

export function Services() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Our Services"
          title="Complete Washing Machine Care"
          sub="Specialists in every kind of washing machine service. One call, end-to-end fix."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 5) * 0.05 }}
              className="group rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all"
            >
              <div className="size-12 grid place-items-center rounded-xl bg-accent text-primary group-hover:bg-gradient-cta group-hover:text-primary-foreground transition">
                <s.icon className="size-6" />
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
              <a href="#book" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="size-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
