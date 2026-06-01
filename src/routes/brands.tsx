import { createFileRoute } from "@tanstack/react-router";
import { Brands } from "@/components/home/Brands";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands We Service — KG Home Care" },
      { name: "description", content: "Authorized-grade washing machine service for IFB, LG, Samsung, Bosch, Whirlpool, plus Panasonic, Haier, Godrej, Onida, and Electrolux." },
      { property: "og:title", content: "Brands We Service — KG Home Care" },
      { property: "og:description", content: "All major washing machine brands serviced by certified technicians." },
      { property: "og:url", content: "/brands" },
    ],
    links: [{ rel: "canonical", href: "/brands" }],
  }),
  component: () => (
    <>
      <section className="bg-gradient-hero py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Every Major Brand, Expertly Serviced</h1>
          <p className="mt-4 text-muted-foreground">Authorized-grade service across all leading brands.</p>
        </div>
      </section>
      <Brands />
      <CtaBand />
    </>
  ),
});
