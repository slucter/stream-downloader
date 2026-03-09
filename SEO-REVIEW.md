# Review SEO – SX StreamHUB

## Sudah mantap

### Meta & judul
- **Title:** Default "SX StreamHUB – Stream Video Downloader" + template `%s | SX StreamHUB` untuk subhalaman.
- **Description:** Satu paragraf jelas (brand + manfaat + sumber stream).
- **Keywords:** Frasa relevan (Stream Video Downloader, Doods, Lixstream, Winvidplay, Terabox, dll.).
- **metadataBase:** Dipakai untuk URL absolut (OG, canonical, sitemap).
- **applicationName, authors, creator:** Terisi untuk identitas situs.

### Open Graph & Twitter
- **OG:** title, description, url, siteName, type, locale (id_ID).
- **Twitter:** card summary_large_image, title, description.
- **Canonical:** alternates.canonical ke base URL.

### Crawling & indeks
- **robots.txt:** Allow semua, sitemap mengarah ke `/sitemap.xml`.
- **sitemap.xml:** Ada; setelah perbaikan mencakup home, watch, changelog, terms, privacy, donate, support.
- **robots meta:** index: true, follow: true.

### Konten & struktur
- **H1:** Home pakai tagline (Stream Video Downloader), subhalaman pakai judul halaman (Changelog, Support, dll.).
- **H2:** Dipakai untuk section (Cara menambahkan ke Home Screen, Cara menggunakan, Tentang, section Terms/Privacy).
- **Semantic:** `<header>`, `<main>`, `<footer>`, `<nav>` (di komponen).

### Halaman penting
- Terms, Privacy, Changelog, Donate, Support punya **metadata** (title + description) lewat layout.
- Icons: favicon/apple icon (logo SX) terpasang.

---

## Yang perlu diperhatikan / opsional

### 1. Production: set base URL
- **NEXT_PUBLIC_BASE_URL** harus di-set ke domain asli (mis. `https://sxstreamhub.com`).
- Tanpa ini, OG, canonical, dan sitemap pakai default `https://yoursite.com`.

### 2. Gambar OG (opsional)
- Belum ada **og:image** / **twitter:image**.
- Mesin pencari/sosial bisa pakai fallback atau tidak menampilkan gambar.
- **Saran:** Tambah gambar 1200×630 (logo + tagline) dan set di `layout.tsx`:
  ```ts
  openGraph: { images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { images: ["/og.png"] }
  ```

### 3. Halaman watch
- Title halaman watch di-set lewat **client** (`document.title` saat video berhasil).
- Untuk SEO, **metadata di layout `/watch`** sudah ditambahkan (title "Putar Video", description) agar title/description dasar ada di HTML awal, tanpa bergantung hanya ke client.

### 4. Multi-bahasa (i18n)
- Bahasa dipilih di client (cookie/locale).
- **hreflang** belum ada; untuk SEO multi-bahasa idealnya ada alternates per locale (biasanya butuh URL per bahasa, mis. `/en`, `/id`). Saat ini satu URL dengan satu bahasa per visit, jadi tidak kritis.

### 5. Structured data (opsional)
- Belum ada **JSON-LD** (Organization, WebSite, BreadcrumbList).
- Bisa ditambah nanti untuk rich results di Google (mis. sitelinks, knowledge panel).

---

## Kesimpulan

**Untuk SEO, proyek ini sudah mantap** dalam hal:
- Judul, deskripsi, kata kunci, dan identitas situs.
- OG & Twitter card.
- Canonical, robots, sitemap.
- Struktur heading (H1/H2) dan halaman penting punya metadata.

**Langkah wajib sebelum production:** set **NEXT_PUBLIC_BASE_URL** ke domain nyata.

**Langkah opsional:** tambah og:image, pertimbangkan JSON-LD dan (jika mau target multi-bahasa kuat) skema hreflang/alternate URL.
