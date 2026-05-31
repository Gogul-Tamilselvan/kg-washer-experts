import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/section-header";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from "@/components/ui/carousel";

const reviews = [
  { name: "Priya Ramesh", area: "Velachery", text: "Booked at 10 AM, technician came by noon. Fixed my IFB drum issue same day. Very professional and clean work." },
  { name: "Arun Kumar", area: "Anna Nagar", text: "Honest pricing and genuine parts. Other services quoted ₹4000 for the same PCB repair — KG did it for ₹1800." },
  { name: "Lakshmi Iyer", area: "Tambaram", text: "Annual maintenance plan is fantastic. They remember to call before each visit. Highly recommend." },
  { name: "Mohammed Asif", area: "Porur", text: "Samsung front-loader water leak fixed perfectly. Technician explained everything. 5 stars." },
  { name: "Sneha Devi", area: "Adyar", text: "Quick, neat, and very polite. Will only call KG Home Care from now on." },
  { name: "Karthik R.", area: "Ambattur", text: "Deep cleaning service made my old Whirlpool look brand new. Worth every rupee." },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Testimonials" title="Loved by 1,200+ Households" sub="Real reviews from real customers across Chennai." />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <Carousel opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {reviews.map((r) => (
                <CarouselItem key={r.name} className="md:basis-1/2 lg:basis-1/3">
                  <div className="h-full rounded-2xl bg-card border border-border shadow-soft p-6 m-1">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
                    </div>
                    <p className="mt-3 text-sm text-foreground/90 leading-relaxed">"{r.text}"</p>
                    <div className="mt-5 flex items-center gap-3">
                      <div className="size-10 rounded-full bg-gradient-cta text-primary-foreground grid place-items-center font-semibold">
                        {r.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{r.name}</div>
                        <div className="text-xs text-muted-foreground">{r.area}</div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
}
