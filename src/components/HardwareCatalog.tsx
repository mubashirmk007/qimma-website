"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import clsx from "clsx";
import PartIcon from "./PartIcon";
import { whatsappLink } from "@/lib/site";

type Item = { id: string; category: string; name: string; summary: string; specs: string[] };

export default function HardwareCatalog({ limit, showFilter = true }: { limit?: number; showFilter?: boolean }) {
  const t = useTranslations("hardware");
  const items = t.raw("items") as Item[];
  const categories = t.raw("categories") as Record<string, string>;
  const [filter, setFilter] = useState<string>("all");

  const visible = (filter === "all" ? items : items.filter((i) => i.category === filter)).slice(0, limit);

  return (
    <LayoutGroup>
      {showFilter && (
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("title")}>
          {["all", ...Object.keys(categories)].map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={clsx(
                  "relative rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  active ? "border-ink text-white" : "border-line text-ink-soft hover:border-ink hover:text-ink"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                {key === "all" ? t("filterAll") : categories[key]}
              </button>
            );
          })}
        </div>
      )}

      <motion.ul layout className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((item) => (
            <motion.li
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-paper p-6"
            >
              <div className="blueprint relative mb-5 flex aspect-[4/3] items-center justify-center rounded-2xl bg-white text-teal">
                <PartIcon id={item.id} className="size-28 transition-transform duration-700 group-hover:rotate-[8deg]" />
                <span className="absolute start-3 top-3 rounded-full bg-paper px-2.5 py-1 text-xs text-ink-soft">
                  {categories[item.category]}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold leading-tight">{item.name}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{item.summary}</p>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm text-ink">
                {item.specs.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(`${t("quote")}: ${item.name}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal hover:text-teal-deep"
              >
                <MessageCircle className="size-4" aria-hidden />
                {t("quote")}
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
