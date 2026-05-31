
# KG Home Care — Premium Washing Machine Service Website

A modern, conversion-focused service site styled like Urban Company, built as a multi-route TanStack Start app with a deep-blue premium design system.

## Design System

- **Palette (oklch tokens in `src/styles.css`)**: Deep Blue primary, Royal Blue, Electric Blue accent, Sky Blue, Light Gray surfaces, Dark Charcoal text, Green success. White + soft blue gradient backgrounds.
- **Typography**: Inter (400/500/600/700/800) via Google Fonts in `__root.tsx`.
- **Components**: Rounded buttons with blue gradient hover, soft shadows, glassmorphism cards, scroll-reveal animations (framer-motion), animated stat counters.

## Routes (TanStack Start, file-based)

```
src/routes/
  __root.tsx          → header, navbar, footer, floating action buttons, fonts/meta
  index.tsx           → Home (hero, booking form, services preview, why-us, process, testimonials, brands, CTA)
  about.tsx           → About KG Home Care
  services.tsx        → All 12 services in detail
  brands.tsx          → Brands We Service
  pricing.tsx         → Pricing tiers
  testimonials.tsx    → Full reviews
  contact.tsx         → Contact form, map, hours
```

Each route gets unique `head()` meta (title, description, og:title, og:description).

## Shared Layout (in `__root.tsx`)

- **Top utility bar**: phone, WhatsApp, hours, "Same Day Service Available" badge.
- **Sticky navbar**: white bg, premium shadow, logo left, nav links center, "Call Now" + "Book Service" buttons right; mobile drawer.
- **Footer**: deep blue bg, white text, 4 columns (about, services, quick links, contact + social).
- **Floating action buttons**: WhatsApp, Call, Book Service — fixed bottom-right, mobile-optimized.

## Home Page Sections (`index.tsx`)

1. **Hero** — two-column. Left: H1 "Expert Washing Machine Repair & Service at Your Doorstep", subhead, Book Service + WhatsApp buttons, trust strip. Right: generated technician image with floating glass stat cards (5000+ Repairs, 10+ Years, Same Day, 4.9★).
2. **Booking form card** — overlaps hero/below fold; fields: Name, Phone, Area, Brand (select), Problem (textarea); zod validation; submit handler stores in `localStorage` and shows toast confirmation (no backend in scope).
3. **Services grid** — 10 cards with Lucide icons, hover lift.
4. **Brands** — logo grid (text-based brand tiles with hover glow).
5. **Why Choose Us** — 8 icon feature cards on light blue.
6. **Process timeline** — 6 vertical/horizontal steps with connectors.
7. **Pricing** — 4 cards, "Annual Maintenance" highlighted as Most Popular.
8. **Testimonials carousel** — embla, white premium cards with avatar, name, stars, review.
9. **Service areas** — chip grid (Chennai, Tambaram, Velachery, Anna Nagar, Porur, Avadi, Ambattur) + Google Maps iframe embed (public embed URL, no API key).
10. **FAQ accordion** — 5 questions via shadcn Accordion.
11. **Final CTA band** — blue gradient with phone + Book Service.

## Components

```
src/components/
  layout/TopBar.tsx, Navbar.tsx, Footer.tsx, FloatingActions.tsx
  home/Hero.tsx, BookingForm.tsx, Services.tsx, Brands.tsx,
       WhyChooseUs.tsx, Process.tsx, Pricing.tsx, Testimonials.tsx,
       ServiceAreas.tsx, Faq.tsx, CtaBand.tsx
  ui/AnimatedCounter.tsx, SectionHeader.tsx
```

## Assets

Generate 3 premium images via `imagegen`:
- `src/assets/hero-technician.jpg` — Indian technician in branded uniform repairing front-load washing machine in modern home.
- `src/assets/about-team.jpg` — team of technicians.
- `src/assets/service-action.jpg` — close-up of repair work.

Customer avatars: small generated portraits or initials avatars.

## Tech & Validation

- `framer-motion` for scroll reveals + counters.
- `react-hook-form` + `zod` for booking + contact forms (already in stack).
- Phone/WhatsApp links: `tel:` and `https://wa.me/` with placeholder number `+91 90000 00000` (user can replace).
- All colors via semantic Tailwind tokens — no hardcoded hex in components.
- Lucide icons throughout.

## Out of Scope

- No backend, no Lovable Cloud (forms are client-only with toast confirmation; can be wired to email/CRM later).
- No real Google Maps API (uses free iframe embed).
- Phone numbers, address, and exact pricing are placeholders for the user to edit.
