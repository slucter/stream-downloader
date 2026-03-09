/**
 * Changelog & versioning — update array ini tiap rilis.
 * Format: semver (major.minor.patch). Tambah entri baru di awal array.
 */
export const currentVersion = "1.1.0";

export type ChangelogEntry = {
  version: string;
  date: string; // YYYY-MM-DD
  items: string[];
};

export const changelogEntries: ChangelogEntry[] = [
  {
    version: "1.1.0",
    date: "2025-03-09",
    items: [
      "Brand SX StreamHUB: judul web + tagline Stream Video Downloader, meta & SEO diperbarui.",
      "Logo SX: font Orbitron, gradient pink-merah (label style), kotak logo dengan shadow & border.",
      "Favicon & icon web: logo SX (gradient pink-merah) untuk tab dan Add to Home Screen.",
      "Aksen warna: tombol & link dari hijau ke gradient pink-merah (selaras dengan logo).",
      "Tema light: card, navbar, footer pakai glass style yang disesuaikan; inner shadow untuk light theme.",
      "Background: radial blur tambahan di kanan atas (aksen pink-merah).",
      "Navbar mobile: menu navigasi disembunyikan; burger button membuka/tutup menu (dropdown).",
    ],
  },
  {
    version: "1.0.0",
    date: "2025-03-09",
    items: [
      "Peluncuran awal: input URL stream, putar & unduh tanpa iklan.",
      "Dukungan Winvidplay/Vidoy (fetch embed + ip129jk).",
      "Fallback ekstraksi dengan simulasi klik (Playwright) dan opsi tempel URL manual.",
      "Navbar, Footer, halaman Terms, Privacy, Changelog, Donate, Support.",
      "Loading bar dan UI pemutar video yang diperbarui.",
    ],
  },
];
