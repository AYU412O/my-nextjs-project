import type { Metadata } from "next";
import { Inter, Playfair_Display, Tiro_Devanagari_Hindi, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const devanagari = Tiro_Devanagari_Hindi({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  weight: ["400"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "अमृतांग आयुर्वेद | Amrutang Ayurved — Nature's Wisdom, Pure Life Energy",
  description:
    "Amrutang Ayurved — authentic Ayurvedic nutraceuticals crafted with nature's wisdom. Premium herbal supplements for immunity, vitality, and holistic wellness. Pure, potent, scientifically crafted.",
  keywords: [
    "Ayurveda", "Amrutang", "अमृतांग आयुर्वेद", "Ayurvedic supplements",
    "nutraceuticals", "ashwagandha", "turmeric", "tulsi", "immunity",
    "wellness", "holistic health", "herbal", "organic",
  ],
  authors: [{ name: "Amrutang Ayurved" }],
  openGraph: {
    title: "Amrutang Ayurved — Nature's Wisdom, Pure Life Energy",
    description: "Premium Ayurvedic nutraceuticals for immunity, vitality & holistic wellness.",
    siteName: "Amrutang Ayurved",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amrutang Ayurved",
    description: "Premium Ayurvedic nutraceuticals for holistic wellness.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${devanagari.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <SonnerToaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
