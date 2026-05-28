import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arthur Fabrícyo — Desenvolvedor Full Stack",
  description:
    "Desenvolvedor full stack focado em React, Next.js, Node.js e integração de IA generativa em produto. Baseado em Teresina, PI.",
  authors: [{ name: "Arthur Fabrícyo" }],
  openGraph: {
    title: "Arthur Fabrícyo — Desenvolvedor Full Stack",
    description:
      "Web e mobile no ecossistema JavaScript/TypeScript, com foco em tracking, CRM e IA.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
