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
  // ── Textes réutilisés partout (SEO, titres, bandeaux) ──
  siteUrl: "https://test-site-macon.toussaintgarinat.workers.dev",
  areaPhrase: "dans le Tarn", // « … dans le Tarn » (titres, CTA)
  projectNoun: "maçonnerie", // « Un projet de maçonnerie … »
  tagline: "Maçonnerie générale, rénovation pierre et extensions dans le Tarn",
  seoDescription:
    "Maçonnerie générale, rénovation pierre à la chaux, ouverture de mur porteur et extensions. Devis gratuit sous 48 h. Garantie décennale, RGE & Qualibat.",
  insuredScope: "ouvrages de maçonnerie générale, rénovation et gros œuvre",
  priceRange: "€€",
  businessType: "HomeAndConstructionBusiness", // type schema.org
  rating: { value: "4,9/5", label: "sur Google (exemple)" },
  credentials: ["RGE (exemple démo)", "Qualibat (exemple démo)", "Garantie décennale BTP (exemple démo)"],
} as const;

// ── Page d'accueil ──
export const HOME = {
  metaTitle: "Maçonnerie générale, rénovation pierre et extensions dans le Tarn",
  heroImage: "/images/hero-chantier.webp",
  heroAlt: "Chantier de maçonnerie générale dans le Tarn",
  heroTitle: "Maçonnerie générale, rénovation pierre et extensions dans le Tarn",
  heroText:
    "De la fondation à la finition, un artisan local sérieux pour votre maison : gros œuvre, patrimoine, ouvertures de murs porteurs et aménagements extérieurs. Devis gratuit sous 48 h.",
  zoneText:
    "dans tout le Tarn et une partie de l’Hérault : Castres, Mazamet, Lavaur, Puylaurens, Graulhet, Labruguière, Saint-Amans-Soult et les communes alentour.",
  recentWorks: [
    { src: "/images/chantier-equipe.webp", alt: "Équipe sur un chantier de gros œuvre à Castres" },
    { src: "/images/chantier-dalle.webp", alt: "Coulage d’une dalle béton à Puylaurens" },
    { src: "/images/chantier-terrasse.webp", alt: "Préparation d’une terrasse à Lavaur" },
    { src: "/images/travaux-decoupe.webp", alt: "Travaux de découpe sur chantier dans le Tarn" },
  ],
  beforeAfter: [
    { before: "/images/facade-ancienne.webp", after: "/images/facade-renovee.webp", label: "Rejointoiement façade pierre — Castres" },
    { before: "/images/chantier-terrasse.webp", after: "/images/extension-moderne.webp", label: "Extension & terrasse — Lavaur" },
    { before: "/images/maison-traditionnelle.webp", after: "/images/maison-brique.webp", label: "Rénovation complète — Castres" },
  ],
  reviews: [
    { author: "M. et Mme Durand, Castres", text: "Rejointoiement de notre façade en pierre impeccable, chantier propre et tenu dans les délais. Devis respecté à l’euro près." },
    { author: "S. Martinez, Mazamet", text: "Ouverture du mur porteur réalisée avec sérieux, étude structure fournie, finitions parfaites. Je recommande." },
    { author: "C. Fabre, Lavaur", text: "Extension de 35 m² livrée hors d’eau hors d’air en 6 semaines comme prévu. Équipe disponible et de bon conseil." },
  ],
} as const;

// ── Pages secondaires : métadonnées et textes ──
export const PAGES = {
  devis: {
    description:
      "Estimez votre projet de maçonnerie dans le Tarn en 4 étapes : nature des travaux, détails du chantier, planning, budget et coordonnées. Devis gratuit et sans engagement sous 48 h.",
  },
  realisations: {
    title: "Réalisations — Chantiers avant/après à Castres, Mazamet, Lavaur, Puylaurens",
    description:
      "Découvrez nos chantiers réalisés dans le Tarn : rénovation pierre, gros œuvre, ouverture IPN, terrasses et extensions. Photos avant/après et descriptif technique.",
    h1: "Nos réalisations dans le Tarn",
    intro:
      "Chaque chantier raconte une contrainte rencontrée et la solution mise en œuvre. Filtrez par type de travaux pour découvrir les projets réalisés à Castres, Mazamet, Lavaur, Puylaurens et Saint-Amans-Soult.",
  },
  zone: {
    title: "Zone d’intervention — 30 km autour de Castres (Tarn)",
    intro:
      "dans un rayon de 30 km, dans le Tarn et une partie de l’Hérault. Cette proximité nous permet des visites de chantier rapides et un suivi réactif, du premier devis à la réception des travaux.",
  },
} as const;

export const TRUST_BADGES = [
  { label: "Garantie décennale", detail: "RC Pro & Décennale BTP — exemple de mention pour la démo." },
  {
    label: "RGE & Qualibat",
    detail: "Éligible aux aides à la rénovation énergétique (MaPrimeRénov’, éco-PTZ) selon la nature des travaux — exemple.",
  },
  { label: "Devis gratuit sous 48 h", detail: "Réponse rapide et sans engagement." },
  { label: "4,9/5 sur Google", detail: "Note indicative — exemple pour la démo." },
] as const;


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

export { EXPERTISES, type Expertise } from "./expertises";
