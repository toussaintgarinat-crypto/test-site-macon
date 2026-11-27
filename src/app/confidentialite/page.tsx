import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité (RGPD)",
  description: "Comment Maçonnerie Bastide & Pierre (démo) traite les données du formulaire de devis : finalité, durée, destinataires et vos droits RGPD.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accueil", href: "/" }, { label: "Confidentialité" }]} />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold">Politique de confidentialité</h1>

        <h2 className="mt-8 text-xl font-bold">Responsable du traitement</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          {SITE.name} — {SITE.address.postalCode} {SITE.address.city} — {SITE.email} (coordonnées exemple, site de
          démonstration).
        </p>

        <h2 className="mt-8 text-xl font-bold">Données collectées via le tunnel de devis</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          Nature du projet, commune et code postal, surface, échéance, budget indicatif, description, nom, téléphone,
          e-mail et consentement explicite. Ces données servent exclusivement à établir votre devis et vous
          recontacter.
        </p>

        <h2 className="mt-8 text-xl font-bold">Finalité et base légale</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          Traitement de votre demande de devis (mesures précontractuelles, art. 6.1.b RGPD) et, avec votre
          consentement explicite, envoi de l’accusé de réception (art. 6.1.a RGPD).
        </p>

        <h2 className="mt-8 text-xl font-bold">Durée de conservation</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          3 ans à compter du dernier contact pour les demandes sans suite ; durée légale comptable pour les devis
          acceptés.
        </p>

        <h2 className="mt-8 text-xl font-bold">Destinataires</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          L’artisan (interne) et, le cas échéant, nos sous-traitants techniques (hébergement Cloudflare, base de
          données Prisma Postgres, envoi d’e-mails Resend), soumis à des obligations de confidentialité.
        </p>

        <h2 className="mt-8 text-xl font-bold">Vos droits</h2>
        <p className="mt-2 text-sm leading-relaxed text-anthracite/80">
          Accès, rectification, effacement, limitation, opposition et portabilité : écrivez à {SITE.email}. Vous
          pouvez aussi saisir la CNIL (cnil.fr). Pour exercer vos droits sur une demande de devis, consultez{" "}
          <Link href="/devis" className="text-acier hover:text-ocre">le formulaire de devis</Link>.
        </p>
      </section>
    </>
  );
}
