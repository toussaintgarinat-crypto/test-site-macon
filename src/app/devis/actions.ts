"use server";

import { Resend } from "resend";
import type { z } from "zod";
import { prisma } from "@/lib/prisma";
import { quoteSchema, type QuoteInput } from "@/lib/quote";
import { SITE } from "@/config/site";

export type QuoteResult =
  | { ok: true; message: string }
  | { ok: false; errors: Record<string, string> };

function flattenErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0]?.toString() ?? "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export async function submitQuote(
  _prev: unknown,
  formData: FormData,
): Promise<QuoteResult> {
  const parsed = quoteSchema.safeParse({
    workType: formData.get("workType"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode"),
    surface: formData.get("surface"),
    timeline: formData.get("timeline"),
    budget: formData.get("budget"),
    description: formData.get("description"),
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    consentRgpd: formData.get("consentRgpd") === "on" ? true : undefined,
  });

  if (!parsed.success) {
    return { ok: false, errors: flattenErrors(parsed.error) };
  }

  const data: QuoteInput = parsed.data;

  try {
    await prisma.quoteRequest.create({
      data: {
        workType: data.workType,
        city: data.city,
        postalCode: data.postalCode,
        surface: data.surface || null,
        timeline: data.timeline,
        budget: data.budget,
        description: data.description,
        name: data.name,
        phone: data.phone,
        email: data.email,
        consentRgpd: data.consentRgpd,
      },
    });
  } catch (err) {
    console.error("Erreur enregistrement devis (démo) :", err);
  }

  const summary = `
Nouveau devis — ${SITE.name}
Nature du projet : ${data.workType}
Commune : ${data.city} (${data.postalCode})
Surface : ${data.surface || "non précisée"}
Échéance : ${data.timeline}
Budget indicatif : ${data.budget}
Description : ${data.description}
Contact : ${data.name} — ${data.phone} — ${data.email}
`.trim();

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: `Devis ${SITE.name} <${process.env.MAIL_FROM ?? "onboarding@resend.dev"}>`,
        to: process.env.ARTISAN_EMAIL ?? "artisan@exemple.fr",
        subject: `Nouvelle demande de devis — ${data.city} (${data.workType})`,
        text: summary,
      });
      await resend.emails.send({
        from: `${SITE.name} <${process.env.MAIL_FROM ?? "onboarding@resend.dev"}>`,
        to: data.email,
        subject: "Votre demande de devis est bien reçue (démo)",
        text: `Bonjour ${data.name},\n\nMerci pour votre demande concernant votre projet de ${data.workType.toLowerCase()} à ${data.city}.\nUn artisan vous recontacte sous 48 h ouvrées pour convenir d’une visite et établir un devis gratuit.\n\n${summary}\n\n${SITE.name} — Site de démonstration.`,
      });
    } catch (err) {
      console.error("Erreur envoi e-mails (démo) :", err);
    }
  }

  return {
    ok: true,
    message:
      "Votre demande est bien envoyée. Un artisan vous recontacte sous 48 h ouvrées pour un devis gratuit.",
  };
}
