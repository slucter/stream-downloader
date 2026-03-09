import { NextRequest, NextResponse } from "next/server";

const VIDEO_EXT = /\.(mp4|m3u8|webm|mkv)(\?[^"'\s]*)?/i;
const URL_IN_STRING = /https?:\/\/[^\s"'\\)]+\.(mp4|m3u8|webm|mkv)(\?[^"'\s]*)?/gi;
const JW_SOURCES = /sources?\s*:\s*(\[[\s\S]*?\]|{[[\s\S]*?})/i;
const FILE_SRC = /(?:file|src|source|url)\s*[:=]\s*["'](https?:\/\/[^"']+)["']/gi;
const QUOTED_URL = /["'](https?:\/\/[^"']+\.(?:mp4|m3u8|webm|mkv)[^"']*)["']/gi;

function extractVideoUrls(html: string, baseUrl: string): string[] {
  const found = new Set<string>();

  // 1. Direct URLs in HTML/JS
  let m: RegExpExecArray | null;
  const regexes = [URL_IN_STRING, QUOTED_URL];
  for (const re of regexes) {
    re.lastIndex = 0;
    while ((m = re.exec(html)) !== null) {
      const raw = m[1] && m[1].startsWith("http") ? m[1] : m[0];
      const url = raw.replace(/^["']|["']$/g, "").trim();
      if (url.includes("http") && VIDEO_EXT.test(url)) found.add(url);
    }
  }

  // 2. file: or src: "https://..."
  FILE_SRC.lastIndex = 0;
  while ((m = FILE_SRC.exec(html)) !== null) {
    const url = m[1].trim();
    if (url && (url.includes(".mp4") || url.includes(".m3u8") || url.includes(".webm"))) found.add(url);
  }

  // 3. Any https URL that looks like video (path contains common CDN or video keywords)
  const anyVideoUrl = /https?:\/\/[^\s"'\\)]+(?:mp4|m3u8|video|stream|cdn|\.ts)[^\s"'\\)]*/gi;
  anyVideoUrl.lastIndex = 0;
  while ((m = anyVideoUrl.exec(html)) !== null) {
    const url = m[0].replace(/["'\s].*$/, "").trim();
    if (url.length < 500) found.add(url);
  }

  // 4. Bare filename like 148497.mp4 (e.g. winvidplay) — resolve to same origin or common CDN
  const bareFile = /["']?(\d+\.(?:mp4|m3u8|webm))["']?/g;
  bareFile.lastIndex = 0;
  while ((m = bareFile.exec(html)) !== null) {
    const file = m[1];
    try {
      const base = new URL(baseUrl);
      const candidates = [
        new URL(`/e/${file}`, base.origin).href,
        new URL(`/files/${file}`, base.origin).href,
        new URL(file, base.origin).href,
      ];
      candidates.forEach((u) => found.add(u));
    } catch {
      /* ignore */
    }
  }

  // Resolve relative URLs
  try {
    const base = new URL(baseUrl);
    return Array.from(found).map((u) => {
      try {
        return new URL(u, base).href;
      } catch {
        return u;
      }
    });
  } catch {
    return Array.from(found);
  }
}

function pickBestVideoUrl(urls: string[]): string | null {
  // Prefer mp4 then m3u8
  const mp4 = urls.find((u) => /\.mp4(\?|$)/i.test(u));
  if (mp4) return mp4;
  const m3u8 = urls.find((u) => /\.m3u8(\?|$)/i.test(u));
  if (m3u8) return m3u8;
  return urls[0] || null;
}

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

/** Ambil URL video dari HTML embed (tag source atau video src) */
function parseVideoFromHtml(html: string): string | null {
  const sourceMatch = html.match(/<source\s+[^>]*src\s*=\s*["']([^"']+)["']/i)
    || html.match(/<video[^>]+src\s*=\s*["']([^"']+)["']/i);
  if (sourceMatch) return sourceMatch[1].trim();
  const anySrc = html.match(/src\s*=\s*["'](https?:\/\/[^"']+)["']/gi);
  if (anySrc) {
    for (const s of anySrc) {
      const url = s.replace(/^src\s*=\s*["']|["']$/g, "").trim();
      if (/\.(mp4|m3u8|webm)/i.test(url) || url.includes("video") || url.includes("googlevideo")) return url;
    }
  }
  return null;
}

/** Deteksi URL TikTok (vt.tiktok.com, www.tiktok.com, tiktok.com) */
function isTikTokHost(host: string): boolean {
  const h = host.toLowerCase();
  return h === "tiktok.com" || h === "www.tiktok.com" || h === "vt.tiktok.com";
}

/** Ekstrak URL video dari HTML TikTok (SIGI_STATE, __UNIVERSAL_DATA_FOR_REHYDRATION__, atau regex playAddr/downloadAddr). */
function tryTikTokVideo(html: string): string | null {
  // 1. SIGI_STATE — script id="SIGI_STATE" type="application/json"
  const sigiMatch = html.match(/<script[^>]+id=["']SIGI_STATE["'][^>]*type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/i)
    || html.match(/<script[^>]*type=["']application\/json["'][^>]*id=["']SIGI_STATE["'][^>]*>([\s\S]*?)<\/script>/i);
  if (sigiMatch) {
    try {
      const raw = sigiMatch[1].replace(/\\\\"/g, '"').trim();
      const data = JSON.parse(raw) as Record<string, unknown>;
      const url = findPlayOrDownloadAddr(data);
      if (url) return url;
    } catch {
      /* ignore parse error */
    }
  }

  // 2. __UNIVERSAL_DATA_FOR_REHYDRATION__ (assign ke variabel)
  const rehydrateMatch = html.match(/__UNIVERSAL_DATA_FOR_REHYDRATION__\s*=\s*({[\s\S]*?});\s*(?:<\/script>|$)/);
  if (rehydrateMatch) {
    try {
      const data = JSON.parse(rehydrateMatch[1]) as Record<string, unknown>;
      const url = findPlayOrDownloadAddr(data);
      if (url) return url;
    } catch {
      /* ignore */
    }
  }

  // 3. Regex fallback: "playAddr":"..." atau "downloadAddr":"..." (escaped atau plain)
  const patterns = [
    /"playAddr"\s*:\s*"((https?:\\?\/\\?\/[^"\\]+))"/,
    /"downloadAddr"\s*:\s*"((https?:\\?\/\\?\/[^"\\]+))"/,
    /"playAddr"\s*:\s*"(https:\/\/[^"]+)"/,
    /"downloadAddr"\s*:\s*"(https:\/\/[^"]+)"/,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) {
      let u = m[1].replace(/\\\//g, "/").replace(/\\"/g, '"').trim();
      if (u.startsWith("http") && u.length < 800) return u;
    }
  }

  return null;
}

function findPlayOrDownloadAddr(obj: unknown): string | null {
  if (obj === null || typeof obj !== "object") return null;
  const o = obj as Record<string, unknown>;
  if (typeof o.playAddr === "string" && o.playAddr.startsWith("http")) return o.playAddr;
  if (typeof o.downloadAddr === "string" && o.downloadAddr.startsWith("http")) return o.downloadAddr;
  for (const v of Object.values(o)) {
    const found = findPlayOrDownloadAddr(v);
    if (found) return found;
  }
  return null;
}

/** Fallback: ambil URL unduhan TikTok lewat API publik (tanpa watermark). */
async function tryTikTokExternalApi(tiktokUrl: string): Promise<string | null> {
  const apiUrl = `https://tdownv4.sl-bjs.workers.dev/?down=${encodeURIComponent(tiktokUrl)}`;
  try {
    const res = await fetch(apiUrl, {
      method: "GET",
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { download_url?: string };
    const url = typeof data?.download_url === "string" && data.download_url.startsWith("http") ? data.download_url : null;
    return url;
  } catch {
    return null;
  }
}

/** Winvidplay/Vidoy: video ada di embed.php. Coba dari main page id, atau dari iframe page fullURL. */
async function tryWinvidplayEmbed(
  pageUrl: string,
  html: string,
  pageOrigin: string
): Promise<string | null> {
  const origin = pageOrigin.replace(/\/$/, "");
  const headers = { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", Referer: origin + "/" };

  let embedUrl: string | null = null;

  const fullUrlMatch = html.match(/fullURL\s*=\s*["'](https?:\/\/[^"']+embed\.php[^"']*)["']/i);
  if (fullUrlMatch) embedUrl = fullUrlMatch[1];

  if (!embedUrl) {
    const idMatch = html.match(/(?:var\s+id|id\s*=\s*)["']([a-zA-Z0-9_-]+)["']/i)
      || pageUrl.match(/\/e\/([a-zA-Z0-9_-]+)/);
    const id = idMatch ? idMatch[1] : null;
    if (id) embedUrl = `${origin}/embed.php?bucket=temporary&id=${id}`;
  }

  if (embedUrl) {
    const embedRes = await fetch(embedUrl, { method: "GET", headers: { ...headers }, redirect: "follow", cache: "no-store" });
    if (embedRes.ok) {
      const embedHtml = await embedRes.text();
      const video = parseVideoFromHtml(embedHtml);
      if (video) return video;
    }
  }

  const iframeIdMatch = html.match(/iframeId\s*=\s*["']([a-f0-9]+)["']/i);
  const iframeId = iframeIdMatch ? iframeIdMatch[1] : null;
  if (iframeId) {
    const ipRes = await fetch(`${origin}/ip129jk?id=${iframeId}`, { method: "GET", headers: { ...headers }, redirect: "follow", cache: "no-store" });
    if (ipRes.ok) {
      const ipHtml = await ipRes.text();
      const fullUrl = ipHtml.match(/fullURL\s*=\s*["'](https?:\/\/[^"']+)["']/i)?.[1];
      if (fullUrl) {
        const embedRes2 = await fetch(fullUrl, { method: "GET", headers: { ...headers, Referer: origin + "/" }, redirect: "follow", cache: "no-store" });
        if (embedRes2.ok) {
          const embedHtml2 = await embedRes2.text();
          const video2 = parseVideoFromHtml(embedHtml2);
          if (video2) return video2;
        }
      }
    }
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const targetUrl = typeof body?.url === "string" ? body.url.trim() : "";
    if (!targetUrl) {
      return NextResponse.json({ success: false, error: "URL tidak valid" }, { status: 400 });
    }

    let parsed: URL;
    try {
      parsed = new URL(targetUrl);
    } catch {
      return NextResponse.json({ success: false, error: "Format URL tidak valid" }, { status: 400 });
    }

    const res = await fetch(targetUrl, {
      method: "GET",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Gagal fetch halaman: ${res.status}` },
        { status: 502 }
      );
    }

    const html = await res.text();
    const baseUrl = res.url || targetUrl;
    const pageOrigin = new URL(res.url || targetUrl).origin;
    const host = parsed.hostname.toLowerCase();

    let videoUrl: string | null = null;
    let originForResponse = pageOrigin;

    if (isTikTokHost(host)) {
      originForResponse = "https://www.tiktok.com";
      videoUrl = tryTikTokVideo(html);
      if (!videoUrl) videoUrl = await tryTikTokExternalApi(res.url || targetUrl);
    }

    if (!videoUrl && (host.includes("winvidplay") || host.includes("vidoy.com"))) {
      videoUrl = await tryWinvidplayEmbed(targetUrl, html, pageOrigin);
    }

    let fallbackUrls: string[] = [];
    if (!videoUrl) {
      fallbackUrls = extractVideoUrls(html, baseUrl);
      videoUrl = pickBestVideoUrl(fallbackUrls);
    }

    if (!videoUrl) {
      return NextResponse.json(
        {
          success: false,
          error: "URL video tidak ditemukan. Gunakan opsi manual: buka link stream, klik sampai video jalan, copy URL video dari DevTools (F12 → Network → mp4/m3u8).",
          debug: fallbackUrls.length ? fallbackUrls.slice(0, 3) : undefined,
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, videoUrl, pageOrigin: originForResponse });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
