"use client";

import { useState } from "react";
import { budgetOptions, serviceOptions, site, whatsappLink } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "phone" | "business" | "form", string>>;

const inputClass =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/15 aria-[invalid=true]:border-red-500";

export default function AuditForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [services, setServices] = useState<string[]>([]);

  function toggleService(s: string) {
    setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      business: String(fd.get("business") ?? ""),
      website: String(fd.get("website") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      message: String(fd.get("message") ?? ""),
      company_url: String(fd.get("company_url") ?? ""),
      services,
    };

    const next: Errors = {};
    if (payload.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(payload.email.trim())) next.email = "Please enter a valid email.";
    if (payload.business.trim().length < 2) next.business = "Please enter your business name.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("done");
        return;
      }
      setErrors({ ...(json.errors ?? {}), form: json.error ?? (json.errors ? undefined : "Something went wrong.") });
    } catch {
      setErrors({ form: "Could not send. Please check your connection and try again." });
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-line bg-white p-8 text-center sm:p-12" role="status">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-2xl text-brand">
          ✓
        </div>
        <h3 className="font-display text-2xl font-extrabold">Thanks, we&apos;ve got it.</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          We&apos;ll review your business and get back to you by email or WhatsApp, usually within one working day.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex rounded-full border border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-white"
        >
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-3xl border border-line bg-white p-6 shadow-[0_20px_60px_-30px_rgba(20,132,239,0.35)] sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name} required autoComplete="name" />
        <Field label="Email" name="email" type="email" error={errors.email} required autoComplete="email" />
        <Field
          label="Phone / WhatsApp"
          name="phone"
          type="tel"
          error={errors.phone}
          autoComplete="tel"
          placeholder="+91"
        />
        <Field label="Business name" name="business" error={errors.business} required autoComplete="organization" />
        <div className="sm:col-span-2">
          <Field
            label="Website or Instagram link"
            name="website"
            placeholder="yourbrand.com or @yourbrand"
            autoComplete="url"
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-semibold">What do you need help with?</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => {
            const on = services.includes(s);
            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleService(s)}
                aria-pressed={on}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  on ? "border-brand bg-brand text-white" : "border-line hover:border-brand hover:text-brand"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Budget (optional)</span>
          <select name="budget" className={inputClass} defaultValue="">
            <option value="">Choose a range</option>
            {budgetOptions.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-sm font-semibold">Anything we should know? (optional)</span>
          <textarea
            name="message"
            rows={4}
            className={inputClass}
            placeholder="Your goals, what's not working, or a deadline"
          />
        </label>
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company URL
          <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errors.form && (
        <p className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {errors.form} You can also email{" "}
          <a className="font-semibold underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 w-full rounded-full bg-brand px-8 py-4 font-display text-base font-bold tracking-wide text-white uppercase transition hover:bg-brand-dark disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "Sending…" : "Get my free audit"}
      </button>
      <p className="mt-4 text-xs text-muted">Free, no obligation. We only use your details to reply to you.</p>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={inputClass}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
