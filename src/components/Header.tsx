"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Languages } from "lucide-react";
import clsx from "clsx";
import { Link, usePathname } from "@/i18n/navigation";
import { LogoMark } from "./Logo";

const links = [
  { href: "/", key: "home" },
  { href: "/software", key: "software" },
  { href: "/hardware", key: "hardware" },
  { href: "/e-invoicing", key: "einvoicing" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const brand = useTranslations("brand");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 });
  const otherLocale = locale === "ar" ? "en" : "ar";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled ? "bg-paper/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-paper"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label={brand("name")}>
          <LogoMark className="size-9" />
          <span className="font-display text-lg font-semibold leading-none">{brand("name")}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.key}
              href={l.href}
              className={clsx(
                "relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors",
                isActive(l.href) ? "text-teal-deep" : "text-ink-soft hover:text-ink"
              )}
            >
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-teal-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={pathname}
            locale={otherLocale}
            aria-label={t("languageLabel")}
            className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-medium hover:border-ink"
            lang={otherLocale}
          >
            <Languages className="size-4" aria-hidden />
            <span className={otherLocale === "ar" ? "font-arabic" : ""}>{t("language")}</span>
          </Link>
          <Link
            href="/contact"
            className="hidden rounded-full bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-deep md:inline-flex"
          >
            {t("cta")}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("close") : t("menu")}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden
        className="absolute bottom-0 h-[2px] w-full origin-left bg-amber rtl:origin-right"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.key}
                  initial={{ opacity: 0, x: locale === "ar" ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <Link
                    href={l.href}
                    className={clsx(
                      "block border-b border-line py-3.5 font-display text-2xl",
                      isActive(l.href) ? "text-teal" : "text-ink"
                    )}
                  >
                    {t(l.key)}
                  </Link>
                </motion.li>
              ))}
              <li className="pt-5">
                <Link href="/contact" className="block rounded-full bg-teal px-5 py-3 text-center font-medium text-white">
                  {t("cta")}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
