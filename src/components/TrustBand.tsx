export function TrustBand() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
      <div className="grid gap-8 lg:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-2xl" aria-hidden>
            ⚡
          </div>
          <h3 className="mt-4 text-xl font-bold text-brand">Registrert el-installatør</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Din trygghet for god faglig kompetanse. Vi utfører arbeid i tråd med norm og forskrifter.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-8 shadow-sm ring-2 ring-brand-accent/30">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-accent/20 text-2xl" aria-hidden>
            ✓
          </div>
          <h3 className="mt-4 text-xl font-bold text-brand">Din trygghet for god faglig kompetanse</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tydelige avtaler, dokumentasjon på utført arbeid og fokus på sikkerhet i hvert oppdrag.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-2xl" aria-hidden>
            🎓
          </div>
          <h3 className="mt-4 text-xl font-bold text-brand">Godkjent som lærebedrift</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Vi tar samfunnsansvar og er godkjent lærebedrift. Lærebedrifter gir ungdommer og voksne
            mulighet til å fullføre en fagutdannelse, og ivaretar dermed en svært viktig
            samfunnsoppgave.
          </p>
        </article>
      </div>
    </section>
  );
}
