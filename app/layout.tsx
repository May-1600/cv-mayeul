import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mayeul de Charentenay — Data Product Owner IA",
  description:
    "Data PO IA chez Orange · Évaluation GenAI et déploiement métier · ESSEC Global BBA. Disponible en CDI à Paris dès le 2 janvier 2027.",
  openGraph: {
    title: "Mayeul de Charentenay — Product Owner IA",
    description:
      "Data Product Owner IA en alternance chez Orange, implémentation IA en indépendant. Disponible en CDI à Paris dès le 2 janvier 2027.",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/photo-mayeul.jpg", width: 400, height: 400, alt: "Mayeul de Charentenay" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayeul de Charentenay — Product Owner IA",
    description:
      "Data PO IA chez Orange · Disponible en CDI à Paris dès le 2 janvier 2027.",
    images: ["/photo-mayeul.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.className} antialiased`}>
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
