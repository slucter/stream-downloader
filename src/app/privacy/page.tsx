"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export default function PrivacyPage() {
  const { t, locale } = useLocale();
  const dateStr = new Date().toLocaleDateString(locale === "id" ? "id-ID" : locale === "zh" ? "zh-CN" : locale === "ru" ? "ru-RU" : locale === "es" ? "es" : "en-US");

  return (
    <div className="mx-auto max-w-3xl px-4 py-12" style={{ color: "var(--text-primary)" }}>
      <h1 className="text-2xl font-bold">{t("privacy.title")}</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
        {t("privacy.lastUpdated")} {dateStr}
      </p>

      <div className="mt-8 space-y-6 text-sm" style={{ color: "var(--text-secondary)" }}>
        <section>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{t("privacy.section1Title")}</h2>
          <p className="mt-2 leading-relaxed">{t("privacy.section1Body")}</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{t("privacy.section2Title")}</h2>
          <p className="mt-2 leading-relaxed">{t("privacy.section2Body")}</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{t("privacy.section3Title")}</h2>
          <p className="mt-2 leading-relaxed">{t("privacy.section3Body")}</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{t("privacy.section4Title")}</h2>
          <p className="mt-2 leading-relaxed">{t("privacy.section4Body")}</p>
        </section>
      </div>

      <p className="mt-10">
        <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>
          {t("common.backHome")}
        </Link>
      </p>
    </div>
  );
}
