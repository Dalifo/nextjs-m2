export const LOCALE_COOKIE = "NEXT_LOCALE";

export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isLocale(value: string | undefined): value is Locale {
  return value === "fr" || value === "en";
}

export function getLocaleFromAcceptLanguage(header: string | null): Locale {
  if (!header) {
    return defaultLocale;
  }

  const preferred = header
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase())
    .find((value) => value?.startsWith("fr") || value?.startsWith("en"));

  return preferred?.startsWith("en") ? "en" : "fr";
}
