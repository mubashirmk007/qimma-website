"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";

type Phase = { who: string; golive: string; date: string };

function nextPhase(phases: Phase[], now: number) {
  return phases.find((p) => new Date(`${p.date}T00:00:00+04:00`).getTime() > now) ?? null;
}

function Unit({ value, label }: { value: number; label: string }) {
  const v = String(value).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-10 w-14 overflow-hidden text-center md:h-12 md:w-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="num absolute inset-0 font-display text-3xl font-semibold leading-10 md:text-4xl md:leading-[3rem]"
            dir="ltr"
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-xs text-ink-soft">{label}</span>
    </div>
  );
}

export default function Countdown({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("countdown");
  const e = useTranslations("einv");
  const phases = e.raw("phases") as Phase[];
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const phase = now ? nextPhase(phases, now) : phases[0];
  const target = phase ? new Date(`${phase.date}T00:00:00+04:00`).getTime() : 0;
  const diff = now && phase ? Math.max(0, target - now) : 0;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return (
    <div className={compact ? "" : "rounded-2xl border border-line bg-white p-5 md:p-6"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-sm font-semibold text-teal">{t("title")}</p>
        {phase && <p className="text-sm text-ink-soft">{phase.golive}</p>}
      </div>
      {phase ? (
        <>
          <p className="mt-1 text-sm text-ink-soft">{phase.who}</p>
          <div className="mt-4 flex justify-between gap-1" aria-live="off">
            <Unit value={now ? days : 0} label={t("days")} />
            <Unit value={now ? hours : 0} label={t("hours")} />
            <Unit value={now ? minutes : 0} label={t("minutes")} />
            <Unit value={now ? seconds : 0} label={t("seconds")} />
          </div>
        </>
      ) : (
        <p className="mt-2 font-medium">{t("passed")}</p>
      )}
    </div>
  );
}
