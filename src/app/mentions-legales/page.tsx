import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de démonstration Maçonnerie Bastide & Pierre — éditeur, hébergeur, assurance décennale, SIRET et certifications (valeurs exemple).",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]} />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">Mentions légales</h1>

        <h2 className="mt-8 text-xl font-bold">Éditeur du site</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          {SITE.name} — entreprise individuelle (exemple)<br />
          {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city}, France<br />
          Téléphone : <a href={`tel:${SITE.phoneTel}`} className="text-acier hover:text-ocre">{SITE.phoneDisplay}</a><br />
          E-mail : <a href={`mailto:${SITE.email}`} className="text-acier hover:text-ocre">{SITE.email}</a><br />
          SIRET : {SITE.siret}
        </p>

        <h2 className="mt-8 text-xl font-bold">Assurance décennale & RC Pro</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          {SITE.insurer}<br />
          Contrat couvrant les ouvrages de maçonnerie générale, rénovation et gros œuvre sur le territoire français
          métropolitain (valeurs exemple pour la démo).
        </p>

        <h2 className="mt-8 text-xl font-bold">Certifications</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">{SITE.certifications}</p>

        <h2 className="mt-8 text-xl font-bold">Hébergement</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          Cloudflare Pages — Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.
        </p>

        <h2 className="mt-8 text-xl font-bold">Site de démonstration</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          Ce site est une démonstration : l’identité « {SITE.name} », les avis, les badges et les coordonnées sont
          fictifs (« exemple »). Toute ressemblance avec une entreprise réelle serait fortuite.
        </p>
      </section>
    </>
  );
}
