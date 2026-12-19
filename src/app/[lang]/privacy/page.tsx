import type { Metadata } from "next";
import { PrivacyPage } from "@/components/pages/PrivacyPage";
import { getDictionary } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/lib/seo/metadata";

// This address exists in one language only; the other language has its own slug.
export function generateStaticParams() {
  return [{ lang: "en" }];
}

const t = getDictionary("en");

export const metadata: Metadata = pageMetadata("en", "privacy", {
  title: `${t.privacy.title} · ${t.meta.siteName}`,
  description: t.privacy.description,
  siteName: t.meta.siteName,
});

export default function Page() {
  return <PrivacyPage locale="en" t={t} />;
}
