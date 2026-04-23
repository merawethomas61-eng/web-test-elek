import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

const slugs = [
  "belysning",
  "bytte-sikringsskap",
  "gulvvarme",
  "elbil-lader",
  "el-sjekk",
  "smartbolig-smarthus",
] as const;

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
  if (!slugs.includes(slug as Slug)) return { title: "Tjenester" };
  const key = `tjenester/${slug}` as keyof typeof pageCopy;
  const article = pageCopy[key];
  if (!article) return { title: "Tjenester" };
  return { title: article.title, description: article.intro };
}

export default async function TjenestePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!slugs.includes(slug as Slug)) notFound();
  const key = `tjenester/${slug}` as keyof typeof pageCopy;
  const article = pageCopy[key];
  if (!article) notFound();
  return <ContentArticle article={article} />;
}
