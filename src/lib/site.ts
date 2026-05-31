export const SITE = {
  name: "KG Home Care",
  tagline: "Expert Washing Machine Repair & Service",
  phone: "+91 90000 00000",
  phoneDisplay: "+91 90000 00000",
  whatsapp: "919000000000",
  email: "support@kghomecare.in",
  address: "Chennai, Tamil Nadu, India",
  hours: "Mon–Sun · 8 AM – 9 PM",
};

export const telHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;
export const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hi KG Home Care, I'd like to book a washing machine service.",
)}`;
