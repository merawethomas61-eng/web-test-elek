import type { Metadata } from "next";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: pageCopy["om-oss/ansatte"].title,
  description: pageCopy["om-oss/ansatte"].intro,
};

export default function AnsattePage() {
  return <ContentArticle article={pageCopy["om-oss/ansatte"]} />;
}
