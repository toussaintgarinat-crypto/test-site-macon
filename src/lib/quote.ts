import { z } from "zod";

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

export const quoteSchema = z.object({
  workType: z.enum(WORK_TYPES),
  city: z.string().trim().min(2, "Commune requise").max(80),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Code postal à 5 chiffres"),
  surface: z.string().trim().max(40).optional().or(z.literal("")),
  timeline: z.enum(TIMELINES),
  budget: z.enum(BUDGETS),
  description: z.string().trim().min(10, "Décrivez votre projet en quelques mots").max(2000),
  name: z.string().trim().min(2, "Nom requis").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d .\-()]{7,19}$/, "Numéro de téléphone invalide"),
  email: z.email("Adresse e-mail invalide"),
  consentRgpd: z.literal(true, {
    error: "Le consentement est obligatoire pour être recontacté.",
  }),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
