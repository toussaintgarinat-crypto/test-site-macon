import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import QuoteWizard from "./QuoteWizard";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Devis gratuit sous 48 h — Tunnel de pré-qualification en 4 étapes",
  description:
    "Estimez votre projet de maçonnerie dans le Tarn en 4 étapes : nature des travaux, détails du chantier, planning, budget et coordonnées. Devis gratuit et sans engagement sous 48 h.",
};

export default function DevisPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Devis gratuit" }]} />

      <section className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">Estimer mon projet — devis gratuit sous 48 h</h1>
        <p className="mt-3 text-sm leading-relaxed text-anthracite/75">
          4 étapes, 2 minutes. Votre demande est transmise directement à l’artisan, qui vous recontacte sous 48 h
          ouvrées. Vous recevez également un accusé de réception par e-mail.
        </p>
        <div className="mt-8">
          <QuoteWizard />
        </div>
        <p className="mt-6 text-center text-xs text-anthracite/60">
          Une urgence ? Appelez directement au{" "}
          <a href={`tel:${SITE.phoneTel}`} className="font-semibold text-acier hover:text-ocre">
            {SITE.phoneDisplay}
          </a>{" "}
          ou envoyez des photos sur{" "}
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-acier hover:text-ocre" aria-label="WhatsApp (nouvel onglet)">
            WhatsApp
          </a>
          . <Link href="/confidentialite" className="underline">Politique de confidentialité</Link>
        </p>
      </section>
    </>
  );
}
