import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";

const brands = ["LG", "Samsung", "IFB", "Whirlpool", "Bosch", "Panasonic", "Haier", "Godrej", "Onida", "Electrolux"];

export function Brands() {
  return (
    <section className="py-20 bg-secondary">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Brands We Service" title="Every Major Washing Machine Brand" sub="Authorized-grade service for all top brands in India." />
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {brands.map((b, i) => (
            <motion.div
              key={b}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="aspect-[5/3] grid place-items-center rounded-2xl bg-card border border-border shadow-soft hover:shadow-glow hover:border-electric/40 transition-all cursor-default"
            >
              <span className="text-xl md:text-2xl font-bold bg-gradient-cta bg-clip-text text-transparent">{b}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
