import { motion } from "framer-motion";
import { Phone, UserCheck, Home, Stethoscope, Wrench, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const steps = [
  { icon: Phone, t: "Book Service", d: "Call, WhatsApp, or fill the form." },
  { icon: UserCheck, t: "Technician Assigned", d: "Nearest certified expert dispatched." },
  { icon: Home, t: "Home Visit", d: "On-time doorstep arrival." },
  { icon: Stethoscope, t: "Diagnosis", d: "Transparent estimate before work." },
  { icon: Wrench, t: "Repair & Testing", d: "Quality fix, full testing on site." },
  { icon: ShieldCheck, t: "Warranty Support", d: "30-day service warranty included." },
];

export function Process() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="How It Works" title="Simple 6-Step Service Process" />
        <div className="mt-14 grid md:grid-cols-3 lg:grid-cols-6 gap-6 relative">
          {steps.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="relative text-center"
            >
              <div className="relative mx-auto size-16 grid place-items-center rounded-2xl bg-gradient-cta text-primary-foreground shadow-premium">
                <s.icon className="size-7" />
                <span className="absolute -top-2 -right-2 size-6 grid place-items-center rounded-full bg-card border border-border text-xs font-bold text-primary">
                  {i + 1}
                </span>
              </div>
              <h4 className="mt-4 font-semibold">{s.t}</h4>
              <p className="text-sm text-muted-foreground mt-1">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
