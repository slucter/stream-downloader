/**
 * Supported locales. Tambah kode bahasa di sini dan file messages/{locale}.ts
 */
export type Locale = "id" | "en" | "zh" | "ru" | "es";

export const LOCALES: Locale[] = ["id", "en", "zh", "ru", "es"];

export const LOCALE_NAMES: Record<Locale, string> = {
  id: "Indonesia",
  en: "English",
  zh: "中文",
  ru: "Русский",
  es: "Español",
};

import idMessages from "./messages/id";
export type Messages = typeof idMessages;
