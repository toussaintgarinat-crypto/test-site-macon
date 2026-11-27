"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, CATEGORIES, type ProjectCategory } from "@/config/projects";

const FILTERS: ("Tous" | ProjectCategory)[] = ["Tous", ...CATEGORIES];

export default function RealisationsClient() {
  const [filter, setFilter] = useState<"Tous" | ProjectCategory>("Tous");
  const visible = filter === "Tous" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrer les réalisations par catégorie">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
              filter === f
                ? "border-ocre bg-ocre text-white"
                : "border-anthracite/20 bg-white text-anthracite hover:border-ocre"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <article key={p.slug} className="overflow-hidden rounded-lg border border-anthracite/10 bg-white shadow-sm">
            <div className="grid grid-cols-2">
              <div className="relative h-44">
                <Image src={p.before} alt={`Avant — ${p.title}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                <span className="absolute left-2 top-2 rounded bg-anthracite/80 px-1.5 py-0.5 text-[10px] font-bold text-white">AVANT</span>
              </div>
              <div className="relative h-44">
                <Image src={p.after} alt={`Après — ${p.title}`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
                <span className="absolute left-2 top-2 rounded bg-ocre px-1.5 py-0.5 text-[10px] font-bold text-white">APRÈS</span>
              </div>
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-ocre">
                {p.category} — {p.commune}
              </p>
              <h2 className="mt-1 text-lg font-bold">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-anthracite/75">{p.description}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
