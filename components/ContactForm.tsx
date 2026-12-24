"use client";
import { useState } from "react";
import { content, type Lang } from "./content";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = content[lang].form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const company = String(data.get("company") || "");
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
      <div className="form-row">
        <label>
          <span>{t.name}</span>
          <input name="name" type="text" autoComplete="name" required maxLength={120} placeholder={t.namePlaceholder} />
        </label>
        <label>
          <span>{t.email}</span>
          <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder={t.emailPlaceholder} />
        </label>
      </div>
      <label>
        <span>{t.message}</span>
        <textarea name="message" required rows={6} maxLength={5000} placeholder={t.messagePlaceholder} />
      </label>
      <label className="honeypot" aria-hidden="true">
        <span>{t.company}</span>
        <input name="company" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-foot">
        <button className="btn primary big" type="submit" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </button>
        {status === "success" && <p className="form-status success" role="status">{t.success}</p>}
        {status === "error" && <p className="form-status error" role="alert">{t.error}</p>}
        {status === "invalid" && <p className="form-status error" role="alert">{t.invalid}</p>}
      </div>
    </form>
  );
}
