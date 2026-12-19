import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CompareProvider } from "../components/CompareProvider";
import { SiteChrome } from "../components/SiteChrome";
import { SITE_URL } from "../lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TechDB — Precision Mobile Intelligence & Specifications",
    template: "%s · TechDB",
  },
  description:
    "Curated specifications, core architecture, and head-to-head comparison of technical superiority for modern flagship smartphones.",
  openGraph: {
    type: "website",
    siteName: "TechDB",
    title: "TechDB — Precision Mobile Intelligence & Specifications",
    description:
      "Curated specifications, core architecture, and head-to-head comparison of technical superiority for modern flagship smartphones.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechDB — Precision Mobile Intelligence & Specifications",
    description:
      "Curated specifications, core architecture, and head-to-head comparison of technical superiority for modern flagship smartphones.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CompareProvider>
          <SiteChrome>{children}</SiteChrome>
        </CompareProvider>
      </body>
    </html>
  );
}
