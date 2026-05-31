import { createFileRoute } from "@tanstack/react-router";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBand } from "@/components/home/CtaBand";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — KG Home Care" },
      { name: "description", content: "Read genuine reviews from 1,200+ households across Chennai who trust KG Home Care for washing machine service." },
      { property: "og:title", content: "Testimonials — KG Home Care" },
      { property: "og:description", content: "1,200+ verified five-star reviews." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: () => (
    <>
      <section className="bg-gradient-hero py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Loved by Households Across Chennai</h1>
          <p className="mt-4 text-muted-foreground">1,200+ verified reviews · 4.9 average rating</p>
        </div>
      </section>
      <Testimonials />
      <CtaBand />
    </>
  ),
});
