import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE, EXPERTISES } from "@/lib/site";
import TrustBadges from "@/components/TrustBadges";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Maçonnerie générale, rénovation pierre et extensions dans le Tarn",
  description: `Maçonnerie Bastide & Pierre à Castres : gros œuvre, rénovation pierre à la chaux, ouverture de mur porteur (IPN), extensions et terrasses dans le Tarn. Devis gratuit sous 48 h.`,
};

const RECENT_WORKS = [
  { src: "/images/chantier-equipe.webp", alt: "Équipe sur un chantier de gros œuvre à Castres" },
  { src: "/images/chantier-dalle.webp", alt: "Coulage d’une dalle béton à Puylaurens" },
  { src: "/images/chantier-terrasse.webp", alt: "Préparation d’une terrasse à Lavaur" },
  { src: "/images/travaux-decoupe.webp", alt: "Travaux de découpe sur chantier dans le Tarn" },
];

const BEFORE_AFTER = [
  {
    before: "/images/facade-ancienne.webp",
    after: "/images/facade-renovee.webp",
    label: "Rejointoiement façade pierre — Castres",
  },
  {
    before: "/images/chantier-terrasse.webp",
    after: "/images/extension-moderne.webp",
    label: "Extension & terrasse — Lavaur",
  },
  {
    before: "/images/maison-traditionnelle.webp",
    after: "/images/maison-brique.webp",
    label: "Rénovation complète — Castres",
  },
];

const REVIEWS = [
  { author: "M. et Mme Durand, Castres", text: "Rejointoiement de notre façade en pierre impeccable, chantier propre et tenu dans les délais. Devis respecté à l’euro près." },
  { author: "S. Martinez, Mazamet", text: "Ouverture du mur porteur réalisée avec sérieux, étude structure fournie, finitions parfaites. Je recommande." },
  { author: "C. Fabre, Lavaur", text: "Extension de 35 m² livrée hors d’eau hors d’air en 6 semaines comme prévu. Équipe disponible et de bon conseil." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-anthracite text-white">
        <Image
          src="/images/hero-chantier.webp"
          alt="Chantier de maçonnerie générale dans le Tarn"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-ocre">
            {SITE.trade} — {SITE.city}, {SITE.departement}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Maçonnerie générale, rénovation pierre et extensions dans le Tarn
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            De la fondation à la finition, un artisan local sérieux pour votre maison : gros œuvre, patrimoine,
            ouvertures de murs porteurs et aménagements extérieurs. Devis gratuit sous 48 h.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="rounded bg-white px-6 py-3 text-sm font-semibold text-anthracite hover:bg-sable"
              aria-label={`Appeler maintenant au ${SITE.phoneDisplay}`}
            >
              📞 {SITE.phoneDisplay}
            </a>
            <Link
              href="/devis"
              className="rounded bg-ocre px-6 py-3 text-sm font-semibold text-white hover:bg-ocre/90"
            >
              Estimer mon projet
            </Link>
          </div>
          <div className="mt-8">
            <TrustBadges compact />
          </div>
        </div>
      </section>

      {/* AVIS */}
      <section aria-label="Avis clients" className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">Ils nous font confiance</h2>
          <p className="text-sm font-semibold text-ocre">⭐ 4,9/5 sur Google (exemple)</p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="rounded-lg border border-anthracite/10 bg-white p-5 shadow-sm">
              <div className="text-ocre" aria-label="5 étoiles">★★★★★</div>
              <blockquote className="mt-2 text-sm leading-relaxed text-anthracite/80">« {r.text} »</blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-anthracite/60">{r.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* EXPERTISES */}
      <section id="expertises" aria-labelledby="expertises-heading" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14">
        <h2 id="expertises-heading" className="text-2xl font-bold md:text-3xl">
          Nos 4 expertises
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTISES.map((e) => (
            <Link
              key={e.slug}
              href={`/${e.slug}`}
              className="group overflow-hidden rounded-lg border border-anthracite/10 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-36 w-full">
                <Image src={e.image} alt={e.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
              </div>
              <div className="p-4">
                <p className="text-lg" aria-hidden>{e.icon}</p>
                <h3 className="mt-1 font-bold group-hover:text-ocre">{e.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-anthracite/65">{e.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AVANT / APRÈS */}
      <section aria-labelledby="avant-apres-heading" className="bg-sable-dark/60 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between">
            <h2 id="avant-apres-heading" className="text-2xl font-bold md:text-3xl">
              Avant / Après, la preuve par le chantier
            </h2>
            <Link href="/realisations" className="text-sm font-semibold text-acier hover:text-ocre">
              Voir toutes les réalisations →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BEFORE_AFTER.map((p) => (
              <figure key={p.label} className="overflow-hidden rounded-lg border border-anthracite/10 bg-white shadow-sm">
                <div className="grid grid-cols-2">
                  <div className="relative h-32">
                    <Image src={p.before} alt={`Avant — ${p.label}`} fill sizes="50vw" className="object-cover" />
                    <span className="absolute left-2 top-2 rounded bg-anthracite/80 px-1.5 py-0.5 text-[10px] font-bold text-white">AVANT</span>
                  </div>
                  <div className="relative h-32">
                    <Image src={p.after} alt={`Après — ${p.label}`} fill sizes="50vw" className="object-cover" />
                    <span className="absolute left-2 top-2 rounded bg-ocre px-1.5 py-0.5 text-[10px] font-bold text-white">APRÈS</span>
                  </div>
                </div>
                <figcaption className="p-3 text-xs font-semibold">{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CHANTIERS EN COURS */}
      <section aria-labelledby="chantiers-heading" className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="chantiers-heading" className="text-2xl font-bold md:text-3xl">
          Suivez nos chantiers en cours
        </h2>
        <p className="mt-2 text-sm text-anthracite/70">
          Photos récentes publiées aussi sur{" "}
          <a href={SITE.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook (nouvel onglet)" className="font-semibold text-acier hover:text-ocre">Facebook</a>{" "}
          et{" "}
          <a href={SITE.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (nouvel onglet)" className="font-semibold text-acier hover:text-ocre">Instagram</a>.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {RECENT_WORKS.map((w) => (
            <a
              key={w.src}
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Voir la photo « ${w.alt} » sur Instagram (nouvel onglet)`}
              className="group relative block h-40 overflow-hidden rounded-lg"
            >
              <Image src={w.src} alt={w.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </section>

      {/* ZONE */}
      <section aria-labelledby="zone-heading" className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-lg border border-anthracite/10 bg-white p-6 shadow-sm md:p-8">
          <h2 id="zone-heading" className="text-2xl font-bold md:text-3xl">
            Zone d’intervention : {SITE.zoneLabel}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-anthracite/75">
            Basés à {SITE.address.city}, nous intervenons dans tout le Tarn et une partie de l’Hérault : Castres,
            Mazamet, Lavaur, Puylaurens, Graulhet, Labruguière, Saint-Amans-Soult et les communes alentour.
          </p>
          <Link href="/zone-intervention" className="mt-4 inline-block text-sm font-semibold text-acier hover:text-ocre">
            Voir la liste des communes →
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
