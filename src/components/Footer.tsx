import Link from "next/link";
import { SITE, EXPERTISES } from "@/config/site";
import TrustBadges from "./TrustBadges";

const SOCIALS: { label: string; href: string; icon: React.ReactNode }[] = [
  {
    label: "Facebook",
    href: SITE.socials.facebook,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: SITE.socials.instagram,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: SITE.socials.linkedin,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M6.5 8.8H3.6V21h2.9V8.8ZM5 7.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Zm6 6.1c0-1.2.6-2 1.8-2 1.1 0 1.6.8 1.6 2V21h2.9v-7.2c0-3-1.6-4.4-3.8-4.4-1.8 0-2.6 1-3 1.7V8.8H8.1V21h2.9v-7.5Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: SITE.socials.youtube,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z" />
      </svg>
    ),
  },
  {
    label: "Google Business Profile",
    href: SITE.socials.google,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-anthracite/10 bg-anthracite text-sable">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold">{SITE.name}</p>
            <p className="mt-2 text-sm text-sable/70">
              {SITE.address.street}
              <br />
              {SITE.address.postalCode} {SITE.address.city}, {SITE.address.region}
            </p>
            <p className="mt-2 text-sm text-sable/70">
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-ocre" aria-label={`Appeler au ${SITE.phoneDisplay}`}>
                {SITE.phoneDisplay}
              </a>
              <br />
              <a href={`mailto:${SITE.email}`} className="hover:text-ocre">
                {SITE.email}
              </a>
            </p>
          </div>

          <nav aria-label="Expertises en pied de page">
            <p className="text-sm font-bold uppercase tracking-wide text-sable/50">Expertises</p>
            <ul className="mt-3 space-y-2 text-sm">
              {EXPERTISES.map((e) => (
                <li key={e.slug}>
                  <Link href={`/${e.slug}`} className="text-sable/80 hover:text-ocre">
                    {e.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Liens utiles en pied de page">
            <p className="text-sm font-bold uppercase tracking-wide text-sable/50">Liens utiles</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/realisations" className="text-sable/80 hover:text-ocre">Réalisations</Link></li>
              <li><Link href="/zone-intervention" className="text-sable/80 hover:text-ocre">Zone d’intervention</Link></li>
              <li><Link href="/devis" className="text-sable/80 hover:text-ocre">Devis gratuit</Link></li>
              <li><Link href="/mentions-legales" className="text-sable/80 hover:text-ocre">Mentions légales</Link></li>
              <li><Link href="/confidentialite" className="text-sable/80 hover:text-ocre">Confidentialité</Link></li>
            </ul>
          </nav>

          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-sable/50">Suivez-nous</p>
            <ul className="mt-3 flex gap-3">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (nouvel onglet)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-sable/25 text-sable/80 hover:border-ocre hover:text-ocre"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5">
              <TrustBadges compact />
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-sable/15 pt-6 text-center text-xs text-sable/60">
          <p>
            Site de démonstration — {SITE.name} est une identité fictive. Badges et avis « exemple » en attente des
            vrais comptes et certifications du client.
          </p>
          <p className="mt-1">© 2026 {SITE.name} — Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
