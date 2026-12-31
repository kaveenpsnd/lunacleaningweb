// The public address of the site (client's domain, 2026-12-31), without www; www redirects here.
// Canonical links, hreflang, the sitemap and the structured data are all built from it.
// NEXT_PUBLIC_SITE_URL overrides it at build time.
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://lunasiivouspalvelu.fi").replace(/\/+$/, ""),
};
