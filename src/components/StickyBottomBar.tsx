import Link from "next/link";
import { SITE } from "@/config/site";

export default function StickyBottomBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-anthracite/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      role="navigation"
      aria-label="Actions rapides mobile"
    >
      <a
        href={`tel:${SITE.phoneTel}`}
        className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold text-acier"
        aria-label={`Appeler au ${SITE.phoneDisplay}`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
        Appeler
      </a>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-0.5 border-x border-anthracite/10 py-2.5 text-xs font-semibold text-anthracite"
        aria-label="Envoyer des photos sur WhatsApp"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 8.5c0 4 2.5 6.5 6.5 6.5l.8-1.8-2-1.2-1 .8a5.5 5.5 0 0 1-2.3-2.3l.8-1-1.2-2L9 8.5Z" fill="currentColor" />
        </svg>
        WhatsApp
      </a>
      <Link
        href="/devis"
        className="flex flex-col items-center gap-0.5 bg-ocre py-2.5 text-xs font-semibold text-white"
        aria-label="Demander un devis gratuit"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M7 3h8l4 4v14H7V3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M10 12h6M10 16h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        Devis gratuit
      </Link>
    </div>
  );
}
