"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, FileText } from "lucide-react";
import clsx from "clsx";

type Step = { title: string; detail: string };

const TICK = 1400;

export default function InvoiceFlow() {
  const t = useTranslations("flow");
  const steps = t.raw("steps") as Step[];
  const reduce = useReducedMotion();
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (reduce) {
      setActive(steps.length);
      return;
    }
    let timer: ReturnType<typeof setTimeout>;
    const start = setTimeout(() => {
      setActive(0);
      const run = () => {
        setActive((s) => (s >= steps.length ? -1 : s + 1));
        timer = setTimeout(run, TICK);
      };
      timer = setTimeout(run, TICK);
    }, 900);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [reduce, steps.length]);

  const done = active >= steps.length;
  const fill = Math.max(0, Math.min(active, steps.length - 1)) / (steps.length - 1);

  return (
    <div className="relative" aria-label={t("label")} role="img">
      {/* Invoice document */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
        className="relative rounded-2xl bg-white p-5 text-ink shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-lg bg-teal-soft text-teal">
              <FileText className="size-5" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold">{t("invoice")}</p>
              <p className="num whitespace-nowrap text-xs text-steel" dir="ltr">{t("invoiceNo")}</p>
            </div>
          </div>
          <AnimatePresence>
            {done && (
              <motion.span
                key="stamp"
                initial={{ scale: 1.8, opacity: 0, rotate: -12 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 420, damping: 18 }}
                className="shrink-0 whitespace-nowrap rounded-md border-2 border-teal px-2 py-1 text-[0.7rem] font-semibold text-teal"
              >
                {t("done")}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-5 space-y-2 border-t border-dashed border-line pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-ink-soft">{t("buyer")}</span>
          </div>
          <p className="num text-xs text-steel">{t("trn")}</p>
          <div className="flex items-end justify-between gap-4 pt-2">
            <span className="text-xs text-steel">{t("vat")}</span>
            <span className="num whitespace-nowrap font-display text-xl font-semibold sm:text-2xl" dir="ltr">{t("amount")}</span>
          </div>
        </div>
        {/* skeleton line items */}
        <div className="mt-4 space-y-1.5" aria-hidden>
          {[78, 64, 70].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-paper-2" style={{ width: `${w}%` }} />
          ))}
        </div>
      </motion.div>

      {/* Journey */}
      <ol className="relative mt-7 space-y-5 ps-1">
        <div aria-hidden className="absolute bottom-4 start-[18px] top-4 w-[2px] bg-white/15" />
        <motion.div
          aria-hidden
          className="absolute start-[18px] top-4 w-[2px] origin-top bg-amber"
          style={{ height: "calc(100% - 2rem)" }}
          animate={{ scaleY: active < 0 ? 0 : fill }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
        {steps.map((s, i) => {
          const complete = i < active;
          const current = i === active;
          return (
            <li key={s.title} className="relative flex items-center gap-4">
              <span
                className={clsx(
                  "relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500",
                  complete || done
                    ? "border-amber bg-amber text-ink"
                    : current
                      ? "border-amber bg-teal-deep text-amber"
                      : "border-white/25 bg-teal-deep text-white/50"
                )}
              >
                {complete || done ? (
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                ) : (
                  <span className="num text-sm font-semibold">{i + 1}</span>
                )}
                {current && !done && (
                  <motion.span
                    className="absolute inset-0 rounded-full border-2 border-amber"
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 1.7, opacity: 0 }}
                    transition={{ duration: 1.1, repeat: Infinity }}
                  />
                )}
              </span>
              <div>
                <p className={clsx("font-medium transition-colors", current || complete || done ? "text-white" : "text-white/55")}>
                  {s.title}
                </p>
                <p className="text-sm text-white/50">{s.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
