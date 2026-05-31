import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().regex(/^[0-9 +\-()]{7,15}$/, "Enter a valid phone number"),
  area: z.string().trim().min(2, "Enter your area").max(80),
  brand: z.string().min(1, "Select brand"),
  problem: z.string().trim().min(5, "Describe the issue").max(500),
});

const brands = ["LG", "Samsung", "IFB", "Whirlpool", "Bosch", "Panasonic", "Haier", "Godrej", "Onida", "Electrolux", "Other"];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [brand, setBrand] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    data.brand = brand;
    const r = schema.safeParse(data);
    if (!r.success) {
      const fe: Record<string, string> = {};
      r.error.issues.forEach((i) => { fe[i.path[0] as string] = i.message; });
      setErrors(fe);
      return;
    }
    setErrors({});
    try {
      const all = JSON.parse(localStorage.getItem("kg_bookings") || "[]");
      all.push({ ...r.data, at: new Date().toISOString() });
      localStorage.setItem("kg_bookings", JSON.stringify(all));
    } catch {}
    setSubmitted(true);
    toast.success("Booking received! Our technician will call you shortly.");
  }

  return (
    <section id="book" className="relative -mt-16 z-10 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-5xl rounded-3xl bg-card shadow-premium border border-border p-6 md:p-10"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="size-11 grid place-items-center rounded-xl bg-gradient-cta text-primary-foreground">
            <CalendarCheck className="size-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Book a Technician</h3>
            <p className="text-sm text-muted-foreground">Free inspection · Same-day visit · No-fix no-fee</p>
          </div>
        </div>

        {submitted ? (
          <div className="rounded-2xl bg-success/10 border border-success/30 p-8 text-center">
            <CheckCircle2 className="size-12 text-success mx-auto" />
            <h4 className="mt-3 text-lg font-bold">Booking confirmed</h4>
            <p className="text-muted-foreground mt-1">A KG Home Care expert will reach out within 15 minutes.</p>
            <Button className="mt-5 rounded-full" onClick={() => setSubmitted(false)} variant="outline">Book another</Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-4" noValidate>
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="Your name" className="mt-1.5" />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" placeholder="+91 9xxxxxxxxx" className="mt-1.5" />
              {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
            </div>
            <div>
              <Label htmlFor="area">Area / Locality</Label>
              <Input id="area" name="area" placeholder="e.g. Velachery" className="mt-1.5" />
              {errors.area && <p className="text-xs text-destructive mt-1">{errors.area}</p>}
            </div>
            <div>
              <Label>Machine Brand</Label>
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger className="mt-1.5 w-full"><SelectValue placeholder="Select brand" /></SelectTrigger>
                <SelectContent>
                  {brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.brand && <p className="text-xs text-destructive mt-1">{errors.brand}</p>}
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="problem">Describe the problem</Label>
              <Textarea id="problem" name="problem" rows={3} placeholder="e.g. Drum not spinning, water leaking from bottom…" className="mt-1.5" />
              {errors.problem && <p className="text-xs text-destructive mt-1">{errors.problem}</p>}
            </div>
            <Button type="submit" size="lg" className="md:col-span-2 rounded-full h-12 bg-gradient-cta hover:shadow-glow">
              Book Technician
            </Button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
