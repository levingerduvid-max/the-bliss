import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thebliss.com"),
  title: {
    default: "The Bliss | Albuquerque's Creative Community Center",
    template: "%s | The Bliss",
  },
  description:
    "The Bliss is Albuquerque's premier creative community center — basketball, music, art, dance, fitness, and mental health resources under one roof.",
  keywords: [
    "The Bliss",
    "Albuquerque community center",
    "The Bliss Podcast",
    "basketball Albuquerque",
    "music studio Albuquerque",
    "youth programs Albuquerque",
  ],
  openGraph: {
    title: "The Bliss | Albuquerque's Creative Community Center",
    description:
      "Learn, compete, create, work out, perform, and connect at Albuquerque's premier creative community center.",
    url: "https://www.thebliss.com",
    siteName: "The Bliss",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
