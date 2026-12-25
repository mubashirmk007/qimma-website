import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ArrowRight, ShieldCheck, Languages, Receipt, Server } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SoftwareIcon from "@/components/SoftwareIcon";
import HardwareCatalog from "@/components/HardwareCatalog";
import CtaBand from "@/components/CtaBand";

type Stat = { value: string; label: string };
type Sw = { id: string; name: string; summary: string };
type Why = { title: string; body: string };
type Division = { title: string; body: string; href: string };

const whyIcons = [ShieldCheck, Languages, Receipt, Server];

function SectionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-semibold text-teal hover:text-teal-deep">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
    </Link>
  );
}

export default function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("home");
  const root = useTranslations();
  const stats = root.raw("stats") as Stat[];
  const software = root.raw("software.items") as Sw[];
  const why = t.raw("why") as Why[];
  const divisions = t.raw("divisions") as Division[];

  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-8">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="border-line py-8 ps-0 pe-4 md:border-e md:py-10 md:ps-6 md:first:ps-0 md:last:border-e-0"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="num font-display text-4xl font-semibold text-teal md:text-5xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-ink-soft">{s.label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Divisions */}
      <section className="mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">{t("divisionsTitle")}</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {divisions.map((d, i) => (
            <Reveal key={d.href} delay={i * 0.1}>
              <Link
                href={d.href}
                className={`group relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[1.75rem] p-8 md:p-10 ${
                  i === 0 ? "blueprint-dark bg-teal-deep text-white" : "blueprint bg-amber-soft text-ink"
                }`}
              >
                <div>
                  <h3 className="font-display text-3xl font-semibold md:text-4xl">{d.title}</h3>
                  <p className={`mt-4 max-w-[44ch] text-lg ${i === 0 ? "text-white/75" : "text-ink-soft"}`}>{d.body}</p>
                </div>
                <span
                  className={`inline-flex size-12 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                    i === 0 ? "bg-amber text-ink" : "bg-ink text-white"
                  }`}
                >
                  <ArrowRight className="size-5 rtl:-scale-x-100" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Software */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">{t("softwareTitle")}</h2>
            <p className="mt-5 max-w-[50ch] text-lg text-ink-soft">{t("softwareBody")}</p>
            <div className="mt-8">
              <SectionLink href="/software">{t("softwareLink")}</SectionLink>
            </div>
          </Reveal>
          <ul className="border-t border-line">
            {software.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 0.05} className="border-b border-line">
                <Link
                  href="/software"
                  className="group grid grid-cols-[auto_1fr] items-start gap-5 py-6 transition-colors md:gap-7 md:py-7"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-teal-soft text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                    <SoftwareIcon id={s.id} className="size-6" />
                  </span>
                  <span>
                    <span className="font-display block text-2xl font-semibold transition-colors group-hover:text-teal">{s.name}</span>
                    <span className="mt-1 block max-w-[60ch] text-ink-soft">{s.summary}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Hardware */}
      <section className="relative border-y border-line bg-paper-2">
        <div className="hazard h-2" aria-hidden />
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display max-w-[20ch] text-4xl font-semibold leading-tight md:text-5xl">{t("hardwareTitle")}</h2>
              <p className="mt-5 max-w-[55ch] text-lg text-ink-soft">{t("hardwareBody")}</p>
            </div>
            <SectionLink href="/hardware">{t("hardwareLink")}</SectionLink>
          </Reveal>
          <HardwareCatalog limit={4} showFilter={false} />
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">{t("whyTitle")}</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {why.map((w, i) => {
            const Icon = whyIcons[i] ?? ShieldCheck;
            return (
              <Reveal key={w.title} delay={i * 0.08} className="flex gap-5 border-t-2 border-ink pt-6">
                <Icon className="mt-1 size-7 shrink-0 text-teal" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="font-display text-2xl font-semibold">{w.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-ink-soft">{w.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
