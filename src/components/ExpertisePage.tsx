import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq, { type FaqItem } from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import TrustBadges from "@/components/TrustBadges";
import { SITE, EXPERTISES } from "@/lib/site";

export type ExpertiseContent = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroImage: string;
  intro: string;
  bullets: string[];
  reassurance: string;
  gallery: { src: string; alt: string }[];
  faq: FaqItem[];
};

export function expertiseMetadata(content: ExpertiseContent): Metadata {
  return {
    title: content.metaTitle,
    description: content.metaDescription,
  };
}

export default function ExpertisePage({ content }: { content: ExpertiseContent }) {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/" },
          { label: "Expertises", href: "/#expertises" },
          { label: content.title },
        ]}
      />

      <section className="relative isolate overflow-hidden bg-anthracite text-white">
        <Image
          src={content.heroImage}
          alt={content.title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl">{content.h1}</h1>
          <p className="mt-4 max-w-2xl text-base text-white/85">{content.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/devis" className="rounded bg-ocre px-5 py-3 text-sm font-semibold text-white hover:bg-ocre/90">
              Devis gratuit sous 48 h
            </Link>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="rounded bg-white px-5 py-3 text-sm font-semibold text-anthracite hover:bg-sable"
              aria-label={`Appeler au ${SITE.phoneDisplay}`}
            >
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Ce que nous réalisons</h2>
            <ul className="mt-4 space-y-2">
              {content.bullets.map((b) => (
                <li key={b} className="flex gap-2 text-sm leading-relaxed text-anthracite/80">
                  <span className="mt-0.5 text-ocre" aria-hidden>✓</span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border border-acier/25 bg-acier/5 p-4">
              <p className="text-sm font-semibold text-acier">Réassurance</p>
              <p className="mt-1 text-sm text-anthracite/75">{content.reassurance}</p>
            </div>
            <div className="mt-6">
              <TrustBadges />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {content.gallery.map((g) => (
              <div key={g.src} className="relative h-40 overflow-hidden rounded-lg sm:h-48">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Autres expertises" className="mx-auto max-w-6xl px-4 pb-14">
        <h2 className="text-xl font-bold">Nos autres expertises</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISES.filter((e) => e.slug !== content.slug).map((e) => (
            <Link
              key={e.slug}
              href={`/${e.slug}`}
              className="rounded-lg border border-anthracite/10 bg-white p-4 text-sm font-semibold shadow-sm hover:border-ocre"
            >
              {e.icon} {e.title}
            </Link>
          ))}
        </div>
      </section>

      <Faq items={content.faq} />
      <CtaBand title={`Un projet de ${content.title.toLowerCase()} dans le Tarn ?`} />
    </>
  );
}
