"use client";

import { useLocale } from "@/contexts/LocaleContext";

type AdBannerProps = {
  slot?: string;
  className?: string;
};

const defaultSlot = "banner";

export default function AdBanner({ slot = defaultSlot, className = "" }: AdBannerProps) {
  const { t } = useLocale();
  return (
    <section
      aria-label={t("common.advertisement")}
      className={`glass-card my-6 flex min-h-[90px] w-full items-center justify-center rounded-2xl py-4 ${className}`}
    >
      <div
        id={`ad-slot-${slot}`}
        className="flex min-h-[90px] min-w-[320px] max-w-[728px] flex-1 items-center justify-center text-[var(--text-muted)]"
        data-ad-slot={slot}
      >
        <span className="text-xs font-medium uppercase tracking-wider">{t("common.advertisement")}</span>
      </div>
    </section>
  );
}
