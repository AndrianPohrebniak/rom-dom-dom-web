import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { privacyDocument } from "@/constants/legal";

export const metadata: Metadata = {
  title: "Політика конфіденційності — ROMDOMDOM",
  description: privacyDocument.summary,
};

export default function PrivacyPage() {
  return <LegalPage document={privacyDocument} />;
}
