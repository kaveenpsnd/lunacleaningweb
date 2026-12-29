import { describe, expect, it } from "vitest";
import { parseAcceptLanguage, pickLocale } from "@/lib/locale-choice";

describe("pickLocale", () => {
  it("uses a saved choice first, over the browser language", () => {
    expect(pickLocale({ cookie: "lang=en", acceptLanguage: "fi-FI,fi;q=0.9" })).toBe("en");
    expect(pickLocale({ cookie: "a=1; lang=fi; b=2", acceptLanguage: "en-GB" })).toBe("fi");
  });

  it("ignores an unknown saved value", () => {
    expect(pickLocale({ cookie: "lang=sv", acceptLanguage: "fi" })).toBe("fi");
    expect(pickLocale({ cookie: "theme=dark", acceptLanguage: "fi" })).toBe("fi");
  });

  it("sends Finnish browsers to Finnish", () => {
    expect(pickLocale({ cookie: null, acceptLanguage: "fi-FI,fi;q=0.9,en;q=0.8" })).toBe("fi");
  });

  it("follows the order of preference, using q values", () => {
    expect(pickLocale({ cookie: null, acceptLanguage: "sv;q=0.9,en;q=0.5,fi;q=0.7" })).toBe("fi");
    expect(pickLocale({ cookie: null, acceptLanguage: "en-US,fi;q=0.9" })).toBe("en");
  });

  it("sends visitors in Finland to Finnish, whatever their browser language", () => {
    expect(pickLocale({ cookie: null, acceptLanguage: "en-GB,en;q=0.9", country: "FI" })).toBe(
      "fi",
    );
    expect(pickLocale({ cookie: null, acceptLanguage: null, country: "FI" })).toBe("fi");
  });

  it("keeps a saved English choice in Finland", () => {
    expect(pickLocale({ cookie: "lang=en", acceptLanguage: "fi", country: "FI" })).toBe("en");
  });

  it("uses the browser language outside Finland", () => {
    expect(pickLocale({ cookie: null, acceptLanguage: "fi-FI", country: "SE" })).toBe("fi");
    expect(pickLocale({ cookie: null, acceptLanguage: "sv-SE", country: "SE" })).toBe("en");
  });

  it("falls back to English", () => {
    expect(pickLocale({ cookie: null, acceptLanguage: null })).toBe("en");
    expect(pickLocale({ cookie: "", acceptLanguage: "de-DE,sv" })).toBe("en");
  });
});

describe("parseAcceptLanguage", () => {
  it("drops wildcards, q=0 and malformed q values", () => {
    expect(parseAcceptLanguage("*, fi;q=0, en;q=abc, sv")).toEqual(["sv"]);
  });

  it("returns nothing for an empty header", () => {
    expect(parseAcceptLanguage("")).toEqual([]);
  });
});
