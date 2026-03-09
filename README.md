Aplikasi web untuk **stream dan download video** dari link stream (Doods, Lixstream, Videy, Winvidplay, Terabox, dll) **tanpa iklan** — tanpa redirect dan spam iklan saat klik play.

## Fitur

- **Home**: input satu link stream → Buka
- **Watch**: video diputar di player bersih (tanpa iklan) + tombol download
- **Tiga cara ambil video** (otomatis fallback):
  1. **Fetch + parse** — ambil HTML, cari URL video (termasuk embed Winvidplay)
  2. **Simulasi klik (browser)** — buka halaman stream di browser headless, klik area play, tangkap URL video (perlu Chromium, lihat bawah)
  3. **Manual** — jika keduanya gagal: buka link stream di tab baru, klik sampai video jalan, copy URL video dari DevTools → Network, tempel di form "Tempel URL video langsung"
- **SEO**: meta, keywords, sitemap, robots — mudah dikonfigurasi

### Menjalankan ekstraksi dengan simulasi klik (opsional)

Agar opsi "simulasi klik" berfungsi, pasang Chromium untuk Playwright sekali (perlu koneksi internet):

```bash
npx playwright install chromium
```

## Konfigurasi SEO (untuk deploy)

Edit `src/app/site-config.ts` atau set environment variables:

- `NEXT_PUBLIC_SITE_NAME` — judul situs
- `NEXT_PUBLIC_SITE_DESCRIPTION` — deskripsi
- `NEXT_PUBLIC_BASE_URL` — URL production (untuk sitemap/OG)

Contoh: copy `.env.example` ke `.env.local` dan isi nilai production.

Keyword yang sudah diset: Stream video downloader, Doods stream downloader, Lixstream downloader, Videy stream downloader, Terabox video stream downloader, Winvidplay downloader, dll.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
