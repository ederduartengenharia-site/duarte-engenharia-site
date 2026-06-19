import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://duartengenharia.net.br"),
  title: {
    default: "Duarte Engenharia | Engenharia com Visão Tecnológica",
    template: "%s | Duarte Engenharia",
  },
  description:
    "Engenharia com visão tecnológica. Segurança do Trabalho (PGR, LTCAT, PCMSO, Laudos), projetos técnicos, automação, dados, inteligência artificial e consultoria empresarial. Soluções integradas com responsabilidade técnica.",
  keywords: [
    "engenharia", "segurança do trabalho", "PGR", "LTCAT", "PCMSO", "laudos técnicos",
    "projetos técnicos", "consultoria empresarial", "automação de processos",
    "dashboards", "Power BI", "inteligência artificial", "Excel VBA",
    "Duarte Engenharia", "engenheiro de segurança", "CREA", "NR-01", "NR-07"
  ],
  authors: [{ name: "Duarte Engenharia — Eng. Eder Duarte" }],
  openGraph: {
    title: "Duarte Engenharia | Engenharia com Visão Tecnológica",
    description: "Engenharia · Segurança do Trabalho · Dados · Automação · IA · Consultoria",
    url: "https://duartengenharia.net.br",
    type: "website",
    locale: "pt_BR",
    siteName: "Duarte Engenharia",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duarte Engenharia | Engenharia com Visão Tecnológica",
    description: "Engenharia · Segurança do Trabalho · Dados · Automação · IA · Consultoria",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
