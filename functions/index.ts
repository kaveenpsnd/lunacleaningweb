// Cloudflare Pages Function for the bare domain `/` only. Deep links are never redirected.
// It runs in front of the static out/index.html, which stays as a fallback language chooser.
import { pickLocale } from "../src/lib/locale-choice";

export const onRequestGet = ({ request }: { request: Request }): Response => {
  const locale = pickLocale({
    cookie: request.headers.get("Cookie"),
    acceptLanguage: request.headers.get("Accept-Language"),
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
