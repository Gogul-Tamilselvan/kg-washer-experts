import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { BookingForm } from "@/components/home/BookingForm";
import { Services } from "@/components/home/Services";
import { Brands } from "@/components/home/Brands";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Process } from "@/components/home/Process";
import { Pricing } from "@/components/home/Pricing";
import { Testimonials } from "@/components/home/Testimonials";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { Faq } from "@/components/home/Faq";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KG Home Care — Washing Machine Repair & Service in Chennai" },
      { name: "description", content: "Same-day washing machine repair, installation, and maintenance. Certified technicians, genuine parts, 30-day warranty. Book in seconds." },
      { property: "og:title", content: "KG Home Care — Washing Machine Repair & Service in Chennai" },
      { property: "og:description", content: "Same-day washing machine repair, installation, and maintenance. Certified technicians, genuine parts, 30-day warranty." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <BookingForm />
      <Services />
      <Brands />
      <WhyChooseUs />
      <Process />
      <Pricing />
      <Testimonials />
      <ServiceAreas />
      <Faq />
      <CtaBand />
    </>
  );
}
