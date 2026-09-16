import { createContext } from "react";

import { en } from "./en";
import type { Dictionary } from "./en";

export type LanguageCode = "en" | "fr";

export interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Dictionary;
  /** Replace {placeholders} in a translated string. */
  format: (template: string, values: Record<string, string | number>) => string;
}

export const defaultFormat = (
  template: string,
  values: Record<string, string | number>
) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => undefined,
  t: en,
  format: defaultFormat
});

export const STORAGE_KEY = "lang";
