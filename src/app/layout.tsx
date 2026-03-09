import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans, Orbitron } from "next/font/google";
import "./globals.css";
import { siteConfig } from "./site-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdBanner from "@/components/AdBanner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LocaleProvider } from "@/contexts/LocaleContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const orbitron = Orbitron({
  variable: "--font-logo-sx",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.name} – ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.baseUrl }],
  creator: siteConfig.name,
  openGraph: {
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    siteName: siteConfig.openGraph.siteName ?? siteConfig.name,
    type: "website" as const,
    locale: siteConfig.openGraph.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  robots: siteConfig.robots,
  alternates: {
    canonical: siteConfig.baseUrl,
  },
  category: "technology",
  icons: {
    icon: { url: "/icon.svg", type: "image/svg+xml" },
    apple: { url: "/icon.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${plusJakarta.variable} ${orbitron.variable} page-bg flex min-h-screen flex-col antialiased`} style={{ backgroundColor: "var(--page-bg)", color: "var(--text-primary)" }}>
        <ThemeProvider>
          <LocaleProvider>
            <Navbar />
            <main className="flex-1">
              <div className="mx-auto max-w-6xl px-4">
                <AdBanner slot="top" />
              </div>
              {children}
              <div className="mx-auto max-w-6xl px-4">
                <AdBanner slot="bottom" />
              </div>
            </main>
            <Footer />
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
