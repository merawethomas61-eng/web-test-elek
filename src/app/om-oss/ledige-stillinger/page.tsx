import type { Metadata } from "next";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: pageCopy["om-oss/ledige-stillinger"].title,
  description: pageCopy["om-oss/ledige-stillinger"].intro,
};

export default function LedigeStillingerPage() {
  return <ContentArticle article={pageCopy["om-oss/ledige-stillinger"]} />;
}
