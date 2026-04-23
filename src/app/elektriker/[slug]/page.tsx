import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

const slugs = ["oslo", "baerum", "asker"] as const;

type Slug = (typeof slugs)[number];

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!slugs.includes(slug as Slug)) return { title: "Elektriker" };
  const key = `elektriker/${slug}` as keyof typeof pageCopy;
  const article = pageCopy[key];
  if (!article) return { title: "Elektriker" };
  return { title: article.title, description: article.intro };
}

export default async function ElektrikerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slugs.includes(slug as Slug)) notFound();
  const key = `elektriker/${slug}` as keyof typeof pageCopy;
  const article = pageCopy[key];
  if (!article) notFound();
  return <ContentArticle article={article} />;
}
