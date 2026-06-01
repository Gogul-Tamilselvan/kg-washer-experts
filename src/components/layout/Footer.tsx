import { Link } from "@tanstack/react-router";
import { Wrench, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { SITE, telHref, waHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="grid place-items-center size-9 rounded-lg bg-white/15">
              <Wrench className="size-5" />
            </span>
            KG Home Care
          </Link>
          <p className="mt-4 text-sm text-primary-foreground/80 leading-relaxed">
            Trusted experts for washing machine repair, installation, and maintenance.
            Doorstep service in Pudukkottai & Tuticorin with certified technicians and genuine spare parts.
          </p>
          <div className="mt-5 flex gap-3">
            {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="size-9 grid place-items-center rounded-full bg-white/10 hover:bg-electric transition">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {["Repair", "Installation", "Drum Cleaning", "PCB Repair", "Motor Repair", "Annual Maintenance"].map((s) => (
              <li key={s}><Link to="/services" className="hover:text-sky">{s}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {[
              { to: "/about", label: "About Us" },
              { to: "/brands", label: "Brands We Service" },
              { to: "/pricing", label: "Pricing" },
              { to: "/testimonials", label: "Testimonials" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-sky">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><Phone className="size-4 mt-0.5 shrink-0" /><a href={telHref}>{SITE.phoneDisplay}</a></li>
            <li className="flex gap-2">
              <WhatsAppIcon className="size-4 mt-0.5 shrink-0" />
              <a href={waHref} target="_blank" rel="noopener">WhatsApp Chat</a>
            </li>
            <li className="flex gap-2"><Mail className="size-4 mt-0.5 shrink-0" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex gap-2">
              <MapPin className="size-4 mt-0.5 shrink-0" />
              <span>
                {SITE.name}<br />
                {SITE.address.line1}<br />
                {SITE.address.line2}<br />
                {SITE.address.city}, {SITE.address.region}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-primary-foreground/70">
        © {new Date().getFullYear()} KG Home Care. All rights reserved.
      </div>
    </footer>
  );
}
