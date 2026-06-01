import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";

const featured = ["IFB", "LG", "Samsung", "Bosch", "Whirlpool"];
const others = ["Panasonic", "Haier", "Godrej", "Onida", "Electrolux"];

export function Brands() {
  return (
    <section className="py-20 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Brands We Service"
          title="Every Major Washing Machine Brand"
          sub="Authorized-grade service for all top brands in India."
        />

        {/* Featured brands */}
        <div className="mt-12">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-primary mb-6">
            <ShieldCheck className="size-4" />
            <span className="uppercase tracking-wider">Authorized service experience for</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {featured.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="aspect-[5/3] grid place-items-center rounded-2xl bg-card border-2 border-primary/30 shadow-premium hover:shadow-glow hover:border-electric transition-all cursor-default ring-1 ring-primary/10"
              >
                <span className="text-2xl md:text-3xl font-extrabold bg-gradient-cta bg-clip-text text-transparent">
                  {b}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other brands */}
        <div className="mt-14">
          <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
            We also service
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {others.map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="aspect-[5/3] grid place-items-center rounded-xl bg-card border border-border shadow-soft hover:shadow-glow hover:border-electric/40 transition-all cursor-default"
              >
                <span className="text-lg md:text-xl font-bold text-foreground/80">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
