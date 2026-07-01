"use client";

import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
};

const labels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
};

function writeLocaleCookie(nextLocale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter();

  function switchLocale(nextLocale: Locale) {
    writeLocaleCookie(nextLocale);
    router.refresh();
  }

  return (
    <div
      className="inline-flex overflow-hidden rounded-full border border-emerald-950/15 bg-white/60"
      aria-label="Language"
    >
      {(["fr", "en"] as const).map((value) => (
        <button
          key={value}
          type="button"
          onClick={() => switchLocale(value)}
          aria-pressed={locale === value}
          className={`px-2.5 py-1.5 text-[11px] font-black transition ${
            locale === value
              ? "bg-emerald-950 text-white"
              : "text-emerald-950 hover:bg-emerald-950/10"
          }`}
        >
          {labels[value]}
        </button>
      ))}
    </div>
  );
}
