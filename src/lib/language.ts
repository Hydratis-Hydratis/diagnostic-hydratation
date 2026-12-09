export type Lang = "fr" | "en";
export const LANG_STORAGE_KEY = "hydratis_lang";

interface DetectInput {
  pathname?: string;
  search?: string;
  referrer?: string;
  stored?: string | null;
  browserLang?: string;
}

/** Order: explicit URL (?lang / /en-gb) > manual choice > referrer /en-gb > browser language > fr */
export function detectLanguage({ pathname = "", search = "", referrer = "", stored, browserLang = "" }: DetectInput): Lang {
  const param = new URLSearchParams(search).get("lang")?.toLowerCase();
  if (param === "en" || param === "fr") return param;
  if (/^\/en(-gb)?(\/|$)/i.test(pathname)) return "en";
  if (stored === "en" || stored === "fr") return stored;
  if (/\/en-gb(\/|$|\?|#)/i.test(referrer)) return "en";
  if (browserLang.toLowerCase().startsWith("en")) return "en";
  return "fr";
}

/** Rewrites hydratis.co shop links to the /en-gb/ store when English is active */
export function shopUrl(url: string, lang: Lang): string {
  if (lang !== "en") return url;
  return url.replace(/^(https?:\/\/(?:www\.)?hydratis\.co)(\/(?!en-gb)|$)/, "$1/en-gb$2");
}
