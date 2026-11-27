import type { Metadata } from "next";
import { PAGES } from "@/config/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import RealisationsClient from "./RealisationsClient";

export const metadata: Metadata = {
  title: PAGES.realisations.title,
  description: PAGES.realisations.description,
};

export default function RealisationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">{PAGES.realisations.h1}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-anthracite/75">{PAGES.realisations.intro}</p>
        <RealisationsClient />
      </section>

      <CtaBand title="Votre chantier pourrait être le prochain" />
    </>
  );
}
