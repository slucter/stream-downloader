"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Hls from "hls.js";
import AdBanner from "@/components/AdBanner";
import { useLocale } from "@/contexts/LocaleContext";

function useQueryUrl(): { streamUrl: string | null; directVideoUrl: string | null } {
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [directVideoUrl, setDirectVideoUrl] = useState<string | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const u = p.get("url");
    const v = p.get("video");
    setStreamUrl(u === null ? "" : u);
    setDirectVideoUrl(v);
  }, []);
  return { streamUrl, directVideoUrl };
}

function useVideoPlayback(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  proxyUrl: string | null,
  isHls: boolean
) {
  const blobUrlRef = useRef<string | null>(null);
  const triedBlobRef = useRef(false);
  const [playError, setPlayError] = useState<string | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !proxyUrl) return;

    setPlayError(null);
    triedBlobRef.current = false;

    if (isHls) {
      if (Hls.isSupported()) {
        const hls = new Hls({ xhrSetup: (xhr) => { xhr.withCredentials = false; } });
        hls.loadSource(proxyUrl);
        hls.attachMedia(video);
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal) setPlayError("playErrorHls");
        });
        return () => { hls.destroy(); };
      }
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = proxyUrl;
        return () => { video.removeAttribute("src"); };
      }
      setPlayError("playErrorNoHls");
      return;
    }

    const tryBlobFallback = () => {
      if (triedBlobRef.current) return;
      triedBlobRef.current = true;
      fetch(proxyUrl)
        .then((r) => { if (!r.ok) throw new Error(r.statusText); return r.blob(); })
        .then((blob) => {
          if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
          blobUrlRef.current = URL.createObjectURL(blob);
          video.src = blobUrlRef.current;
          video.load();
          video.play().catch(() => {});
        })
        .catch(() => setPlayError("playErrorLoad"));
    };

    video.src = proxyUrl;
    video.load();
    const onErr = () => tryBlobFallback();
    const onCanPlay = () => setPlayError(null);
    video.addEventListener("error", onErr);
    video.addEventListener("canplay", onCanPlay);
    const t = setTimeout(() => { if (video.readyState < 2) tryBlobFallback(); }, 8000);

    return () => {
      clearTimeout(t);
      video.removeEventListener("error", onErr);
      video.removeEventListener("canplay", onCanPlay);
      video.removeAttribute("src");
      video.load();
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }
    };
  }, [proxyUrl, isHls, videoRef]);

  return playError;
}

const WATCH_ERROR_KEYS = ["errorFetch", "errorGeneric", "errorInvalidUrl"] as const;

export default function WatchPage() {
  const { t } = useLocale();
  const { streamUrl: queryUrl, directVideoUrl: queryDirectVideo } = useQueryUrl();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [pageOrigin, setPageOrigin] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMethod, setLoadingMethod] = useState<string>("watch.loadingFromLink");
  const [error, setError] = useState<string | null>(null);
  const [manualUrl, setManualUrl] = useState("");
  const [showManual, setShowManual] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const applyResult = useCallback((data: { videoUrl?: string; pageOrigin?: string }) => {
    if (data.videoUrl) {
      setVideoUrl(data.videoUrl);
      setPageOrigin(data.pageOrigin || null);
      setError(null);
    }
  }, []);

  const loadStream = useCallback(async (targetUrl: string, useBrowser: boolean = false) => {
    setLoading(true);
    setError(null);
    setShowManual(false);

    if (useBrowser) {
      setLoadingMethod("watch.loadingBrowser");
    } else {
      setLoadingMethod("watch.loadingFromLink");
    }

    const endpoint = useBrowser ? "/api/extract-browser" : "/api/extract";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl }),
      });
      const data = await res.json();

      if (data.success) {
        applyResult(data);
        return;
      }

      if (!useBrowser) {
        setLoadingMethod("watch.loadingBrowser");
        const res2 = await fetch("/api/extract-browser", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: targetUrl }),
        });
        const data2 = await res2.json();
        if (data2.success) {
          applyResult(data2);
          return;
        }
        setError(data2.error || data.error || "errorFetch");
        setShowManual(true);
        return;
      }

      setError(data.error || "errorFetch");
      setShowManual(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "errorGeneric");
      setShowManual(true);
    } finally {
      setLoading(false);
    }
  }, [applyResult]);

  const handleUseManualUrl = useCallback(() => {
    const url = manualUrl.trim();
    if (!url) return;
    try {
      new URL(url);
      setVideoUrl(url);
      setPageOrigin(null);
      setError(null);
      setShowManual(false);
      if (typeof window !== "undefined" && queryUrl) {
        const params = new URLSearchParams(window.location.search);
        params.set("video", url);
        window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
      }
    } catch {
      setError("errorInvalidUrl");
    }
  }, [manualUrl, queryUrl]);

  useEffect(() => {
    if (queryDirectVideo && queryDirectVideo.startsWith("http")) {
      setVideoUrl(queryDirectVideo);
      setPageOrigin(null);
      setLoading(false);
      setError(null);
      return;
    }
    if (queryUrl == null) return;
    if (queryUrl === "") {
      setLoading(false);
      return;
    }
    loadStream(queryUrl);
  }, [queryUrl, queryDirectVideo, loadStream]);

  useEffect(() => {
    if (videoUrl) document.title = "Putar Video | SX StreamHUB";
  }, [videoUrl]);

  const proxyUrl =
    videoUrl && typeof window !== "undefined"
      ? `${window.location.origin}/api/proxy?url=${encodeURIComponent(videoUrl)}${pageOrigin ? `&referer=${encodeURIComponent(pageOrigin + "/")}` : ""}`
      : null;
  const isHls = !!videoUrl && (videoUrl.includes(".m3u8") || videoUrl.includes("m3u8?"));

  const playError = useVideoPlayback(videoRef, proxyUrl, isHls);

  if (queryUrl === "" && !loading) {
    return (
      <div className="min-h-screen p-6" style={{ backgroundColor: "var(--page-bg)", color: "var(--text-primary)" }}>
        <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>{t("watch.back")}</Link>
        <p className="mt-4">{t("watch.urlNotFound")}</p>
      </div>
    );
  }

  const loadingBlock = (
    <div className="glass-card relative flex flex-col items-center justify-center overflow-hidden rounded-2xl py-16 px-8">
      <p className="relative mb-8 text-lg font-medium" style={{ color: "var(--text-secondary)" }}>
        {t("watch.loading")}
      </p>
      <div className="relative h-2 w-full max-w-sm overflow-hidden rounded-full" style={{ backgroundColor: "var(--border)" }}>
        <div className="h-full w-1/3 rounded-full animate-loading-bar" style={{ backgroundColor: "var(--accent)" }} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{color: "var(--text-primary)" }}>
      <div className="mx-auto max-w-4xl px-4 py-6">
        {loading && loadingBlock}

        {error && !loading && (
          <div className="glass-card rounded-2xl p-6" style={{ color: "var(--error)" }}>
            <p>{WATCH_ERROR_KEYS.includes(error as typeof WATCH_ERROR_KEYS[number]) ? t("watch." + error) : error}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => queryUrl && loadStream(queryUrl, true)}
                className="btn-gradient rounded-xl px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
              >
                {t("watch.retryBrowser")}
              </button>
              <button
                type="button"
                onClick={() => queryUrl && loadStream(queryUrl)}
                className="rounded-xl border px-4 py-2 text-sm font-medium transition"
                style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
              >
                {t("watch.retryNoBrowser")}
              </button>
            </div>
          </div>
        )}

        {queryUrl && !loading && (showManual || !videoUrl) && !error && loadingBlock}

        <div className="mt-6">
          <AdBanner slot="watch-mid" />
        </div>

        {videoUrl && proxyUrl && !loading && (
          <div className="space-y-6">
            <div className="glass-card overflow-hidden rounded-2xl">
              <div className="aspect-video w-full bg-black">
                <video
                  ref={videoRef}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full"
                  preload="auto"
                />
              </div>
            </div>
            {playError && (
              <p className="rounded-xl px-4 py-2 text-sm" style={{ backgroundColor: "var(--error-bg)", color: "var(--error)" }}>
                {t("watch." + playError)}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <a
                href={proxyUrl}
                download="stream-video.mp4"
                className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-white shadow-lg transition hover:opacity-90"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {t("watch.downloadVideo")}
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
