import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo/metadata";

// This address exists in one language only; the other language has its own slug.
export function generateStaticParams() {
  return [{ lang: "fi" }];
}

const t = getDictionary("fi");

export const metadata: Metadata = pageMetadata("fi", "privacy", {
  title: `${t.privacy.title} · ${t.meta.siteName}`,
  description: t.privacy.description,
  siteName: t.meta.siteName,
});

export default function Page() {
  return <PrivacyPage locale="fi" t={t} />;
}
