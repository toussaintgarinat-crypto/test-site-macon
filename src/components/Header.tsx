"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/config/site";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/#expertises", label: "Expertises" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/zone-intervention", label: "Zone d’intervention" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-anthracite/10 bg-sable/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE.name} — accueil`}>
          <span className="flex h-9 w-9 items-center justify-center rounded bg-ocre text-lg text-white" aria-hidden>
            🧱
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold">{SITE.name}</span>
            <span className="block text-[11px] text-anthracite/60">{SITE.departement}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-anthracite/80 hover:text-ocre"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden rounded border border-acier px-3 py-2 text-sm font-semibold text-acier hover:bg-acier hover:text-white sm:inline-block"
            aria-label={`Appeler ${SITE.name} au ${SITE.phoneDisplay}`}
          >
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/devis"
            className="rounded bg-ocre px-3 py-2 text-sm font-semibold text-white hover:bg-ocre/90"
          >
            Devis gratuit
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-anthracite/20 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-anthracite/10 bg-sable px-4 py-3 lg:hidden" aria-label="Menu mobile">
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded px-2 py-2 text-sm font-medium hover:bg-sable-dark"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
