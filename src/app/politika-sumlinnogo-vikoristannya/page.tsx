import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { fairUseDocument } from "@/constants/legal";

export const metadata: Metadata = {
  title: "Політика сумлінного використання — ROMDOMDOM",
  description: fairUseDocument.summary,
};

export default function FairUsePage() {
  return <LegalPage document={fairUseDocument} />;
}
