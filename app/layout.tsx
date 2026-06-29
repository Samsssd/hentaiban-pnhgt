import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: {
    default: "HentaiBan — Informer et prévenir les dangers du hentai",
    template: "%s · HentaiBan",
  },
  description:
    "Site d'information et de prévention sur les dangers du hentai : addiction, impact psychologique, contenu illégal. Articles, témoignages et ressources d'aide pour le grand public.",
  keywords: [
    "prévention hentai",
    "dangers du hentai",
    "addiction",
    "santé mentale",
    "ressources d'aide",
  ],
  openGraph: {
    title: "HentaiBan — Informer et prévenir les dangers du hentai",
    description:
      "Articles, témoignages et ressources d'aide pour s'informer et se sensibiliser aux risques liés au hentai.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
