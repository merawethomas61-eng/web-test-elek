"use client";

import Link from "next/link";
import { useState } from "react";
import { mainNav, site } from "@/lib/site";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="group flex flex-col leading-tight">
          <span className="text-lg font-bold tracking-tight text-brand transition group-hover:text-brand/90">
            {site.name}
          </span>
          <span className="text-xs font-medium text-muted">{site.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hovedmeny">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
                  aria-expanded="false"
                  aria-haspopup="true"
                >
                  {item.label}
                  <Chevron open={false} />
                </button>
                <div className="invisible absolute left-0 top-full pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="min-w-[14rem] rounded-lg border border-border bg-card py-2 shadow-lg">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-background"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-background"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneTel}`}
            className="hidden rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand/90 sm:inline-flex"
          >
            Ring oss
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-border bg-card p-2 text-brand lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">Meny</span>
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t border-border bg-card lg:hidden">
          <div className="mx-auto max-w-6xl space-y-1 px-4 py-4">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.label} className="rounded-lg border border-border">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold"
                    onClick={() => setOpenSection((s) => (s === item.label ? null : item.label))}
                  >
                    {item.label}
                    <Chevron open={openSection === item.label} />
                  </button>
                  {openSection === item.label ? (
                    <div className="border-t border-border bg-background/60 px-2 pb-2 pt-1">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-md px-3 py-2 text-sm hover:bg-card"
                          onClick={() => setMobileOpen(false)}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className="block rounded-lg border border-border px-4 py-3 text-sm font-semibold hover:bg-background"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-2 flex w-full items-center justify-center rounded-full bg-brand py-3 text-sm font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              Ring {site.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
