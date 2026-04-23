import type { Metadata } from "next";
import { ContentArticle } from "@/components/ContentArticle";
import { pageCopy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Referanser",
  description: "Utvalgte oppdrag og referanser fra Oslo Vest Elektro AS.",
};

export default function ReferanserPage() {
  return <ContentArticle article={pageCopy.referanser} />;
}
