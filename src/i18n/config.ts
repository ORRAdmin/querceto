export type LocaleCode = "en" | "it" | "ko" | "zh-CN" | "vi";

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  nativeName: string;
  available: boolean;
}

export const DEFAULT_LOCALE: LocaleCode = "en";

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: "en", label: "EN", nativeName: "English", available: true },
  { code: "it", label: "IT", nativeName: "Italiano", available: false },
  { code: "ko", label: "KO", nativeName: "한국어", available: false },
  { code: "zh-CN", label: "中文", nativeName: "简体中文", available: false },
  { code: "vi", label: "VI", nativeName: "Tiếng Việt", available: false },
];
