import { describe, it, expect } from "vitest";
import { detectLanguage, shopUrl } from "@/lib/language";

describe("detectLanguage", () => {
  it("English when coming from the hydratis.co /en-gb/ site", () => {
    expect(detectLanguage({ referrer: "https://www.hydratis.co/en-gb/pages/diagnostic" })).toBe("en");
  });
  it("French when coming from the French site", () => {
    expect(detectLanguage({ referrer: "https://www.hydratis.co/pages/diagnostic", browserLang: "fr-FR" })).toBe("fr");
  });
  it("English with ?lang=en or /en-gb path", () => {
    expect(detectLanguage({ search: "?lang=en" })).toBe("en");
    expect(detectLanguage({ pathname: "/en-gb" })).toBe("en");
  });
  it("manual choice beats referrer", () => {
    expect(detectLanguage({ stored: "fr", referrer: "https://www.hydratis.co/en-gb/" })).toBe("fr");
  });
  it("/en-gb path beats a stored French choice", () => {
    expect(detectLanguage({ pathname: "/en-gb", stored: "fr" })).toBe("en");
  });
  it("defaults to French", () => {
    expect(detectLanguage({})).toBe("fr");
  });
});

describe("shopUrl", () => {
  it("adds /en-gb in English only", () => {
    expect(shopUrl("https://www.hydratis.co/collections/tous-nos-produits", "en")).toBe("https://www.hydratis.co/en-gb/collections/tous-nos-produits");
    expect(shopUrl("https://www.hydratis.co", "en")).toBe("https://www.hydratis.co/en-gb");
    expect(shopUrl("https://www.hydratis.co/collections/x", "fr")).toBe("https://www.hydratis.co/collections/x");
  });
});
