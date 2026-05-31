import { createFileRoute } from "@tanstack/react-router";
import { Pricing } from "@/components/home/Pricing";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — KG Home Care" },
      { name: "description", content: "Transparent washing machine service pricing. Inspection from ₹299, installation ₹499, AMC from ₹2,499." },
      { property: "og:title", content: "Pricing — KG Home Care" },
      { property: "og:description", content: "Flat, transparent pricing for washing machine service." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: () => (
    <>
      <section className="bg-gradient-hero py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Honest, Upfront Pricing</h1>
          <p className="mt-4 text-muted-foreground">No surprises. Quote shared before any work begins.</p>
        </div>
      </section>
      <Pricing />
      <CtaBand />
    </>
  ),
});
