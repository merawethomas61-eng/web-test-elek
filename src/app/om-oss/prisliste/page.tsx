import type { Metadata } from "next";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: pageCopy["om-oss/prisliste"].title,
  description: pageCopy["om-oss/prisliste"].intro,
};

export default function PrislistePage() {
  return <ContentArticle article={pageCopy["om-oss/prisliste"]} />;
}
