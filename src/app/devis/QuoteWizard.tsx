"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitQuote, type QuoteResult } from "./actions";
import { WORK_TYPES, TIMELINES, BUDGETS } from "@/lib/quote";
import { SITE } from "@/config/site";

const TOTAL_STEPS = 4;

const initialState: QuoteResult | null = null;

export default function QuoteWizard() {
  const [state, formAction, pending] = useActionState(submitQuote, initialState);
  const [step, setStep] = useState(1);
  const [workType, setWorkType] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [surface, setSurface] = useState("");
  const [description, setDescription] = useState("");
  const step2Ready = city.trim() !== "" && postalCode.trim() !== "" && description.trim() !== "";
  const otherErrors =
    state && !state.ok
      ? Object.entries(state.errors).filter(([k]) => !["name", "phone", "email", "consentRgpd"].includes(k))
      : [];

  const fieldError = (key: string) =>
    state && !state.ok && state.errors[key] ? (
      <p role="alert" className="mt-1 text-xs font-semibold text-red-600">
        {state.errors[key]}
      </p>
    ) : null;

  if (state?.ok) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-4xl" aria-hidden>✅</p>
        <h2 className="mt-3 text-2xl font-bold text-green-800">Demande envoyée</h2>
        <p className="mt-2 text-sm text-green-700">{state.message}</p>
        <Link href="/" className="mt-6 inline-block rounded bg-acier px-5 py-2.5 text-sm font-semibold text-white">
          Retour à l’accueil
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="rounded-lg border border-anthracite/10 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6" aria-hidden>
        <div className="flex items-center justify-between text-xs font-semibold text-anthracite/60">
          <span>Étape {step} / {TOTAL_STEPS}</span>
          <span>{["Nature du projet", "Détails du chantier", "Planning & budget", "Coordonnées"][step - 1]}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sable-dark">
          <div className="h-full bg-ocre transition-all" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
      </div>

      {/* Valeurs des étapes non affichées : elles doivent rester dans le FormData */}
      {step !== 1 && <input type="hidden" name="workType" value={workType} />}
      {step !== 2 && (
        <>
          <input type="hidden" name="city" value={city} />
          <input type="hidden" name="postalCode" value={postalCode} />
          <input type="hidden" name="surface" value={surface} />
          <input type="hidden" name="description" value={description} />
        </>
      )}
      {step !== 3 && (
        <>
          <input type="hidden" name="timeline" value={timeline} />
          <input type="hidden" name="budget" value={budget} />
        </>
      )}

      {/* ÉTAPE 1 */}
      {step === 1 && (
        <fieldset>
          <legend className="text-lg font-bold">Quelle est la nature de votre projet ?</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {WORK_TYPES.map((w) => (
              <label
                key={w}
                className={`cursor-pointer rounded-lg border p-4 text-sm font-semibold ${
                  workType === w ? "border-ocre bg-ocre/10 ring-2 ring-ocre" : "border-anthracite/15 hover:border-ocre"
                }`}
              >
                <input
                  type="radio"
                  name="workType"
                  value={w}
                  checked={workType === w}
                  onChange={() => setWorkType(w)}
                  className="sr-only"
                />
                {w}
              </label>
            ))}
          </div>
          {fieldError("workType")}
          <div className="mt-6 flex justify-end">
            <button
              type="button"
              className="rounded bg-acier px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
              disabled={!workType}
              onClick={() => setStep(2)}
            >
              Continuer
            </button>
          </div>
        </fieldset>
      )}

      {/* ÉTAPE 2 */}
      {step === 2 && (
        <fieldset>
          <legend className="text-lg font-bold">Détails du chantier</legend>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="city" className="block text-sm font-semibold">Commune du chantier *</label>
              <input
                id="city"
                name="city"
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={`Ex. : ${SITE.city}`}
                className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm"
              />
              {fieldError("city")}
            </div>
            <div>
              <label htmlFor="postalCode" className="block text-sm font-semibold">Code postal *</label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                inputMode="numeric"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="81100"
                className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm"
              />
              {fieldError("postalCode")}
            </div>
            <div>
              <label htmlFor="surface" className="block text-sm font-semibold">Surface approximative (m²)</label>
              <input
                id="surface"
                name="surface"
                type="text"
                inputMode="numeric"
                value={surface}
                onChange={(e) => setSurface(e.target.value)}
                placeholder="Ex. : 40"
                className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm"
              />
              {fieldError("surface")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="description" className="block text-sm font-semibold">Description de votre besoin *</label>
              <textarea
                id="description"
                name="description"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                placeholder="Décrivez votre projet en quelques lignes (ex. : ouvrir un mur porteur pour agrandir le salon)…"
                className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm"
              />
              {fieldError("description")}
            </div>
          </div>
          <p className="mt-3 text-xs text-anthracite/60">
            Nous intervenons dans un rayon de {SITE.zoneLabel}. Les demandes hors zone sont étudiées au cas par cas.
          </p>
          <div className="mt-6 flex justify-between">
            <button type="button" className="rounded border border-anthracite/20 px-5 py-2.5 text-sm font-semibold" onClick={() => setStep(1)}>
              Retour
            </button>
            <button type="button" className="rounded bg-acier px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40" disabled={!step2Ready} onClick={() => setStep(3)}>
              Continuer
            </button>
          </div>
        </fieldset>
      )}

      {/* ÉTAPE 3 */}
      {step === 3 && (
        <fieldset>
          <legend className="text-lg font-bold">Planning & budget indicatif</legend>
          <div className="mt-4 space-y-3">
            <p className="text-sm font-semibold">Échéance souhaitée *</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {TIMELINES.map((t) => (
                <label
                  key={t}
                  className={`cursor-pointer rounded-lg border p-3 text-sm font-semibold ${
                    timeline === t ? "border-ocre bg-ocre/10 ring-2 ring-ocre" : "border-anthracite/15 hover:border-ocre"
                  }`}
                >
                  <input type="radio" name="timeline" value={t} checked={timeline === t} onChange={() => setTimeline(t)} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
            {fieldError("timeline")}
            <p className="pt-2 text-sm font-semibold">Enveloppe budgétaire indicative *</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {BUDGETS.map((b) => (
                <label
                  key={b}
                  className={`cursor-pointer rounded-lg border p-3 text-sm font-semibold ${
                    budget === b ? "border-ocre bg-ocre/10 ring-2 ring-ocre" : "border-anthracite/15 hover:border-ocre"
                  }`}
                >
                  <input type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} className="sr-only" />
                  {b}
                </label>
              ))}
            </div>
            {fieldError("budget")}
          </div>
          <div className="mt-6 flex justify-between">
            <button type="button" className="rounded border border-anthracite/20 px-5 py-2.5 text-sm font-semibold" onClick={() => setStep(2)}>
              Retour
            </button>
            <button
              type="button"
              className="rounded bg-acier px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40"
              disabled={!timeline || !budget}
              onClick={() => setStep(4)}
            >
              Continuer
            </button>
          </div>
        </fieldset>
      )}

      {/* ÉTAPE 4 */}
      {step === 4 && (
        <fieldset>
          <legend className="text-lg font-bold">Vos coordonnées</legend>
          {otherErrors.length > 0 && (
            <div role="alert" className="mt-3 rounded border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
              Merci de vérifier les étapes précédentes :
              <ul className="mt-1 list-disc pl-5">
                {otherErrors.map(([k, msg]) => (
                  <li key={k}>{msg}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold">Nom et prénom *</label>
              <input id="name" name="name" type="text" required className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm" />
              {fieldError("name")}
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold">Téléphone *</label>
              <input id="phone" name="phone" type="tel" required placeholder="06 …" className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm" />
              {fieldError("phone")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="email" className="block text-sm font-semibold">E-mail *</label>
              <input id="email" name="email" type="email" required className="mt-1 w-full rounded border border-anthracite/20 px-3 py-2 text-sm" />
              {fieldError("email")}
            </div>
            <label className="flex items-start gap-2 text-xs leading-relaxed text-anthracite/75 sm:col-span-2">
              <input type="checkbox" name="consentRgpd" required className="mt-0.5" />
              <span>
                J’accepte que mes données soient utilisées uniquement pour traiter ma demande de devis et être
                recontacté par {SITE.name}. Elles ne sont ni cédées ni revendues. * {fieldError("consentRgpd")}
              </span>
            </label>
          </div>
          <div className="mt-6 flex justify-between">
            <button type="button" className="rounded border border-anthracite/20 px-5 py-2.5 text-sm font-semibold" onClick={() => setStep(3)}>
              Retour
            </button>
            <button
              type="submit"
              disabled={pending}
              className="rounded bg-ocre px-6 py-2.5 text-sm font-semibold text-white hover:bg-ocre/90 disabled:opacity-50"
            >
              {pending ? "Envoi en cours…" : "Recevoir mon devis gratuit"}
            </button>
          </div>
        </fieldset>
      )}
    </form>
  );
}
