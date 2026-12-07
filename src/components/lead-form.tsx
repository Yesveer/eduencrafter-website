"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import type { Field } from "@/data/forms";

export type { Field };



export function LeadForm({
  id,
  title,
  sub,
  fields,
  submitLabel,
  to,
  subject,
  consent = "I agree to be contacted by EduEncrafters about this enquiry.",
}: {
  id?: string;
  title: string;
  sub?: string;
  fields: Field[];
  submitLabel: string;
  to: string;
  subject: string;
  consent?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  function validate(data: FormData) {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) e[f.name] = "This field is required";
      else if (v && f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) e[f.name] = "Enter a valid email";
      else if (v && f.type === "tel" && !/^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10))) e[f.name] = "Enter a valid 10-digit mobile number";
    }
    if (!data.get("consent")) e.consent = "Please accept to continue";
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    setServerError("");
    if (Object.keys(e).length) return;
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          page: window.location.pathname,
          website: String(data.get("website") ?? ""),
          entries: fields.map((f) => ({ name: f.name, label: f.label, value: String(data.get(f.name) ?? "").trim() })),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  const input =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-brand/60 focus:ring-4 focus:ring-brand/10";

  return (
    <div id={id} className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 shadow-[0_30px_80px_-40px_rgb(var(--glow)/0.5)] sm:p-10">
      <div aria-hidden className="absolute -right-24 -top-24 size-64 animate-blob rounded-full bg-brand/10 blur-3xl" />
      <div className="relative">
        <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h3>
        {sub && <p className="mt-2 text-sm text-muted sm:text-base">{sub}</p>}

        <AnimatePresence mode="wait">
          {state === "done" ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 flex flex-col items-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 px-6 py-12 text-center"
            >
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
                <CheckCircle2 className="size-14 text-emerald-500" />
              </motion.span>
              <h4 className="mt-4 font-display text-xl font-bold">Thank you! Your enquiry is on its way.</h4>
              <p className="mt-2 max-w-md text-sm text-muted">
                We&apos;ve emailed you a confirmation with a copy of your details. Our team will get back to you within 24 hours.
              </p>
              <button onClick={() => setState("idle")} className="mt-6 text-sm font-semibold text-brand">
                Submit another enquiry
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={onSubmit} noValidate className="mt-8 grid gap-4 sm:grid-cols-2" exit={{ opacity: 0 }}>
              {fields.map((f, i) => (
                <motion.label
                  key={f.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className={`block ${f.full || f.type === "textarea" ? "sm:col-span-2" : ""}`}
                >
                  <span className="mb-1.5 block text-xs font-semibold text-muted">
                    {f.label}
                    {f.required && <span className="text-brand"> *</span>}
                  </span>
                  {f.type === "select" ? (
                    <select name={f.name} className={input} defaultValue="">
                      <option value="" disabled>
                        Select…
                      </option>
                      {f.options?.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea name={f.name} rows={4} placeholder={f.placeholder} className={`${input} resize-none`} />
                  ) : (
                    <input
                      name={f.name}
                      type={f.type ?? "text"}
                      inputMode={f.type === "tel" ? "numeric" : undefined}
                      maxLength={f.type === "tel" ? 10 : undefined}
                      placeholder={f.placeholder}
                      className={`${input} ${errors[f.name] ? "border-red-500/60" : ""}`}
                    />
                  )}
                  {errors[f.name] && <span className="mt-1 block text-xs text-red-500">{errors[f.name]}</span>}
                </motion.label>
              ))}

              <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-[var(--brand)]" />
                <span>
                  {consent} Read our{" "}
                  <Link href="/privacy" className="font-medium text-brand underline-offset-2 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                  {errors.consent && <span className="block text-xs text-red-500">{errors.consent}</span>}
                </span>
              </label>

              {/* honeypot for bots: hidden from people and screen readers */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />

              <AnimatePresence>
                {serverError && (
                  <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 sm:col-span-2 dark:text-red-400">
                    {serverError} You can also write to <a href={`mailto:${to}`} className="font-semibold underline">{to}</a>.
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={state === "sending"}
                className="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent-gradient animate-gradient px-6 py-4 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:col-span-2"
              >
                <span className="absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />}
                <span className="relative">{submitLabel}</span>
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
