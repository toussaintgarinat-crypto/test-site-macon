const BADGES = [
  {
    label: "Garantie décennale",
    detail: "RC Pro & Décennale BTP — exemple de mention pour la démo.",
  },
  {
    label: "RGE & Qualibat",
    detail: "Éligible aux aides à la rénovation énergétique (MaPrimeRénov’, éco-PTZ) selon la nature des travaux — exemple.",
  },
  {
    label: "Devis gratuit sous 48 h",
    detail: "Réponse rapide et sans engagement.",
  },
  {
    label: "4,9/5 sur Google",
    detail: "Note indicative — exemple pour la démo.",
  },
];

export default function TrustBadges({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      className={
        compact
          ? "flex flex-wrap items-center gap-2"
          : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      }
      aria-label="Labels et garanties"
    >
      {BADGES.map((badge) => (
        <li
          key={badge.label}
          className={
            compact
              ? "rounded-full border border-acier/30 bg-white px-3 py-1 text-xs font-semibold text-acier"
              : "rounded-lg border border-anthracite/10 bg-white p-4 shadow-sm"
          }
          title={badge.detail}
        >
          {compact ? (
            badge.label
          ) : (
            <>
              <span className="block text-sm font-bold text-anthracite">{badge.label}</span>
              <span className="mt-1 block text-xs text-anthracite/60">{badge.detail}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
