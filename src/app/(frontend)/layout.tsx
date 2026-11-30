import type { Metadata } from "next";
import { DM_Sans, Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Same heading font as the WordPress site (Romie, from its theme).
const romie = localFont({
  variable: "--font-romie",
  src: [
    { path: "../../../public/fonts/Romie-Light.woff2", weight: "300", style: "normal" },
    { path: "../../../public/fonts/Romie-LightItalic.woff2", weight: "300", style: "italic" },
    { path: "../../../public/fonts/Romie-Italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
});

// WordPress menu font.
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Breathe Write | Wellness & Breathwork",
  description: "Just Breath. Return to yourself. Reconnect with your intuition. Awaken your creativity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${romie.variable} ${instrumentSans.variable} ${cormorantGaramond.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <Header />
        <main className="flex-1 mt-28">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
