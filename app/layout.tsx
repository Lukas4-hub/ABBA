import type { Metadata } from "next";
import { Manrope, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "AB_Arquitectos | Arquitectura, BIM y transformación digital",
    template: "%s | AB_Arquitectos",
  },
  description:
    "Estudio de arquitectura en Montevideo especializado en metodología BIM, coordinación de proyectos, gestión de obras y transformación digital para la industria AEC.",
  keywords: [
    "arquitectura",
    "BIM",
    "metodología BIM",
    "coordinación BIM",
    "Montevideo",
    "Uruguay",
    "Revit",
    "gestión de obras",
    "Scan to BIM",
    "ISO 19650",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "es_UY",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "AB_Arquitectos | Arquitectura, BIM y transformación digital",
    description:
      "Del diseño a la ejecución: integramos arquitectura, ingeniería y metodología BIM para crear proyectos más eficientes, colaborativos y sostenibles.",
    images: [
      {
        url: "/images/projects/edificio-usos-mixtos/cover.jpg",
        width: 1200,
        height: 630,
        alt: "AB_Arquitectos — Arquitectura y BIM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AB_Arquitectos | Arquitectura, BIM y transformación digital",
    description:
      "Arquitectura, coordinación BIM y transformación digital para la industria AEC en Uruguay.",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${manrope.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
