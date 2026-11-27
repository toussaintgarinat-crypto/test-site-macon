import JsonLd from "./JsonLd";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, title = "Questions fréquentes" }: { items: FaqItem[]; title?: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-4xl px-4 py-14">
      <JsonLd data={jsonLd} />
      <h2 id="faq-heading" className="text-2xl font-bold md:text-3xl">
        {title}
      </h2>
      <div className="mt-6 divide-y divide-anthracite/10 rounded-lg border border-anthracite/10 bg-white">
        {items.map((item) => (
          <div key={item.q} className="p-5">
            <h3 className="font-semibold text-acier">{item.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-anthracite/75">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
