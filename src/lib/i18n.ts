import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "@/locales/en";
import { detectLanguage, LANG_STORAGE_KEY, shopUrl as shopUrlFor, type Lang } from "./language";

const safeStored = () => { try { return localStorage.getItem(LANG_STORAGE_KEY); } catch { return null; } };

export const currentLang: Lang = typeof window === "undefined" ? "fr" : detectLanguage({
  pathname: window.location.pathname,
  search: window.location.search,
  referrer: document.referrer,
  stored: safeStored(),
  browserLang: navigator.language,
});

// French source text is the key; missing English entries fall back to French.
i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: currentLang,
  fallbackLng: false,
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  returnEmptyString: false,
});

// Embedded via /en-gb (e.g. hydratis.co English page iframe): remember English for the whole journey.
if (typeof window !== "undefined" && /^\/en(-gb)?(\/|$)/i.test(window.location.pathname)) {
  try { localStorage.setItem(LANG_STORAGE_KEY, "en"); } catch { /* ignore */ }
}

if (typeof document !== "undefined") document.documentElement.lang = currentLang;

export const t = (key: string, vars?: Record<string, unknown>): string => i18n.t(key, vars) as string;
export const shopUrl = (url: string) => shopUrlFor(url, currentLang);

export function setLanguage(lang: Lang) {
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch { /* ignore */ }
  const url = new URL(window.location.href);
  url.searchParams.delete("lang");
  if (/^\/en(-gb)?(\/|$)/i.test(url.pathname)) url.pathname = "/";
  window.location.href = url.toString();
}

export default i18n;
