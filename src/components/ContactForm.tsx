"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Mail, CheckCircle2, Loader2 } from "lucide-react";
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
  const [error, setError] = useState<false | "required" | "emailRequired">(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [honey, setHoney] = useState("");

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

  const sendEmail = async () => {
    if (honey) return; // bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Website enquiry: ${t(`interests.${form.interest}` as "interests.einvoice")} - ${form.company || form.name}`,
          _template: "table",
          _captcha: "false",
          _replyto: form.email,
          name: form.name,
          company: form.company || "-",
          phone: form.phone || "-",
          email: form.email,
          interest: t(`interests.${form.interest}` as "interests.einvoice"),
          message: form.message,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (res.ok && (data.success === true || data.success === "true")) {
        setStatus("sent");
        setForm((f) => ({ ...f, message: "" }));
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  };

  const send = (channel: "whatsapp" | "email") => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("required");
      return;
    }
    if (channel === "email" && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError("emailRequired");
      return;
    }
    setError(false);
    if (channel === "whatsapp") {
      window.open(whatsappLink(compose()), "_blank", "noopener,noreferrer");
    } else {
      void sendEmail();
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
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="hidden"
        aria-hidden
      />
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
            {t(error === "emailRequired" ? "emailRequired" : "required")}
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
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium transition-colors hover:border-ink disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Mail className="size-4" aria-hidden />}
          {status === "sending" ? t("sending") : t("sendEmail")}
        </button>
      </div>

      <AnimatePresence>
        {(status === "sent" || status === "failed") && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-5 flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
              status === "sent" ? "bg-teal-soft text-teal-deep" : "bg-amber-soft text-ink"
            }`}
          >
            {status === "sent" && <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden />}
            <span>
              {status === "sent" ? (
                t("sent")
              ) : (
                <>
                  {t("sendError")}{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold underline">
                    {site.email}
                  </a>
                </>
              )}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
