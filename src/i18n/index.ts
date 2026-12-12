import { DEFAULT_LOCALE, type LocaleCode } from "./config";
import { enDictionary, type Dictionary } from "./dictionaries/en";

const dictionaries: Partial<Record<LocaleCode, Dictionary>> = {
  en: enDictionary,
};

export function getDictionary(locale: LocaleCode = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? enDictionary;
}

export * from "./config";
export type { Dictionary };
