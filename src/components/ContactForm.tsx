"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Mail } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

const interestKeys = ["einvoice", "software", "custom", "parts", "other"] as const;

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-steel focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/25";

export default function ContactForm() {
  const t = useTranslations("contact");
  const params = useSearchParams();
  const initial = (interestKeys as readonly string[]).includes(params.get("interest") ?? "")
    ? (params.get("interest") as string)
    : "einvoice";

  const [form, setForm] = useState({ name: "", company: "", phone: "", email: "", interest: initial, message: "" });
  const [error, setError] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const compose = () =>
    [
      `${t("name")}: ${form.name}`,
      form.company && `${t("company")}: ${form.company}`,
      form.phone && `${t("phone")}: ${form.phone}`,
      form.email && `${t("email")}: ${form.email}`,
      `${t("interest")}: ${t(`interests.${form.interest}` as "interests.einvoice")}`,
      "",
      form.message,
    ]
      .filter((l): l is string => typeof l === "string")
      .join("\n");

  const send = (channel: "whatsapp" | "email") => {
    if (!form.name.trim() || !form.message.trim()) {
      setError(true);
      return;
    }
    setError(false);
    const body = compose();
    if (channel === "whatsapp") {
      window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
    } else {
      const subject = `${t(`interests.${form.interest}` as "interests.einvoice")} - ${form.company || form.name}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      className="rounded-3xl border border-line bg-white p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          {t("name")} *
          <input required value={form.name} onChange={set("name")} autoComplete="name" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {t("company")}
          <input value={form.company} onChange={set("company")} autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm font-medium">
          {t("phone")}
          <input value={form.phone} onChange={set("phone")} type="tel" dir="ltr" autoComplete="tel" className={`${field} text-start`} />
        </label>
        <label className="block text-sm font-medium">
          {t("email")}
          <input value={form.email} onChange={set("email")} type="email" dir="ltr" autoComplete="email" className={`${field} text-start`} />
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium">{t("interest")}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {interestKeys.map((k) => (
            <label
              key={k}
              className="cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors has-[:checked]:border-teal has-[:checked]:bg-teal has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber"
            >
              <input
                type="radio"
                name="interest"
                value={k}
                checked={form.interest === k}
                onChange={() => setForm((f) => ({ ...f, interest: k }))}
                className="sr-only"
              />
              {t(`interests.${k}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block text-sm font-medium">
        {t("message")} *
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={set("message")}
          placeholder={t("messagePlaceholder")}
          className={`${field} resize-y`}
        />
      </label>

      <AnimatePresence>
        {error && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 rounded-xl bg-amber-soft px-4 py-3 text-sm text-ink"
          >
            {t("required")}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3.5 font-medium text-white transition-colors hover:bg-teal-deep"
        >
          <MessageCircle className="size-4" aria-hidden />
          {t("sendWhatsapp")}
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium transition-colors hover:border-ink"
        >
          <Mail className="size-4" aria-hidden />
          {t("sendEmail")}
        </button>
      </div>
    </form>
  );
}
