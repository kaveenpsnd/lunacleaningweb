import type { Metadata } from "next";
import "./globals.css";

// Temporary placeholder layout so the CI/CD pipeline has something to build.
// Replaced when the real website is built.
export const metadata: Metadata = {
  title: "Luna-siivouspalvelu",
  description: "Luotettavaa ja laadukasta kotisiivousta.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fi">
      <body>{children}</body>
    </html>
  );
}
