"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Henvendelse fra ${name}`);
    const body = encodeURIComponent(
      `Navn: ${name}\nE-post: ${email}\nTelefon: ${phone || "-"}\n\nMelding:\n${message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-xl space-y-5 rounded-2xl border border-border bg-card p-8 shadow-sm"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-brand">
          Navn *
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground outline-none ring-brand/30 focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-brand">
          E-post *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground outline-none ring-brand/30 focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brand">
          Telefon
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground outline-none ring-brand/30 focus:ring-2"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand">
          Melding *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground outline-none ring-brand/30 focus:ring-2"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white shadow hover:bg-brand/90"
      >
        Send til {site.email}
      </button>
      {status === "sent" ? (
        <p className="text-center text-sm text-muted">
          E-postprogrammet ditt åpnes med meldingen. Hvis ingenting skjer, ring oss på{" "}
          <a href={`tel:${site.phoneTel}`} className="font-medium text-brand underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
