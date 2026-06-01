## Updates to KG Home Care site

### 1. Business details (`src/lib/site.ts`)
- **Address**: `KG Home Care, 7/1, Kovil Street, Pudukkottai-628103, Tuticorin`
- Split into structured fields: `name`, `street`, `area`, `city`, `pincode`, `district` so Footer, Contact page, and JSON-LD all render correctly.
- Phone / WhatsApp / Email: keep current placeholders (user didn't provide). Add a clear `// TODO: replace` comment so it's easy to swap later.
- Update JSON-LD `LocalBusiness` schema in `__root.tsx` with the real address (`addressLocality: Pudukkottai`, `addressRegion: Tamil Nadu`, `postalCode: 628103`).

### 2. Featured brands (`src/components/home/Brands.tsx` + `src/routes/brands.tsx`)
- Keep the full brand list, but add a **"Authorized service experience for"** featured row at the top with the 5 specified brands: **IFB, LG, Samsung, Bosch, Whirlpool** — larger cards, bold typography, primary-color ring/border.
- Render the remaining brands below as a secondary grid labeled "We also service".

### 3. Real WhatsApp & Phone icons
Replace generic Lucide `Phone` / `MessageCircle` in **TopBar, Navbar, Footer, FloatingActions, Contact page, CTA bands** with brand-accurate icons:
- **WhatsApp**: official WhatsApp glyph (inline SVG component `src/components/icons/WhatsAppIcon.tsx`) on `#25D366` green circle.
- **Phone**: keep Lucide `Phone` but render inside a primary-blue circular badge so it pairs visually with WhatsApp.
- Floating action buttons: WhatsApp button uses official green (`#25D366`), Call button uses brand blue — both circular with shadow + subtle pulse.

### 4. Footer & Contact page
- Show full multi-line address with a `MapPin` icon.
- Update the Google Maps iframe `q=` query to `KG Home Care, Kovil Street, Pudukkottai 628103` so the embedded map points to the real location.

### Out of scope
- No phone/email changes (user didn't provide — placeholders remain).
- No backend or new pages.
