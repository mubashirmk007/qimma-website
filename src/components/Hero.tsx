"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import InvoiceFlow from "./InvoiceFlow";
import Countdown from "./Countdown";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const t = useTranslations("hero");
  const words = t("title").split(" ");

  return (
    <section className="blueprint relative overflow-hidden border-b border-line">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 pb-16 pt-10 md:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="lg:pt-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2.5 rounded-full border border-amber/60 bg-amber-soft px-3.5 py-1.5 text-sm font-medium text-ink"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-amber" />
            </span>
            {t("kicker")}
          </motion.p>

          <h1 className="font-display mt-6 max-w-[16ch] text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl lg:text-[4.4rem]">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.05 }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && "\u00A0"}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.55 }}
            className="mt-6 max-w-[58ch] text-lg text-ink-soft"
          >
            {t("body")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/e-invoicing"
              className="group inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 font-medium text-white transition-colors hover:bg-teal-deep"
            >
              {t("primary")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/hardware"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white/60 px-6 py-3.5 font-medium text-ink transition-colors hover:border-ink"
            >
              {t("secondary")}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 max-w-md"
          >
            <Countdown />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="blueprint-dark relative rounded-[1.75rem] bg-teal-deep p-6 md:p-8"
        >
          <InvoiceFlow />
        </motion.div>
      </div>
    </section>
  );
}
