// Company details. Replace the placeholders with real ones.
export const site = {
  url: "https://qimma-systems.vercel.app",
  phone: "+971 4 000 0000",
  phoneHref: "tel:+97140000000",
  whatsapp: "971500000000", // international format, digits only
  email: "hello@qimmasystems.ae",
  address: {
    en: "Office 1204, Bay Square, Business Bay, Dubai, UAE",
    ar: "مكتب 1204، باي سكوير، الخليج التجاري، دبي، الإمارات",
  },
  mapUrl: "https://maps.google.com/?q=Bay+Square+Business+Bay+Dubai",
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
