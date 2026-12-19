import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

// next/font downloads both fonts at build time and serves them from our own domain,
// so visitors' browsers never contact Google. Latin + Latin Extended cover ä, ö and å.
export const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

export const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});
