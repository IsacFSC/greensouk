import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display, Quicksand, Baloo_2 } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo2-var",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quicksand-var",
  display: "swap",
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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://greensouk.vercel.app/",
  ),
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
    images: [
      {
        url: "/brand/logo-greensouk.jpg",
        width: 1200,
        height: 630,
        alt: "GreenSouk — Mercado Natural",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/logo-greensouk.jpg"],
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
      className={`${inter.variable} ${playfair.variable} ${quicksand.variable} ${baloo2.variable}`}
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
