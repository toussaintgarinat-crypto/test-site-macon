export type ProjectCategory =
  | "Rénovation pierre"
  | "Gros œuvre"
  | "Ouverture IPN"
  | "Extérieurs";

export type Project = {
  slug: string;
  title: string;
  commune: string;
  category: ProjectCategory;
  description: string;
  before: string;
  after: string;
};

export const CATEGORIES: ProjectCategory[] = [
  "Rénovation pierre",
  "Gros œuvre",
  "Ouverture IPN",
  "Extérieurs",
];

export const PROJECTS: Project[] = [
  {
    slug: "rejointoiement-facade-castres",
    title: "Rejointoiement d’une façade en pierre à la chaux",
    commune: "Castres",
    category: "Rénovation pierre",
    description:
      "Façade ancienne très encrassée et joints dégradés. Décapage doux, rejointoiement à la chaux naturelle et reprise des appuis de fenêtre.",
    before: "/images/facade-ancienne.webp",
    after: "/images/facade-renovee.webp",
  },
  {
    slug: "ouverture-mur-porteur-mazamet",
    title: "Ouverture d’un mur porteur avec pose d’IPN",
    commune: "Mazamet",
    category: "Ouverture IPN",
    description:
      "Création d’une grande baie entre cuisine et salon. Étaiement provisoire, pose d’une poutrelle HEA dimensionnée par bureau d’études, finitions enduites.",
    before: "/images/chantier-equipe.webp",
    after: "/images/interieur-amenage.webp",
  },
  {
    slug: "extension-maison-lavaur",
    title: "Extension de maison avec terrasse béton",
    commune: "Lavaur",
    category: "Extérieurs",
    description:
      "Agrandissement de 35 m² en parpaings avec toiture terrasse. Dalle béton, seuils et reprise des eaux pluviales selon DTU.",
    before: "/images/chantier-terrasse.webp",
    after: "/images/extension-moderne.webp",
  },
  {
    slug: "terrasse-dalle-puylaurens",
    title: "Terrasse dallée en pierre reconstituée",
    commune: "Puylaurens",
    category: "Extérieurs",
    description:
      "Création d’une terrasse de 40 m² sur dalle béton armée, pente 2 %, pose de dalles sur lit de sable stabilisé et muret de soutènement.",
    before: "/images/chantier-dalle.webp",
    after: "/images/terrasse-jardin.webp",
  },
  {
    slug: "renovation-maison-brique-castres",
    title: "Rénovation complète d’une maison en brique",
    commune: "Castres",
    category: "Gros œuvre",
    description:
      "Reprise de la toiture, réfection des planchers hourdis, création d’ouvertures et ravalement. Chantier conduit en site occupé, par phases.",
    before: "/images/maison-traditionnelle.webp",
    after: "/images/maison-brique.webp",
  },
  {
    slug: "gros-oeuvre-extension-saint-amans",
    title: "Gros œuvre d’une extension ossature béton",
    commune: "Saint-Amans-Soult",
    category: "Gros œuvre",
    description:
      "Fondations armées, voile béton banché et dalle de compression pour une extension de 50 m². Livraison hors d’eau hors d’air en 6 semaines.",
    before: "/images/structure-beton.webp",
    after: "/images/maison-contemporaine.webp",
  },
];
