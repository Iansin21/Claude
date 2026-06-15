import type { Metadata, Viewport } from "next";
import { Inter, Anton } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import { siteConfig } from "@/data/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "PowerGoms | Gomitas Energeticas Masticables",
    template: "%s | PowerGoms",
  },
  description:
    "PowerGoms son gomitas energeticas con cafeina microencapsulada. Energia portatil, practica y divertida para estudiantes, profesionistas y personas en movimiento.",
  keywords: [
    "PowerGoms",
    "gomitas energeticas",
    "cafeina",
    "energia masticable",
    "gomitas con cafeina",
    "bebida energetica alternativa",
    "energia portatil Mexico",
  ],
  authors: [{ name: "PowerGoms" }],
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: siteConfig.siteUrl,
    siteName: "PowerGoms",
    title: "PowerGoms | Gomitas Energeticas Masticables",
    description:
      "Energia portatil con cafeina microencapsulada. La energia no se toma, se mastica.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "PowerGoms - Gomitas energeticas masticables",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PowerGoms | Gomitas Energeticas Masticables",
    description:
      "Energia portatil con cafeina microencapsulada. La energia no se toma, se mastica.",
    images: ["/images/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f36700",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${anton.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          <Navbar />
          <main id="contenido">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
