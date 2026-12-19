import type { Metadata } from "next";
import { fraunces, jakarta } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Luna kotisiivous · Luna Home Cleaning",
  robots: { index: false, follow: true },
};

// Root layout for the bare domain `/`. In production a Cloudflare Pages Function
// redirects `/` before this page is served; it stays as a plain fallback.
export default function ChooserLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fi" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
