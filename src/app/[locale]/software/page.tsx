import { use } from "react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import SoftwareIcon from "@/components/SoftwareIcon";
import InvoiceFlow from "@/components/InvoiceFlow";
import CtaBand from "@/components/CtaBand";

type Sw = { id: string; name: string; summary: string; features: string[] };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "software" });
  return { title: t("title"), description: t("intro") };
}

function Features({ list, dark = false }: { list: string[]; dark?: boolean }) {
  return (
    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
      {list.map((f) => (
        <li key={f} className="flex items-start gap-2.5">
          <Check className={`mt-1 size-4 shrink-0 ${dark ? "text-amber" : "text-teal"}`} strokeWidth={2.5} aria-hidden />
          <span className={dark ? "text-white/85" : "text-ink"}>{f}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SoftwarePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("software");
  const nav = useTranslations("nav");
  const items = t.raw("items") as Sw[];
  const [featured, ...rest] = items;

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <Reveal className="blueprint-dark grid gap-10 overflow-hidden rounded-[2rem] bg-teal-deep p-7 text-white md:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <span className="inline-flex rounded-full bg-amber px-3 py-1 text-sm font-semibold text-ink">{t("popular")}</span>
            <div className="mt-6 flex items-center gap-4">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-white/10 text-amber">
                <SoftwareIcon id={featured.id} className="size-7" />
              </span>
              <h2 className="font-display text-3xl font-semibold md:text-5xl">{featured.name}</h2>
            </div>
            <p className="mt-6 max-w-[55ch] text-lg text-white/75">{featured.summary}</p>
            <Features list={featured.features} dark />
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact?interest=einvoice" className="rounded-full bg-amber px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5">
                {t("demo")}
              </Link>
              <Link href="/e-invoicing" className="rounded-full border border-white/30 px-6 py-3.5 font-medium text-white hover:border-white">
                {nav("einvoicing")}
              </Link>
            </div>
          </div>
          <div className="lg:ps-6">
            <InvoiceFlow />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((s, i) => (
            <Reveal key={s.id} delay={(i % 2) * 0.08} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-7 md:p-9">
              <div className="flex items-center gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <SoftwareIcon id={s.id} className="size-6" />
                </span>
                <h2 className="font-display text-2xl font-semibold md:text-3xl">{s.name}</h2>
              </div>
              <p className="mt-5 max-w-[55ch] text-ink-soft">{s.summary}</p>
              <Features list={s.features} />
              <div className="mt-auto pt-8">
                <Link href="/contact?interest=software" className="inline-flex rounded-full border border-ink/20 px-5 py-3 font-medium hover:border-ink">
                  {t("demo")}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
