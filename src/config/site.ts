// The public address of the site. PLACEHOLDER until the client's domain is known: change it
// here (or set NEXT_PUBLIC_SITE_URL at build time) before launch. Canonical links, hreflang,
// the sitemap and the structured data are all built from it.
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.luna-siivous.fi").replace(/\/+$/, ""),
  placeholder: !process.env.NEXT_PUBLIC_SITE_URL,
};
