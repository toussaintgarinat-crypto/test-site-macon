import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ExpertisePage, { expertiseMetadata } from "@/components/ExpertisePage";
import { EXPERTISE_PAGES } from "@/config/expertises";

export const dynamicParams = false;

export function generateStaticParams() {
  return EXPERTISE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const content = EXPERTISE_PAGES.find((p) => p.slug === slug);
  return content ? expertiseMetadata(content) : {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const content = EXPERTISE_PAGES.find((p) => p.slug === slug);
  if (!content) notFound();
  return <ExpertisePage content={content} />;
}
