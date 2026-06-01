// TODO: replace phone, whatsapp, and email with real values when client provides them.
export const SITE = {
  name: "KG Home Care",
  tagline: "Expert Washing Machine Repair & Service",
  phone: "+91 90000 00000",
  phoneDisplay: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "support@kghomecare.in",
  address: {
    line1: "7/1, Kovil Street",
    line2: "Pudukkottai - 628103",
    city: "Tuticorin",
    region: "Tamil Nadu",
    postalCode: "628103",
    country: "India",
  },
  addressFull: "7/1, Kovil Street, Pudukkottai - 628103, Tuticorin, Tamil Nadu",
  mapQuery: "KG Home Care, Kovil Street, Pudukkottai 628103",
  hours: "Mon–Sun · 8 AM – 9 PM",
};

export const telHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;
export const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hi KG Home Care, I'd like to book a washing machine service.",
)}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`;
