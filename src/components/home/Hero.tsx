import { motion } from "framer-motion";
import { Star, Clock, Wrench, BadgeCheck, MessageCircle, CalendarCheck } from "lucide-react";
import heroImg from "@/assets/hero-technician.jpg";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { waHref } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 -z-10 opacity-40 [background:radial-gradient(60%_60%_at_20%_20%,var(--sky)_0%,transparent_70%)]" />
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-success/10 text-success px-3 py-1 text-xs font-semibold">
            <span className="size-2 rounded-full bg-success animate-pulse" /> Same Day Service Available
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
            Expert Washing Machine{" "}
            <span className="bg-gradient-cta bg-clip-text text-transparent">Repair & Service</span> at Your Doorstep
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-xl">
            Fast, affordable, and professional washing machine repair by certified technicians.
            Genuine spare parts. 30-day service warranty. All brands covered.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full bg-gradient-cta hover:shadow-glow h-12 px-7">
              <a href="#book"><CalendarCheck className="size-5" /> Book Service</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full h-12 px-7 border-whatsapp text-whatsapp hover:bg-whatsapp hover:text-white">
              <a href={waHref} target="_blank" rel="noopener"><MessageCircle className="size-5" /> WhatsApp Now</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2"><BadgeCheck className="size-5 text-primary" /> Certified Technicians</div>
            <div className="flex items-center gap-2"><Wrench className="size-5 text-primary" /> Genuine Parts</div>
            <div className="flex items-center gap-2"><Clock className="size-5 text-primary" /> 60-min Response</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 bg-gradient-cta rounded-3xl opacity-20 blur-2xl" />
          <img
            src={heroImg}
            alt="KG Home Care technician repairing washing machine"
            width={1280}
            height={1280}
            className="relative rounded-3xl shadow-premium object-cover w-full aspect-square"
          />
          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="absolute -left-4 top-10 glass rounded-2xl p-4 shadow-premium"
          >
            <div className="text-2xl font-bold text-primary"><AnimatedCounter value={5000} suffix="+" /></div>
            <div className="text-xs text-muted-foreground">Repairs Completed</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="absolute -right-4 top-1/3 glass rounded-2xl p-4 shadow-premium"
          >
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">4.9 / 5 · 1,200+ reviews</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="absolute -left-4 bottom-8 glass rounded-2xl p-4 shadow-premium"
          >
            <div className="text-2xl font-bold text-primary"><AnimatedCounter value={10} suffix="+ yrs" /></div>
            <div className="text-xs text-muted-foreground">Experience</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
