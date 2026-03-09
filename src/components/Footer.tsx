"use client";

import Link from "next/link";
import { siteConfig } from "@/app/site-config";
import { useLocale } from "@/contexts/LocaleContext";

export default function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();
  return (
    <footer className="glass-footer py-6">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[var(--text-secondary)]">
        <p>© {year} {siteConfig.name}. {t("footer.rights")}</p>
        <div className="mt-2 flex justify-center gap-4">
          <Link
            href="/terms"
            className="text-[var(--text-secondary)] transition hover:text-[var(--accent)] hover:underline"
          >
            {t("footer.terms")}
          </Link>
          <Link
            href="/privacy"
            className="text-[var(--text-secondary)] transition hover:text-[var(--accent)] hover:underline"
          >
            {t("footer.privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
