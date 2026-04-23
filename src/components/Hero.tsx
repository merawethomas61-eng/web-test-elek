import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=2000&q=80"
          alt=""
          fill
          className="object-cover opacity-35"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/90 to-brand/75" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
          {site.tagline}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          Ekspertise og erfaring i alle ledd
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/90">
          Trenger du en elektriker? Vi hjelper privatkunder, næringsliv og offentlig sektor i Oslo og
          Viken.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-8 py-3 text-center text-base font-semibold text-brand shadow-lg hover:bg-brand-accent/90"
          >
            Ring {site.phoneDisplay}
          </a>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center rounded-full border-2 border-white/40 bg-white/10 px-8 py-3 text-center text-base font-semibold text-white backdrop-blur hover:bg-white/20"
          >
            Bestill via skjema
          </Link>
        </div>
        <p className="mt-6 text-sm text-white/80">Trenger du en elektriker? Ring nå eller bruk skjema.</p>
      </div>
    </section>
  );
}
