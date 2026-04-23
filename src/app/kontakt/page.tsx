import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontakt ${site.name} – telefon, e-post og skjema.`,
};

export default function KontaktPage() {
  return (
    <div className="bg-background">
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
          <h1 className="text-4xl font-bold tracking-tight text-brand">Kontakt oss</h1>
          <p className="mt-4 max-w-2xl text-muted">
            Vi svarer så raskt vi kan. For hastesaker – ring oss direkte.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Telefon</p>
              <a href={`tel:${site.phoneTel}`} className="mt-1 block text-lg font-semibold text-brand">
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">E-post</p>
              <a href={`mailto:${site.email}`} className="mt-1 block text-lg font-semibold text-brand">
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Besøksadresse</p>
              <p className="mt-1 text-lg font-semibold text-brand">{site.addressLine}</p>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted">{site.hours}</p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <h2 className="text-center text-2xl font-bold text-brand">Kontaktskjema</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-muted">
          Skjemaet åpner din e-postklient med utfylt melding. Du kan også ringe eller sende e-post
          direkte.
        </p>
        <div className="mt-10">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
