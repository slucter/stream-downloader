# Docker – SX StreamHUB

## Build & jalankan

```bash
docker compose up --build
```

Aplikasi berjalan di **http://localhost:3000**.

## Perintah lain

- **Background:** `docker compose up -d --build`
- **Stop:** `docker compose down`
- **Log:** `docker compose logs -f web`

## Environment (opsional)

Buat file `.env` di root project (atau export variabel) untuk production:

```env
NEXT_PUBLIC_BASE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME=SX StreamHUB
NEXT_PUBLIC_SITE_TAGLINE=Stream Video Downloader
```

Lalu jalankan:

```bash
docker compose up --build
```

Compose akan memakai nilai dari `.env` untuk variabel di `docker-compose.yml`.
