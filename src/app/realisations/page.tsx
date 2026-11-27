import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import RealisationsClient from "./RealisationsClient";

export const metadata: Metadata = {
  title: "Réalisations — Chantiers avant/après à Castres, Mazamet, Lavaur, Puylaurens",
  description:
    "Découvrez 6 chantiers réalisés par Maçonnerie Bastide & Pierre dans le Tarn : rénovation pierre, gros œuvre, ouverture IPN, terrasses et extensions. Photos avant/après et descriptif technique.",
};

export default function RealisationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">Nos réalisations dans le Tarn</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-anthracite/75">
          Chaque chantier raconte une contrainte rencontrée et la solution mise en œuvre. Filtrez par type de
          travaux pour découvrir les projets réalisés à Castres, Mazamet, Lavaur, Puylaurens et Saint-Amans-Soult.
        </p>
        <RealisationsClient />
      </section>

      <CtaBand title="Votre chantier pourrait être le prochain" />
    </>
  );
}
