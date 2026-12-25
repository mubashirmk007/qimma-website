// Company details for NOVIRAH.
export const site = {
  url: "https://qimma-website.vercel.app",
  phone: "+971 55 772 2746",
  phoneHref: "tel:+971557722746",
  whatsapp: "971557722746", // international format, digits only
  email: "sales@novirahfz.com",
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
