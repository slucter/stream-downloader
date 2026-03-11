import { NextRequest, NextResponse } from "next/server";

/**
 * Ekstraksi URL video dengan simulasi klik di halaman stream (browser headless).
 * Memerlukan: npx playwright install chromium
 */
export const maxDuration = 60;
export const dynamic = "force-dynamic";

const SELECTORS_TO_CLICK = [
  ".video-link",
  "[class*='video-link']",
  ".plyr__control--overlaid",
  "[class*='play']",
  "button[class*='play']",
  "[data-plyr='play']",
  ".vv-player",
  "#player",
  "video",
];

function isVideoUrl(url: string): boolean {
  try {
    const u = url.toLowerCase();
    if (u.includes(".mp4") || u.includes(".m3u8") || u.includes(".webm")) return true;
    if (u.includes("video") && (u.includes("googlevideo") || u.includes("akamai") || u.includes("cloudfront") || u.includes("tiktok"))) return true;
    if (u.includes("tiktok") && (u.includes("video") || u.includes("play") || u.includes("cdn"))) return true;
    if (u.includes("tiktokcdn") || u.includes("tiktokcdn-us") || (u.includes("akamaized") && u.includes("tiktok"))) return true;
    if (u.includes("/video/tos/") || (u.includes("tiktok") && u.includes("tos/"))) return true;
    return false;
  } catch {
    return false;
  }
}

function isTikTokUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return host === "tiktok.com" || host === "www.tiktok.com" || host === "vt.tiktok.com";
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  let browser: Awaited<ReturnType<typeof import("playwright").chromium.launch>> | null = null;

  try {
    const body = await request.json();
    const targetUrl = typeof body?.url === "string" ? body.url.trim() : "";
    if (!targetUrl) {
      return NextResponse.json({ success: false, error: "URL tidak valid" }, { status: 400 });
    }

    const { chromium } = await import("playwright");
    const videoUrls: string[] = [];

    browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    });

    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: true,
    });

    context.route("**/*", (route) => {
      const url = route.request().url();
      if (isVideoUrl(url)) videoUrls.push(url);
      route.continue();
    });

    const page = await context.newPage();
    const isTikTok = isTikTokUrl(targetUrl);

    if (isTikTok) {
      await page.goto(targetUrl, { waitUntil: "networkidle", timeout: 35000 });
      await page.waitForTimeout(4000);
    } else {
      await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 25000 });
    }

    for (const selector of SELECTORS_TO_CLICK) {
      try {
        const el = await page.$(selector);
        if (el) {
          await el.click({ timeout: 2000 }).catch(() => {});
          await page.waitForTimeout(800);
        }
      } catch {
        /* ignore */
      }
    }

    await page.waitForTimeout(isTikTok ? 4000 : 2000);

    const iframes = await page.frames();
    for (const frame of iframes) {
      try {
        const src = await frame.evaluate(() => {
          const v = document.querySelector("video") as HTMLVideoElement | null;
          if (v?.src) return v.src;
          const s = document.querySelector("source") as HTMLSourceElement | null;
          if (s?.src) return s.src;
          return null;
        });
        if (src && isVideoUrl(src)) videoUrls.push(src);
      } catch {
        /* ignore */
      }
    }

    const mainSrc = await page.evaluate(() => {
      const v = document.querySelector("video") as HTMLVideoElement | null;
      if (v?.src) return v.src;
      const s = document.querySelector("source[src]") as HTMLSourceElement | null;
      if (s?.src) return s.src;
      return null;
    });
    if (mainSrc && isVideoUrl(mainSrc)) videoUrls.push(mainSrc);

    await page.waitForTimeout(isTikTok ? 5000 : 3000);

    const unique = [...new Set(videoUrls)];
    let videoUrl = unique.find((u) => /\.mp4(\?|$)/i.test(u)) || unique.find((u) => /\.m3u8(\?|$)/i.test(u)) || unique[0];
    if (!videoUrl && isTikTok) {
      videoUrl = unique.find((u) => u.includes("tiktokcdn") || u.includes("tiktok")) || unique[0];
    }

    if (browser) await browser.close();

    if (!videoUrl) {
      return NextResponse.json(
        {
          success: false,
          error: "URL video tidak ditemukan setelah simulasi klik. Coba gunakan opsi 'Tempel URL video langsung'.",
        },
        { status: 404 }
      );
    }

    const pageOrigin = isTikTok ? "https://www.tiktok.com" : new URL(targetUrl).origin;
    return NextResponse.json({ success: true, videoUrl, pageOrigin });
  } catch (e: unknown) {
    if (browser) await browser.close().catch(() => {});
    const msg = e instanceof Error ? e.message : String(e);
    const needsChromium = /browser|chromium|executable|ENOENT/i.test(msg);
    return NextResponse.json(
      {
        success: false,
        error: needsChromium
          ? "Browser headless belum terpasang. Jalankan: npx playwright install chromium"
          : msg,
      },
      { status: 500 }
    );
  }
}
