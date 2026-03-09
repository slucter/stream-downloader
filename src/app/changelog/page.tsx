"use client";

import Link from "next/link";
import { changelogEntries } from "./changelog-data";
import { useLocale } from "@/contexts/LocaleContext";

export default function ChangelogPage() {
  const { t, locale } = useLocale();
  const localeForDate = locale === "id" ? "id-ID" : locale === "zh" ? "zh-CN" : locale === "ru" ? "ru-RU" : locale === "es" ? "es" : "en-US";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12" style={{ color: "var(--text-primary)" }}>
      <h1 className="text-2xl font-bold">{t("changelog.title")}</h1>
      <p className="mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
        {t("changelog.description")}
      </p>

      <div className="mt-10 space-y-10">
        {changelogEntries.map((release) => (
          <article
            key={release.version}
            className="rounded-2xl border p-6"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-3 py-1 text-sm font-medium"
                style={{ backgroundColor: "var(--accent-muted)", color: "var(--accent)" }}
              >
                v{release.version}
              </span>
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                {new Date(release.date).toLocaleDateString(localeForDate, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
              {release.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-10">
        <Link href="/" className="hover:underline" style={{ color: "var(--accent)" }}>
          {t("common.backHome")}
        </Link>
      </p>
    </div>
  );
}
