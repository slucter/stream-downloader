"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export default function DonatePage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center" style={{ color: "var(--text-primary)" }}>
      <h1 className="text-2xl font-bold">{t("donate.title")}</h1>

      <div
        className="mt-10 space-y-6 rounded-2xl border p-8 text-left"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("donate.thanks")}
        </p>
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("donate.noAds")}
        </p>
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("donate.voluntary")}
        </p>
      </div>

      <div className="mt-10">
        <a
          href="#"
          className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium text-white transition hover:opacity-90"
        >
          {t("donate.supportMe")}
        </a>
      </div>

      <p className="mt-10">
        <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>
          {t("common.backHome")}
        </Link>
      </p>
    </div>
  );
}
