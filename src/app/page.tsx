"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdBanner from "@/components/AdBanner";
import { siteConfig } from "@/app/site-config";
import { useLocale } from "@/contexts/LocaleContext";

export default function Home() {
  const { t } = useLocale();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handlePaste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setUrl(text);
    } catch {
      setError(t("home.errorClipboard"));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const link = url.trim();
    if (!link) {
      setError(t("home.errorEmpty"));
      return;
    }
    setLoading(true);
    try {
      router.push(`/watch?url=${encodeURIComponent(link)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen">
      <div className="mx-auto max-w-[980px] px-4 py-14 sm:py-20">
        {/* Hero - judul lengkap, tidak terpotong */}
        <header className="overflow-visible text-center">
          <h1
            className="text-gradient font-extrabold tracking-tight"
            style={{
              fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif",
              fontSize: "clamp(1.125rem, 4vw + 1rem, 3.75rem)",
              lineHeight: 1.2,
            }}
          >
            {siteConfig.tagline}
          </h1>
          <p className="mt-1 text-base sm:text-lg" style={{ color: "var(--text-muted)" }}>
            {t("home.subtitle")}
          </p>
        </header>

        {/* Input card - glass */}
        <div className="glass-card mt-12 rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex w-full items-center">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={t("home.placeholder")}
                  className="w-full rounded-xl border py-3.5 pl-4 pr-12 text-base focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--page-bg)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--page-bg)",
                    color: "var(--text-primary)",
                  }}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={handlePaste}
                  className="absolute right-2 flex h-10 w-10 items-center justify-center rounded-lg transition hover:opacity-80"
                  style={{ color: "var(--text-muted)" }}
                  title="Tempel dari clipboard"
                  aria-label="Tempel"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-gradient shrink-0 rounded-xl px-6 py-3.5 font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              >
                {loading ? t("home.processing") : t("home.open")}
              </button>
            </div>
            {error && (
              <p className="mt-3 text-sm" style={{ color: "var(--error)" }} role="alert">
                {error}
              </p>
            )}
          </form>
        </div>

        <div className="mt-10">
          <AdBanner slot="home-mid" />
        </div>

        {/* Sections - glass */}
        <section className="glass-card mt-10 rounded-2xl p-6 sm:p-8">
          <h2
            className="heading-accent text-xl font-bold sm:text-2xl"
            style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}
          >
            {t("home.sectionAddToHome")}
          </h2>
          <ul className="mt-4 list-inside list-decimal space-y-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <li>{t("home.addToHome1")}</li>
            <li>{t("home.addToHome2")}</li>
            <li>{t("home.addToHome3")}</li>
            <li>{t("home.addToHome4")}</li>
          </ul>
        </section>

        <section className="glass-card mt-6 rounded-2xl p-6 sm:p-8">
          <h2
            className="heading-accent text-xl font-bold sm:text-2xl"
            style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}
          >
            {t("home.sectionHowToUse")}
          </h2>
          <ul className="mt-4 list-inside list-decimal space-y-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            <li>{t("home.howToUse1")}</li>
            <li>{t("home.howToUse2")}</li>
            <li>{t("home.howToUse3")}</li>
            <li>{t("home.howToUse4")}</li>
          </ul>
        </section>

        <section className="glass-card mt-6 rounded-2xl p-6 sm:p-8">
          <h2
            className="heading-accent text-xl font-bold sm:text-2xl"
            style={{ fontFamily: "var(--font-plus-jakarta), system-ui, sans-serif" }}
          >
            {t("home.sectionAbout")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t("home.about1")}
          </p>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t("home.about2")}
          </p>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t("home.about3")}
          </p>
        </section>
      </div>
    </div>
  );
}
