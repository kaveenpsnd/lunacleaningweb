// Cloudflare Pages Function for the bare domain `/` only. Deep links are never redirected.
// It runs in front of the static out/index.html, which stays as a fallback language chooser.
import { pickLocale } from "../src/lib/locale-choice";

// Cloudflare adds `cf` to every request; its country is looked up from the visitor's IP address.
type CloudflareRequest = Request & { cf?: { country?: string } };

export const onRequestGet = ({ request }: { request: CloudflareRequest }): Response => {
  const locale = pickLocale({
    cookie: request.headers.get("Cookie"),
    acceptLanguage: request.headers.get("Accept-Language"),
    country: request.cf?.country ?? null,
  });
  const target = new URL(`/${locale}/`, request.url);
  target.search = new URL(request.url).search;
  return new Response(null, {
    status: 302,
    headers: {
      Location: target.toString(),
      "Cache-Control": "private, no-store",
      Vary: "Accept-Language, Cookie",
    },
  });
};
