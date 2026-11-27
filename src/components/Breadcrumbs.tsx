import Link from "next/link";
import JsonLd from "./JsonLd";

export default function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://demo.pages.dev${item.href}` } : {}),
    })),
  };

  return (
    <nav aria-label="Fil d’Ariane" className="mx-auto max-w-6xl px-4 pt-6">
      <JsonLd data={jsonLd} />
      <ol className="flex flex-wrap items-center gap-1 text-xs text-anthracite/60">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-ocre">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-anthracite">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
