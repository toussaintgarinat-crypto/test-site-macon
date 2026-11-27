import { z } from "zod";
import { WORK_TYPES, TIMELINES, BUDGETS } from "@/config/quote-options";

export { WORK_TYPES, TIMELINES, BUDGETS };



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
