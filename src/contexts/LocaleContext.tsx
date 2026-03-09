"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  COOKIE_NAME,
  DEFAULT_LOCALE,
  detectLocale,
  getMessages,
  getNested,
} from "@/i18n";
import type { Locale } from "@/i18n";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  messages: ReturnType<typeof getMessages>;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function setCookie(name: string, value: string, days = 365) {
  const d = new Date();
  d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;max-age=${days * 24 * 60 * 60};SameSite=Lax`;
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : undefined;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = getCookie(COOKIE_NAME) as Locale | undefined;
    if (saved && ["id", "en", "zh", "ru", "es"].includes(saved)) {
      setLocaleState(saved);
    } else if (typeof navigator !== "undefined") {
      const detected = detectLocale(navigator.language);
      setLocaleState(detected);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.lang = locale === "zh" ? "zh-CN" : locale === "id" ? "id" : locale;
  }, [locale]);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    setCookie(COOKIE_NAME, newLocale);
  }, []);

  const messages = getMessages(locale);
  const t = useCallback(
    (key: string) => {
      const value = getNested(messages as Record<string, unknown>, key);
      return value ?? key;
    },
    [locale, messages]
  );

  const value: LocaleContextValue = {
    locale,
    setLocale,
    t,
    messages,
  };

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
