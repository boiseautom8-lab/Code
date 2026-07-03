"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-ink/15 bg-white/60 px-5 py-3.5 text-sm outline-none transition-colors placeholder:text-ink/35 focus:border-grenat";

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Votre nom</span>
          <input name="name" required maxLength={120} placeholder="Votre nom" className={inputClass} />
        </label>
        <label className="block">
          <span className="sr-only">Votre e-mail</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="Votre e-mail"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="sr-only">Votre message</span>
        <textarea
          name="message"
          required
          maxLength={4000}
          rows={6}
          placeholder="Votre message…"
          className={`${inputClass} resize-y`}
        />
      </label>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
        {status === "sending" ? "Envoi…" : "Envoyer le message"}
      </button>

      <p aria-live="polite" className="min-h-5 text-sm">
        {status === "sent" && (
          <span className="text-grenat">
            Merci ! Votre message est bien parti — nous revenons vers vous sous 24 h.
          </span>
        )}
        {status === "error" && (
          <span className="text-grenat">
            L&apos;envoi a échoué. Appelez-nous directement ou réessayez dans un instant.
          </span>
        )}
      </p>
    </form>
  );
}
