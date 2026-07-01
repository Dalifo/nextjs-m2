import type { Locale } from "./config";
import en from "./dictionaries/en.json";
import fr from "./dictionaries/fr.json";

const dictionaries = {
  en,
  fr,
} as const;

export type Dictionary = (typeof dictionaries)["fr"];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
