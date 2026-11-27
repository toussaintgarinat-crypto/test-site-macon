// Options du formulaire de devis : à adapter au métier (types de travaux, délais, budgets).
export const WORK_TYPES = [
  "Maçonnerie / Gros œuvre",
  "Rénovation pierre",
  "Ouverture mur porteur",
  "Extension / Terrasse",
  "Isolation / Rénovation RGE",
] as const;

export const TIMELINES = [
  "Moins d’un mois",
  "1 à 3 mois",
  "Plus de 3 mois",
  "Simple estimation",
] as const;

export const BUDGETS = [
  "Moins de 10 000 €",
  "10 000 – 30 000 €",
  "30 000 – 60 000 €",
  "Plus de 60 000 €",
  "À définir ensemble",
] as const;
