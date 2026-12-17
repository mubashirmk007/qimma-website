import { Suspense, use } from "react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("intro") };
}

export default function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("contact");
  const addr = site.address[locale as "en" | "ar"];

  const channels = [
    { icon: Phone, label: t("callUs"), value: site.phone, href: site.phoneHref, ltr: true },
    { icon: MessageCircle, label: t("whatsapp"), value: `+${site.whatsapp}`, href: whatsappLink(""), ltr: true, external: true },
    { icon: Mail, label: t("emailUs"), value: site.email, href: `mailto:${site.email}`, ltr: true },
  ];

  return (
    <section className="blueprint border-b border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <h1 className="font-display text-5xl font-semibold leading-[1.04] md:text-7xl">{t("title")}</h1>
          <p className="mt-6 max-w-[48ch] text-lg text-ink-soft">{t("intro")}</p>

          <ul className="mt-10 space-y-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-teal"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-teal-soft text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                    <c.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-ink-soft">{c.label}</span>
                    <span className="num block font-medium" dir={c.ltr ? "ltr" : undefined}>{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-3 text-ink-soft">
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-ink">
              <MapPin className="mt-1 size-4 shrink-0 text-teal" aria-hidden />
              <span>
                <span className="block font-medium text-ink">{t("visit")}</span>
                {addr}
              </span>
            </a>
            <p className="flex items-center gap-3">
              <Clock className="size-4 shrink-0 text-teal" aria-hidden />
              {t("hours")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <Suspense>
            <ContactForm />
          </Suspense>
        </Reveal>
      </div>
    </section>
  );
}
