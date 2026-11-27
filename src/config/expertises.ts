import type { FaqItem } from "@/components/Faq";
import { FAQ_EXTERIEURS, FAQ_GROS_OEUVRE, FAQ_IPN, FAQ_PIERRE } from "./faqs";

// ─────────────────────────────────────────────────────────────────────────────
// EXPERTISES — une entrée = une carte sur l'accueil + une page /<slug>.
// Pour un autre métier : remplacez ces entrées (et les images dans public/images).
// ─────────────────────────────────────────────────────────────────────────────
export type ExpertiseContent = {
  slug: string;
  short: string;
  icon: string;
  cardImage: string;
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

export const EXPERTISE_PAGES: ExpertiseContent[] = [
{
  slug: "maconnerie-generale-gros-oeuvre",
  short: "Fondations, élévation de murs, dalles béton, planchers hourdis, assainissement.",
  icon: "🧱",
  cardImage: "/images/hero-chantier.webp",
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
},
{
  slug: "renovation-pierre-chaux",
  short: "Rejointoiement à la chaux, façades anciennes, reprise en sous-œuvre, enduits traditionnels.",
  icon: "🏛️",
  cardImage: "/images/renovation-pierre-chantier.webp",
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
},
{
  slug: "ouverture-mur-porteur-ipn",
  short: "Création de baies, pose de poutrelles IPN/HEA, étaiement, bureau d’études structure.",
  icon: "🪨",
  cardImage: "/images/structure-charpente.webp",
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
},
{
  slug: "extensions-amenagements-exterieurs",
  short: "Agrandissements, terrasses béton, murets, piliers de portail, ITE (RGE).",
  icon: "🏡",
  cardImage: "/images/terrasse-jardin.webp",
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
}
];

export type Expertise = { slug: string; title: string; short: string; image: string; icon: string };

export const EXPERTISES: Expertise[] = EXPERTISE_PAGES.map((p) => ({
  slug: p.slug,
  title: p.title,
  short: p.short,
  image: p.cardImage,
  icon: p.icon,
}));
