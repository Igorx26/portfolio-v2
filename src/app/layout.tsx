import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://igorms-old.vercel.app"),
  title: {
    default: "Igor Martins Silva — Engenharia de Software & Dados",
    template: "%s — Igor Martins Silva",
  },
  description:
    "Portfólio de Igor Martins Silva. Desenvolvimento de software Full-Stack (Next.js, Node.js, TypeScript, Java) e análise de dados (Power BI e SQL Server).",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Igor Martins Silva",
    title: "Igor Martins Silva — Engenharia de Software & Dados",
    description:
      "Projetos selecionados, trajetória profissional e competências em desenvolvimento de software e análise de dados.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col antialiased">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
