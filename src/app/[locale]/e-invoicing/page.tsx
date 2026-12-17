import { use } from "react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { FileCode2, BadgeCheck, Landmark } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Countdown from "@/components/Countdown";
import PhaseTimeline from "@/components/PhaseTimeline";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

type Item = { title: string; body: string };
const whatIcons = [FileCode2, BadgeCheck, Landmark];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "einv" });
  return { title: t("title"), description: t("intro") };
}

export default function EInvoicingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("einv");
  const what = t.raw("what") as Item[];
  const how = t.raw("how") as Item[];

  return (
    <>
      <PageHeader
        title={t("title")}
        intro={t("intro")}
        aside={
          <Reveal delay={0.2} className="w-full lg:w-[380px]">
            <Countdown />
          </Reveal>
        }
      >
        <Link href="/contact?interest=einvoice" className="mt-8 inline-flex rounded-full bg-teal px-6 py-3.5 font-medium text-white hover:bg-teal-deep">
          {t("cta")}
        </Link>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">{t("whatTitle")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {what.map((w, i) => {
            const Icon = whatIcons[i];
            return (
              <Reveal key={w.title} delay={i * 0.08} className="border-t-2 border-ink pt-6">
                <Icon className="size-8 text-teal" strokeWidth={1.6} aria-hidden />
                <h3 className="font-display mt-4 text-2xl font-semibold">{w.title}</h3>
                <p className="mt-2 text-ink-soft">{w.body}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="blueprint border-y border-line bg-paper-2">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">{t("timelineTitle")}</h2>
          </Reveal>
          <div className="mt-12">
            <PhaseTimeline />
          </div>
          <p className="mt-8 max-w-[70ch] text-sm text-ink-soft">{t("timelineNote")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-4xl font-semibold md:text-5xl">{t("howTitle")}</h2>
          </Reveal>
          <ol className="space-y-4">
            {how.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 0.06} className="grid grid-cols-[auto_1fr] gap-6 rounded-2xl border border-line bg-white p-6 md:p-7">
                <span className="num font-display text-4xl font-semibold text-amber">{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold">{h.title}</h3>
                  <p className="mt-2 text-ink-soft">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-8 md:px-8">
        <Reveal>
          <h2 className="font-display mb-8 text-4xl font-semibold md:text-5xl">{t("faqTitle")}</h2>
        </Reveal>
        <Faq />
      </section>

      <CtaBand />
    </>
  );
}
