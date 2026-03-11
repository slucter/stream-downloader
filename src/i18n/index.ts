import { LOCALES, LOCALE_NAMES, type Locale, type Messages } from "./types";
import id from "./messages/id";
import en from "./messages/en";
import zh from "./messages/zh";
import ru from "./messages/ru";
import es from "./messages/es";

const messagesMap = { id, en, zh, ru, es } as unknown as Record<Locale, Messages>;

export const DEFAULT_LOCALE: Locale = "en";
export const COOKIE_NAME = "locale";

/** Ambil pesan untuk locale */
export function getMessages(locale: Locale): Messages {
  return messagesMap[locale] ?? messagesMap[DEFAULT_LOCALE];
}

/** Deteksi locale dari browser (navigator.language) atau fallback */
export function detectLocale(browserLang: string | undefined): Locale {
  if (!browserLang) return DEFAULT_LOCALE;
  const lower = browserLang.toLowerCase().slice(0, 2);
  if (lower === "zh") return "zh";
  if (lower === "ru") return "ru";
  if (lower === "es") return "es";
  if (lower === "en") return "en";
  if (lower === "id") return "id";
  return "en"; // fallback untuk US, UK, dll
}

/** Ambil nilai nested dari objek dengan path "a.b.c" */
export function getNested(obj: Record<string, unknown>, path: string): string | undefined {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : undefined;
}

export { LOCALES, LOCALE_NAMES };
export type { Locale, Messages };
