import { createFileRoute } from "@tanstack/react-router";
import { Services } from "@/components/home/Services";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — KG Home Care" },
      { name: "description", content: "Complete washing machine services: repair, installation, drum cleaning, PCB & motor repair, AMC, and more." },
      { property: "og:title", content: "Services — KG Home Care" },
      { property: "og:description", content: "Complete washing machine services across Chennai." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: () => (
    <>
      <section className="bg-gradient-hero py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold">All Services in One Place</h1>
          <p className="mt-4 text-muted-foreground">Pick the service you need — book in under 30 seconds.</p>
        </div>
      </section>
      <Services />
      <CtaBand />
    </>
  ),
});
