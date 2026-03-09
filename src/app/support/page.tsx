"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

export default function SupportPage() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12" style={{ color: "var(--text-primary)" }}>
      <h1 className="text-2xl font-bold">{t("support.title")}</h1>
      <p className="mt-2" style={{ color: "var(--text-secondary)" }}>
        {t("support.intro")}
      </p>

      <div
        className="mt-10 space-y-4 rounded-2xl border p-6"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("support.guide")}{" "}
          <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>{t("support.home")}</Link>.
        </p>
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("support.manual")}
        </p>
        <p className="leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t("support.donateLink")}{" "}
          <Link href="/donate" className="hover:underline" style={{ color: "var(--accent)" }}>{t("support.donate")}</Link>.
        </p>
      </div>

      <p className="mt-10">
        <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>
          {t("common.backHome")}
        </Link>
      </p>
    </div>
  );
}
