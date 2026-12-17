"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import clsx from "clsx";

type Phase = { who: string; appoint: string; golive: string; date: string };

export default function PhaseTimeline() {
  const t = useTranslations("einv");
  const phases = t.raw("phases") as Phase[];
  const [nextIdx, setNextIdx] = useState<number>(-1);

  useEffect(() => {
    const now = Date.now();
    setNextIdx(phases.findIndex((p) => new Date(`${p.date}T00:00:00+04:00`).getTime() > now));
  }, [phases]);

  return (
    <ol className="relative grid gap-6 md:grid-cols-3">
      <motion.div
        aria-hidden
        className="absolute start-0 top-[22px] hidden h-[2px] w-full origin-left bg-teal md:block rtl:origin-right"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
      />
      {phases.map((p, i) => {
        const live = nextIdx === -1 ? false : i < nextIdx;
        const next = i === nextIdx;
        return (
          <motion.li
            key={p.date}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span
              className={clsx(
                "relative z-10 inline-flex size-11 items-center justify-center rounded-full border-2 font-semibold num",
                next ? "border-amber bg-amber text-ink" : live ? "border-teal bg-teal text-white" : "border-teal bg-paper text-teal"
              )}
            >
              {i + 1}
            </span>
            <div
              className={clsx(
                "mt-5 rounded-2xl border p-6",
                next ? "border-amber bg-white shadow-[0_0_0_4px_var(--color-amber-soft)]" : "border-line bg-white"
              )}
            >
              <p className="font-display text-xl font-semibold leading-snug">{p.who}</p>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-t border-line pt-3">
                  <dt className="text-ink-soft">{t("appoint")}</dt>
                  <dd className="font-semibold">{p.appoint}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-line pt-3">
                  <dt className="text-ink-soft">{t("golive")}</dt>
                  <dd className="font-semibold text-teal">{p.golive}</dd>
                </div>
              </dl>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
