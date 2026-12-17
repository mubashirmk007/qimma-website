import { useLocale, useTranslations } from "next-intl";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { site, whatsappLink } from "@/lib/site";
import { LogoMark } from "./Logo";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const brand = useTranslations("brand");
  const c = useTranslations("contact");
  const locale = useLocale() as "en" | "ar";
  const year = new Date().getFullYear();

  return (
    <footer className="blueprint-dark relative overflow-hidden bg-teal-deep text-white/85">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1.2fr] md:px-8 md:py-20">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <LogoMark className="size-10" />
            <span className="font-display text-xl font-semibold text-white">{brand("name")}</span>
          </div>
          <p className="mt-5 text-white/70">{t("about")}</p>
          <p className="mt-3 font-display text-lg text-amber">{brand("tagline")}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t("explore")}</h2>
          <ul className="mt-4 space-y-2.5">
            {(["software", "hardware", "einvoicing", "contact"] as const).map((k) => (
              <li key={k}>
                <Link
                  href={k === "einvoicing" ? "/e-invoicing" : `/${k}`}
                  className="text-white/75 underline-offset-4 hover:text-white hover:underline"
                >
                  {nav(k)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-white">{t("reach")}</h2>
          <ul className="mt-4 space-y-3 text-white/75">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone className="size-4 shrink-0 text-amber" aria-hidden />
                <span dir="ltr" className="num">{site.phone}</span>
              </a>
            </li>
            <li>
              <a href={whatsappLink("Hello")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white">
                <MessageCircle className="size-4 shrink-0 text-amber" aria-hidden />
                {c("whatsapp")}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail className="size-4 shrink-0 text-amber" aria-hidden />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-amber" aria-hidden />
              <span>{site.address[locale]}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-white/55 md:flex-row md:justify-between md:px-8">
          <p>
            © {year} {brand("name")}. {t("rights")}
          </p>
          <p>{t("disclaimer")}</p>
        </div>
      </div>
    </footer>
  );
}
