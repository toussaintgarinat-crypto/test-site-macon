export const SITE = {
  name: "Maçonnerie Bastide & Pierre",
  trade: "Maçonnerie générale & rénovation pierre",
  city: "Castres",
  departement: "Tarn (81)",
  phoneDisplay: "06 00 00 00 00",
  phoneTel: "+33600000000",
  whatsapp: "https://wa.me/33600000000",
  email: "contact@exemple.fr",
  address: {
    street: "12 rue de la République",
    postalCode: "81100",
    city: "Castres",
    region: "Occitanie",
  },
  zoneLabel: "30 km autour de Castres",
  siret: "000 000 000 00000 (exemple)",
  insurer: "Assureur RC Pro & Décennale BTP — coordonnées exemple",
  certifications: "RGE & Qualibat — numéros de certificats exemple",
  socials: {
    facebook: "https://www.facebook.com/exemple",
    instagram: "https://www.instagram.com/exemple",
    linkedin: "https://www.linkedin.com/company/exemple",
    youtube: "https://www.youtube.com/@exemple",
    google: "https://www.google.com/maps/search/?api=1&query=exemple",
  },
  demo: true,
} as const;

export const COMMUNES = [
  "Castres",
  "Mazamet",
  "Labruguière",
  "Aussillon",
  "Saint-Amans-Soult",
  "Valdurenque",
  "Caucalières",
  "Payrin-Augmontel",
  "Aiguefonde",
  "Bout-du-Pont-de-Larn",
  "Pont-de-Larn",
  "Arthès",
  "Saïx",
  "Sémalens",
  "Lavaur",
  "Puylaurens",
  "Graulhet",
  "Saint-Germain-des-Prés",
  "Fréjeville",
  "Dourgne",
] as const;

export type Expertise = {
  slug: string;
  title: string;
  short: string;
  image: string;
  icon: string;
};

export const EXPERTISES: Expertise[] = [
  {
    slug: "maconnerie-generale-gros-oeuvre",
    title: "Maçonnerie générale & Gros œuvre",
    short: "Fondations, élévation de murs, dalles béton, planchers hourdis, assainissement.",
    image: "/images/hero-chantier.webp",
    icon: "🧱",
  },
  {
    slug: "renovation-pierre-chaux",
    title: "Rénovation pierre & Patrimoine",
    short: "Rejointoiement à la chaux, façades anciennes, reprise en sous-œuvre, enduits traditionnels.",
    image: "/images/renovation-pierre-chantier.webp",
    icon: "🏛️",
  },
  {
    slug: "ouverture-mur-porteur-ipn",
    title: "Ouverture de mur porteur & IPN",
    short: "Création de baies, pose de poutrelles IPN/HEA, étaiement, bureau d’études structure.",
    image: "/images/structure-charpente.webp",
    icon: "🪨",
  },
  {
    slug: "extensions-amenagements-exterieurs",
    title: "Extensions & Aménagements extérieurs",
    short: "Agrandissements, terrasses béton, murets, piliers de portail, ITE (RGE).",
    image: "/images/terrasse-jardin.webp",
    icon: "🏡",
  },
];
