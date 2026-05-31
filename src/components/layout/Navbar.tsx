import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, telHref } from "@/lib/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/brands", label: "Brands" },
  { to: "/pricing", label: "Pricing" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border shadow-soft">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid place-items-center size-9 rounded-lg bg-gradient-primary text-primary-foreground">
            <Wrench className="size-5" />
          </span>
          <span>
            KG <span className="text-primary">Home Care</span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition"
              activeProps={{ className: "text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="outline" className="rounded-full border-primary/30 text-primary hover:bg-primary/5">
            <a href={telHref}><Phone className="size-4" /> Call Now</a>
          </Button>
          <Button asChild className="rounded-full bg-gradient-cta hover:shadow-glow transition-all">
            <a href="/#book">Book Service</a>
          </Button>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="py-2 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Button asChild variant="outline" className="flex-1 rounded-full">
                <a href={telHref}><Phone className="size-4" /> Call</a>
              </Button>
              <Button asChild className="flex-1 rounded-full bg-gradient-cta">
                <a href="/#book" onClick={() => setOpen(false)}>Book</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
