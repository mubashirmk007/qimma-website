import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";
import Gear from "./Gear";

export default function CtaBand() {
  const t = useTranslations("home");
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <Reveal className="blueprint-dark relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal-deep px-6 py-14 text-white md:px-14 md:py-20">
        <Gear className="pointer-events-none absolute -end-16 -top-16 size-72 animate-[spin_40s_linear_infinite] text-white/10 md:size-96" />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">{t("ctaTitle")}</h2>
          <p className="mt-5 text-lg text-white/75">{t("ctaBody")}</p>
          <a
            href={whatsappLink(t("ctaTitle"))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="size-5" aria-hidden />
            {t("ctaButton")}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
