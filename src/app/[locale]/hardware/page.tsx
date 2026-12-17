import { use } from "react";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHeader from "@/components/PageHeader";
import HardwareCatalog from "@/components/HardwareCatalog";
import Gear from "@/components/Gear";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hardware" });
  return { title: t("title"), description: t("intro") };
}

export default function HardwarePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("hardware");

  return (
    <>
      <PageHeader
        title={t("title")}
        intro={t("intro")}
        aside={
          <div className="relative hidden size-64 text-teal lg:block" aria-hidden>
            <Gear className="absolute inset-0 size-64 animate-[spin_30s_linear_infinite]" teeth={16} />
            <Gear className="absolute -bottom-10 -end-16 size-36 animate-[spin_18s_linear_infinite_reverse] text-amber" teeth={10} />
          </div>
        }
      />
      <div className="hazard h-2" aria-hidden />
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <HardwareCatalog />
        <p className="mt-10 max-w-[65ch] rounded-2xl border border-dashed border-teal/40 bg-teal-soft/50 p-5 text-ink">{t("note")}</p>
      </section>
      <CtaBand />
    </>
  );
}
