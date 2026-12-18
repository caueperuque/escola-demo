import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { school } from "@/data/school";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = `${school.name} · ${school.kind} em ${school.city}`;
const description =
  "Educação infantil e fundamental I com o método Montessori. Turmas pequenas, ambientes preparados e período integral. Agende uma visita.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { type: "website", locale: "pt_BR", siteName: school.name, title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1713" },
  ],
};

const brandVars = {
  "--brand-light": school.brand.light,
  "--brand-dark": school.brand.dark,
  "--brand-on-light": school.brand.onLight,
  "--brand-on-dark": school.brand.onDark,
} as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o next-themes aplica a classe do tema antes da hidratação.
    <html lang="pt-BR" style={brandVars} suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
