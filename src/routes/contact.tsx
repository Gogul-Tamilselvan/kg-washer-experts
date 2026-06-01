import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { BookingForm } from "@/components/home/BookingForm";
import { SITE, telHref, waHref, mapEmbedSrc } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — KG Home Care" },
      { name: "description", content: "Call, WhatsApp, or book online. KG Home Care washing machine service in Pudukkottai & Tuticorin." },
      { property: "og:title", content: "Contact — KG Home Care" },
      { property: "og:description", content: "Get in touch with KG Home Care for washing machine service." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const items = [
    { icon: Phone, label: "Call", value: SITE.phoneDisplay, href: telHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: waHref },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Address", value: `${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}` },
    { icon: Clock, label: "Hours", value: SITE.hours },
  ];
  return (
    <>
      <section className="bg-gradient-hero py-16 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold">Talk to a Washing Machine Expert</h1>
          <p className="mt-4 text-muted-foreground">We typically respond in under 60 seconds.</p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-2 gap-5">
          {items.map((it) => (
            <a
              key={it.label}
              href={it.href || "#"}
              target={it.href?.startsWith("http") ? "_blank" : undefined}
              rel={it.href?.startsWith("http") ? "noopener" : undefined}
              className="flex items-start gap-4 rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-premium transition-all"
            >
              <div className={`size-12 grid place-items-center rounded-xl text-white ${it.label === "WhatsApp" ? "bg-whatsapp" : "bg-gradient-cta text-primary-foreground"}`}>
                <it.icon className="size-5" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">{it.label}</div>
                <div className="font-semibold">{it.value}</div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <BookingForm />
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 rounded-3xl overflow-hidden border border-border shadow-soft h-[420px]">
          <iframe
            title="KG Home Care Location"
            src={mapEmbedSrc}
            className="w-full h-full"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
