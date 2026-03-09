/**
 * Konfigurasi SEO & situs - mudah diubah untuk deploy.
 * Bisa override lewat env: NEXT_PUBLIC_SITE_NAME, NEXT_PUBLIC_SITE_DESCRIPTION, dll.
 */
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "SX StreamHUB",
  /** Tagline sekaligus frasa SEO (judul web = name, tagline = ini) */
  tagline: process.env.NEXT_PUBLIC_SITE_TAGLINE || "Stream Video Downloader",
  shortName: process.env.NEXT_PUBLIC_SITE_SHORT_NAME || "SX StreamHUB",
  description:
    process.env.NEXT_PUBLIC_SITE_DESCRIPTION ||
    "SX StreamHUB – Stream Video Downloader. Nonton dan download stream video tanpa iklan dari Doods, Lixstream, Videy, Winvidplay, Terabox dan penyedia stream lainnya. Tanpa redirect iklan, tanpa spam.",
  baseUrl: process.env.NEXT_PUBLIC_BASE_URL || "https://yoursite.com",
  keywords: [
    "Stream Video Downloader",
    "stream video downloader",
    "SX StreamHUB",
    "StreamHUB",
    "download video stream tanpa iklan",
    "Doods stream downloader",
    "Lixstream downloader",
    "Videy stream downloader",
    "Terabox video stream downloader",
    "Winvidplay downloader",
    "stream video tanpa redirect",
    "free stream downloader",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SX StreamHUB",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};
