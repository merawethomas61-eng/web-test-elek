import type { Metadata } from "next";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: pageCopy["om-oss"].title,
  description: pageCopy["om-oss"].intro,
};

export default function OmOssPage() {
  return <ContentArticle article={pageCopy["om-oss"]} />;
}
