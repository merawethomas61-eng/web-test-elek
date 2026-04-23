import Link from "next/link";
import { mainNav, site } from "@/lib/site";

export function Footer() {
  const elektriker = mainNav.find((n) => n.label === "Elektriker")?.children ?? [];
  const tjenester = mainNav.find((n) => n.label === "Tjenester")?.children ?? [];
  const omOss = mainNav.find((n) => n.label === "Om oss")?.children ?? [];

  return (
    <footer className="border-t border-border bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Elektriker</p>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            {elektriker.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Tjenester</p>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            {tjenester.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Om oss</p>
          <ul className="mt-3 space-y-2 text-sm text-white/90">
            {omOss.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-white/90">
            <li>
              <Link href="/referanser" className="hover:underline">
                Referanser
              </Link>
            </li>
            <li>
              <Link href="/kontakt" className="hover:underline">
                Kontakt oss
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">Kontakt</p>
          <p className="mt-3 text-sm text-white/90">{site.hours}</p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${site.email}`} className="font-medium hover:underline">
              {site.email}
            </a>
          </p>
          <p className="mt-2 text-sm">
            <a href={`tel:${site.phoneTel}`} className="font-medium hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/90">
            <Link href="/kontakt" className="hover:underline">
              Kontaktskjema
            </Link>
          </p>
          <p className="mt-4 text-sm text-white/90">{site.addressLine}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-white/70 md:flex-row md:items-center md:justify-between md:px-6">
          <Link href="/personvern" className="hover:underline">
            Personvernerklæring
          </Link>
          <p>
            © {site.name} {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
