import { SectionHeader } from "@/components/ui/section-header";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

const faqs = [
  { q: "How quickly can a technician visit?", a: "For most Chennai areas, we offer same-day service. Bookings before 4 PM usually receive a visit within 2–4 hours." },
  { q: "Do you provide warranty?", a: "Yes. Every repair includes a 30-day service warranty. Spare parts carry the manufacturer's warranty." },
  { q: "Do you use genuine spare parts?", a: "Always. We use OEM/brand-original parts and provide a bill with part numbers for your records." },
  { q: "Which brands do you service?", a: "All major brands including LG, Samsung, IFB, Whirlpool, Bosch, Panasonic, Haier, Godrej, Onida, and Electrolux." },
  { q: "What are the service charges?", a: "Inspection starts at ₹299, installation at ₹499, deep cleaning at ₹999, and AMC plans from ₹2,499/year. Any repair is quoted upfront before work begins." },
];

export function Faq() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow="FAQ" title="Frequently Asked Questions" />
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`f${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-soft data-[state=open]:shadow-premium">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
