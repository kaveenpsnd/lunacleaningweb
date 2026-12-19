import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { routes } from "@/i18n/routes";

// Built once into out/sitemap.xml by the static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).flatMap((paths) =>
    (["fi", "en"] as const).map((locale) => ({
      url: `${site.url}${paths[locale]}`,
      alternates: {
        languages: { fi: `${site.url}${paths.fi}`, en: `${site.url}${paths.en}` },
      },
    })),
  );
}
