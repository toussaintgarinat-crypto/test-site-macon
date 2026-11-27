import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CtaBand from "@/components/CtaBand";
import { SITE, COMMUNES, EXPERTISES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Zone d’intervention — 30 km autour de Castres (Tarn)",
  description: `Maçonnerie Bastide & Pierre intervient dans un rayon de 30 km autour de Castres : Mazamet, Lavaur, Puylaurens, Graulhet, Labruguière, Saint-Amans-Soult et communes alentour. Devis gratuit sous 48 h.`,
};

export default function ZoneInterventionPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Zone d’intervention" }]} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold md:text-4xl">
          Zone d’intervention : un rayon de {SITE.zoneLabel}
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-anthracite/80">
          Nous sommes basés à {SITE.address.city} ({SITE.address.postalCode}) et intervenons dans un rayon de 30 km,
          dans le Tarn et une partie de l’Hérault. Cette proximité nous permet des visites de chantier rapides et un
          suivi réactif, du premier devis à la réception des travaux.
        </p>

        <h2 className="mt-10 text-2xl font-bold">Communes desservies</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {COMMUNES.map((c) => (
            <li
              key={c}
              className="rounded-lg border border-anthracite/10 bg-white px-3 py-2 text-sm font-medium shadow-sm"
            >
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-anthracite/60">
          Votre commune n’apparaît pas ? Contactez-nous, nous étudions chaque demande hors zone selon le type de chantier.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Nos prestations par commune</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {EXPERTISES.map((e) => (
            <Link
              key={e.slug}
              href={`/${e.slug}`}
              className="rounded-lg border border-anthracite/10 bg-white p-5 shadow-sm hover:border-ocre"
            >
              <h3 className="font-bold">
                {e.icon} {e.title}
              </h3>
              <p className="mt-1 text-sm text-anthracite/70">{e.short}</p>
              <p className="mt-2 text-xs font-semibold text-acier">Disponible à {SITE.city} et dans les 30 km →</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand title="Vous êtes dans la zone ? Demandons un devis" />
    </>
  );
}
