"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { LOCALES, LOCALE_NAMES } from "@/i18n";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { t, locale, setLocale } = useLocale();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!langOpen) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.body.style.overflow = "";
    };
  }, [langOpen]);

  const navLinks = (
    <>
      <li>
        <Link
          href="/"
          className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          onClick={() => setMenuOpen(false)}
        >
          {t("nav.home")}
        </Link>
      </li>
      <li>
        <Link
          href="/changelog"
          className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          onClick={() => setMenuOpen(false)}
        >
          {t("nav.changelog")}
        </Link>
      </li>
      <li>
        <Link
          href="/donate"
          className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          onClick={() => setMenuOpen(false)}
        >
          {t("nav.donate")}
        </Link>
      </li>
      <li>
        <Link
          href="/support"
          className="block rounded-lg px-3 py-2 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          onClick={() => setMenuOpen(false)}
        >
          {t("nav.support")}
        </Link>
      </li>
    </>
  );

  return (
    <>
      <header className="glass-nav sticky top-0 z-50 overflow-visible">
      <nav className="mx-auto max-w-6xl overflow-visible px-4 py-3">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-lg font-semibold text-[var(--text-primary)]"
            onClick={() => setMenuOpen(false)}
          >
            <span className="logo-sx logo-sx-box flex h-9 w-9 items-center justify-center rounded-xl text-[10px] leading-none text-white tracking-wide">
              SX
            </span>
            <span className="hidden sm:inline">
              <span className="logo-sx logo-sx-gradient">SX</span> StreamHUB
            </span>
          </Link>

          {/* Desktop: nav links + lang + theme */}
          <ul className="hidden items-center gap-1 md:flex md:gap-2">
            {navLinks}
            <li className="ml-2">
              <button
                type="button"
                onClick={() => setLangOpen(true)}
                className="flex h-9 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                aria-label="Language"
                aria-expanded={langOpen}
              >
                <span className="max-w-[4rem] truncate">{LOCALE_NAMES[locale]}</span>
                <svg className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </li>
            <li>
              {mounted && (
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                  aria-label={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
                  title={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
                >
                  {theme === "dark" ? (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
              )}
            </li>
          </ul>

          {/* Mobile: burger + theme toggle */}
          <div className="flex items-center gap-2 md:hidden">
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                aria-label={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
              >
                {theme === "dark" ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition hover:bg-[var(--surface-hover)]"
              aria-label={menuOpen ? t("nav.menuClose") : t("nav.menuOpen")}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <div
          className={`grid transition-[grid-template-rows] duration-200 ease-out md:hidden ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 border-t border-[var(--border)] pt-3 pb-1">
              {navLinks}
            </ul>
            <div className="mt-2 border-t border-[var(--border)] pt-2">
              <p className="mb-1.5 px-3 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>Language</p>
              <div className="flex flex-wrap gap-1.5 px-1">
                {LOCALES.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => { setLocale(l); setMenuOpen(false); }}
                    className={`rounded-lg px-3 py-1.5 text-sm transition ${l === locale ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}`}
                  >
                    {LOCALE_NAMES[l]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>

      {/* Modal pilih bahasa - render di dalam tree supaya pasti muncul */}
      {langOpen && (
        <div
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lang-modal-title"
        >
          <div
            className="absolute inset-0"
            onClick={() => setLangOpen(false)}
            aria-hidden
          />
          <div
            className="relative z-10 w-full max-w-sm rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="lang-modal-title" className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                {t("nav.selectLanguage")}
              </h2>
              <button
                type="button"
                onClick={() => setLangOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg transition hover:opacity-80"
                style={{ color: "var(--text-muted)" }}
                aria-label="Close"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {LOCALES.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setLocale(l);
                    setLangOpen(false);
                  }}
                  className={`rounded-xl px-4 py-3 text-left text-base font-medium transition ${l === locale ? "btn-gradient text-white" : ""}`}
                  style={
                    l !== locale
                      ? {
                          color: "var(--text-primary)",
                          backgroundColor: "var(--surface-hover)",
                          border: "1px solid var(--border)",
                        }
                      : undefined
                  }
                >
                  {LOCALE_NAMES[l]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
