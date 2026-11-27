import type { Metadata } from "next";
import ExpertisePage, { type ExpertiseContent } from "@/components/ExpertisePage";
import { FAQ_GROS_OEUVRE } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Maçonnerie générale & gros œuvre à Castres (Tarn) — Fondations, murs, dalles",
  description:
    "Fondations, élévation de murs (parpaing, brique, pierre), dalles béton, planchers hourdis et assainissement dans le Tarn. Qualibat & garantie décennale. Devis gratuit sous 48 h.",
};

const content: ExpertiseContent = {
  slug: "maconnerie-generale-gros-oeuvre",
  title: "Maçonnerie générale & Gros œuvre",
  metaTitle: "Maçonnerie générale & gros œuvre à Castres (Tarn)",
  metaDescription:
    "Fondations, élévation de murs, dalles béton, planchers hourdis et assainissement dans le Tarn. Qualibat & garantie décennale. Devis gratuit sous 48 h.",
  h1: "Maçonnerie générale et gros œuvre dans le Tarn — fondations, murs, dalles et planchers",
  heroImage: "/images/hero-chantier.webp",
  intro:
    "De la première pelletée de terre à la dernière dalle, nous conduisons vos chantiers de gros œuvre avec rigueur : fondations armées, élévation de murs porteurs, planchers hourdis et assainissement.",
  bullets: [
    "Fondations superficielles, semelles filantes et longrines armées",
    "Élévation de murs porteurs en parpaing, brique ou pierre",
    "Dalles béton sur terre-plein et dalles de compression",
    "Planchers hourdis avec poutrelles et entrevous",
    "Assainissement individuel et raccordements (VRD)",
    "Étaiement et démolition contrôlée",
  ],
  reassurance:
    "Qualification Qualibat et garantie décennale BTP sur tous les ouvrages de gros œuvre (mentions exemple pour la démo). Chaque chantier fait l’objet d’un suivi photo et d’un PV de réception.",
  gallery: [
    { src: "/images/chantier-equipe.webp", alt: "Équipe de maçons sur un chantier de gros œuvre" },
    { src: "/images/chantier-dalle.webp", alt: "Coulage d’une dalle béton armée" },
    { src: "/images/structure-beton.webp", alt: "Structure béton d’une construction en cours" },
    { src: "/images/facade-beton.webp", alt: "Façade en béton banché livrée" },
  ],
  faq: FAQ_GROS_OEUVRE,
};

export default function Page() {
  return <ExpertisePage content={content} />;
}
