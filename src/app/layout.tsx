import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display, Quicksand } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "700"], // O '700' seria o ideal para simular o peso da logo
  variable: "--font-quicksand",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GreenSouk — Mercado Natural | Produtos Orgânicos e Naturais",
    template: "%s | GreenSouk Mercado Natural",
  },
  description:
    "Descubra o melhor em produtos naturais, orgânicos e saudáveis. Suplementos, chás, grãos, pães integrais e temperos com qualidade premium e preços acessíveis em Campo Grande – MS.",
  keywords: [
    "mercado natural",
    "produtos orgânicos",
    "suplementos naturais",
    "chá natural",
    "granel",
    "pão integral",
    "pão árabe",
    "temperos naturais",
    "Campo Grande",
    "GreenSouk",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "GreenSouk Mercado Natural",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} ${quicksand.variable}`}
    >
      <body className="bg-brand-bg font-sans text-gray-800 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
