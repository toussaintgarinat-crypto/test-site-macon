import ExpertisePage, { expertiseMetadata, type ExpertiseContent } from "@/components/ExpertisePage";
import { FAQ_IPN } from "@/data/faqs";

const content: ExpertiseContent = {
  slug: "ouverture-mur-porteur-ipn",
  title: "Ouverture de mur porteur & IPN",
  metaTitle: "Ouverture de mur porteur & pose d’IPN/HEA dans le Tarn — Bureau d’études",
  metaDescription:
    "Création de baies et ouvertures de murs porteurs avec pose de poutrelles IPN/HEA, étaiement professionnel et bureau d’études structure à Castres, Mazamet, Lavaur. Devis gratuit sous 48 h.",
  h1: "Ouverture de mur porteur & pose d’IPN — la sécurité structurelle avant tout",
  heroImage: "/images/structure-charpente.webp",
  intro:
    "Envie d’une grande baie lumineuse ? Nous ouvrons vos murs porteurs en toute sécurité : étaiement provisoire, découpe contrôlée, pose de poutrelles métalliques dimensionnées par bureau d’études.",
  bullets: [
    "Création de baies, portes-fenêtres et passages entre pièces",
    "Pose de poutrelles métalliques IPN / HEA / HEB",
    "Étaiement provisoire et reprise des charges",
    "Dimensionnement par bureau d’études structure partenaire",
    "Scellement, maçonnerie de tableau et finitions",
    "Démarches : déclaration préalable de travaux si nécessaire",
  ],
  reassurance:
    "Chaque ouverture fait l’objet d’une note de calcul structure et est couverte par la garantie décennale. Aucune ouverture n’est réalisée sans étude préalable (mention exemple pour la démo).",
  gallery: [
    { src: "/images/bureau-etudes.webp", alt: "Bureau d’études structure et plans de pose d’IPN" },
    { src: "/images/structure-charpente.webp", alt: "Pose de la structure métallique sur chantier" },
    { src: "/images/interieur-amenage.webp", alt: "Séjour agrandi après ouverture du mur porteur" },
    { src: "/images/interieur-salon.webp", alt: "Salon lumineux après création d’une baie" },
  ],
  faq: FAQ_IPN,
};

export const metadata = expertiseMetadata(content);

export default function Page() {
  return <ExpertisePage content={content} />;
}
