import type { Metadata } from "next";
import { Karla, Playfair_Display, Pinyon_Script } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const pinyon = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joe's Artisan Sourdough | by Douglas Guimaraes",
  description: "Reference-grade sourdough by Douglas Guimaraes. Honoring the legacy of Joe Guimaraes. Four essentials: mother culture, organic flour, water, salt.",
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/images/Puro_Pan_Logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/images/Puro_Pan_Logo.png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${karla.variable} ${playfair.variable} ${pinyon.variable}`}>
        <JsonLd />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
