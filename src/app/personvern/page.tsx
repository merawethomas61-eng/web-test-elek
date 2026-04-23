import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Personvernerklæring",
  description: `Personvern og informasjonskapsler – ${site.name}.`,
};

export default function PersonvernPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-brand">Personvernerklæring</h1>
      <p className="mt-6 leading-relaxed text-muted">
        {site.name} behandler personopplysninger i samsvar med gjeldende personvernlovgivning. Når du
        sender oss henvendelser via e-post eller skjema, bruker vi opplysningene til å besvare deg og
        administrere kundeforhold.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-brand">Behandlingsgrunnlag</h2>
      <p className="mt-3 leading-relaxed text-muted">
        Vi behandler kontaktinformasjon på grunnlag av avtale, berettiget interesse i å kommunisere
        med forespørrere, eller samtykke der det er nødvendig.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-brand">Lagring</h2>
      <p className="mt-3 leading-relaxed text-muted">
        Opplysninger lagres ikke lenger enn nødvendig for formålet, med mindre loven krever lengre
        oppbevaring.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-brand">Dine rettigheter</h2>
      <p className="mt-3 leading-relaxed text-muted">
        Du kan be om innsyn, retting eller sletting av personopplysninger. Ta kontakt på{" "}
        <a href={`mailto:${site.email}`} className="font-medium text-brand underline">
          {site.email}
        </a>
        .
      </p>
      <p className="mt-10 text-sm text-muted">
        Dette er en forenklet mal. Tilpass teksten til faktisk drift, databehandlere og
        informasjonskapsler før publisering.
      </p>
    </article>
  );
}
