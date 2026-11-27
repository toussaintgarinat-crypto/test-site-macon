import ExpertisePage, { expertiseMetadata, type ExpertiseContent } from "@/components/ExpertisePage";
import { FAQ_PIERRE } from "@/data/faqs";

const content: ExpertiseContent = {
  slug: "renovation-pierre-chaux",
  title: "Rénovation pierre & Patrimoine",
  metaTitle: "Rénovation pierre & patrimoine à Castres, Lavaur, Mazamet — Chaux naturelle",
  metaDescription:
    "Rejointoiement à la chaux naturelle, restauration de façades anciennes, reprise en sous-œuvre et enduits traditionnels dans le Tarn. Savoir-faire artisanal. Devis gratuit sous 48 h.",
  h1: "Rénovation pierre et patrimoine — le geste de l’artisan, la chaux naturelle",
  heroImage: "/images/renovation-pierre-chantier.webp",
  intro:
    "Façades anciennes en pierre du Tarn, mas du XIXᵉ, murs en moellons : nous restaurons le bâti ancien avec des techniques compatibles — chaux naturelle, pierre locale et enduits traditionnels.",
  bullets: [
    "Rejointoiement à la chaux naturelle (aérienne et hydraulique)",
    "Restauration de façades anciennes et décapage doux",
    "Reprise en sous-œuvre de murs porteurs dégradés",
    "Enduits traditionnels trois couches et badigeons",
    "Reprise d’encadrements, appuis de fenêtres et corniches",
    "Intervention en secteur sauvegardé (lien avec les ABF si requis)",
  ],
  reassurance:
    "Savoir-faire artisanal transmis sur trois générations, matériaux respirants garantissant la pérennité de la pierre. Garantie décennale sur les reprises structurelles (mention exemple pour la démo).",
  gallery: [
    { src: "/images/renovation-pierre-chantier.webp", alt: "Chantier de rénovation d’un mur en pierre" },
    { src: "/images/facade-renovee.webp", alt: "Façade rénovée après rejointoiement à la chaux" },
    { src: "/images/maison-pierre-campagne.webp", alt: "Maison en pierre de campagne rénovée" },
    { src: "/images/detail-maconnerie.webp", alt: "Détail de maçonnerie pierre traditionnelle" },
  ],
  faq: FAQ_PIERRE,
};

export const metadata = expertiseMetadata(content);

export default function Page() {
  return <ExpertisePage content={content} />;
}
