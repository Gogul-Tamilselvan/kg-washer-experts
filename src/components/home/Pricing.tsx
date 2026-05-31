import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui/section-header";

const plans = [
  { name: "Basic Inspection", price: "299", desc: "On-site diagnosis & quote", features: ["Doorstep visit", "Full diagnosis", "Written estimate", "No-fix no-fee"] },
  { name: "Installation Service", price: "499", desc: "Safe expert setup", features: ["Unboxing & leveling", "Water + drain fitting", "First-cycle test", "15-day warranty"] },
  { name: "Annual Maintenance", price: "2499", popular: true, desc: "Best value — peace of mind", features: ["4 service visits", "Priority response", "Drum + filter cleaning", "10% off spare parts"] },
  { name: "Deep Cleaning", price: "999", desc: "Like-new freshness", features: ["Drum descaling", "Filter & gasket clean", "Detergent flush", "Odor removal"] },
];

export function Pricing() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Pricing" title="Transparent, Honest Pricing" sub="Flat rates. No hidden fees. Spare parts billed separately at MRP." />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className={`relative rounded-3xl p-7 border transition-all ${
                p.popular
                  ? "bg-gradient-cta text-primary-foreground border-transparent shadow-premium scale-[1.02]"
                  : "bg-card border-border shadow-soft hover:shadow-premium"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-card text-primary text-xs font-bold px-3 py-1 shadow-soft">
                  <Sparkles className="size-3" /> Most Popular
                </span>
              )}
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className={`text-sm mt-1 ${p.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.desc}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-bold">₹{p.price}</span>
                <span className={`text-sm ${p.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}>onwards</span>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`size-4 mt-0.5 ${p.popular ? "text-primary-foreground" : "text-success"}`} /> {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`mt-6 w-full rounded-full ${p.popular ? "bg-card text-primary hover:bg-card/90" : "bg-gradient-cta"}`}
              >
                <a href="#book">Book Now</a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
