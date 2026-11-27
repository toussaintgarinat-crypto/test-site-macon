import Link from "next/link";
import { SITE } from "@/config/site";

export default function CtaBand({
  title = `Un projet de ${SITE.projectNoun} ${SITE.areaPhrase} ?`,
}: {
  title?: string;
}) {
  return (
    <section className="bg-acier text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 text-sm text-white/80">
            Devis gratuit et sans engagement, réponse sous 48 h. Intervention dans un rayon de {SITE.zoneLabel}.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="rounded bg-white px-5 py-3 text-sm font-semibold text-acier hover:bg-sable"
            aria-label={`Appeler au ${SITE.phoneDisplay}`}
          >
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/devis"
            className="rounded bg-ocre px-5 py-3 text-sm font-semibold text-white hover:bg-ocre/90"
          >
            Estimer mon projet
          </Link>
        </div>
      </div>
    </section>
  );
}
