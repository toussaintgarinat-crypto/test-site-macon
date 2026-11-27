import ExpertisePage, { expertiseMetadata, type ExpertiseContent } from "@/components/ExpertisePage";
import { FAQ_EXTERIEURS } from "@/data/faqs";

const content: ExpertiseContent = {
  slug: "extensions-amenagements-exterieurs",
  title: "Extensions & Aménagements extérieurs",
  metaTitle: "Extensions, terrasses et ITE RGE à Castres (Tarn) — MaPrimeRénov’, éco-PTZ",
  metaDescription:
    "Agrandissement de maison, terrasses béton et dallées, murets, piliers de portail et isolation thermique par l’extérieur (ITE) avec certification RGE dans le Tarn. Éligible MaPrimeRénov’ et éco-PTZ. Devis gratuit.",
  h1: "Extensions de maison, terrasses et aménagements extérieurs dans le Tarn",
  heroImage: "/images/terrasse-jardin.webp",
  intro:
    "Gagner des mètres carrés ou profiter du jardin : extensions, terrasses, murets de clôture, piliers de portail et isolation par l’extérieur pour une maison plus grande, plus belle et plus économe.",
  bullets: [
    "Agrandissement de maison en maçonnerie ou ossature béton",
    "Terrasses béton, dallées ou pavées avec pente et évacuations",
    "Murets de clôture, piliers de portail et murets de soutènement",
    "Isolation thermique par l’extérieur (ITE) — certification RGE (exemple)",
    "Éligibilité aux aides : MaPrimeRénov’, éco-PTZ, CEE selon nature des travaux",
    "Aménagements de cours et allées en pierre",
  ],
  reassurance:
    "Certification RGE pour l’ITE (numéro de certificat exemple en démo) : vos travaux d’isolation ouvrent droit aux aides à la rénovation énergétique. Devis gratuit avec chiffrage des aides sous 48 h.",
  gallery: [
    { src: "/images/extension-moderne.webp", alt: "Extension moderne livrée à Lavaur" },
    { src: "/images/chantier-terrasse.webp", alt: "Chantier de terrasse en cours" },
    { src: "/images/allee-pierre.webp", alt: "Allée et aménagement extérieur en pierre" },
    { src: "/images/extension-bois.webp", alt: "Extension avec bardage bois" },
  ],
  faq: FAQ_EXTERIEURS,
};

export const metadata = expertiseMetadata(content);

export default function Page() {
  return <ExpertisePage content={content} />;
}
