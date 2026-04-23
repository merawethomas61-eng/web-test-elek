import { partners } from "@/lib/site";

export function Partners() {
  return (
    <section className="border-y border-border bg-card py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-center text-2xl font-bold text-brand">Våre samarbeidspartnere</h2>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p) => (
            <li
              key={p}
              className="text-sm font-semibold uppercase tracking-wide text-muted/90"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
