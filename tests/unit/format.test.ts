import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/format";

// Intl uses non-breaking spaces; normalise them for readable assertions.
const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

describe("formatPrice", () => {
  it("formats Finnish prices with a decimal comma and trailing euro sign", () => {
    expect(plain(formatPrice(33.5, "fi"))).toBe("33,50 €");
  });

  it("formats English prices with a leading euro sign", () => {
    expect(formatPrice(43.5, "en")).toBe("€43.50");
  });

  it("rounds to two decimals", () => {
    expect(formatPrice(39.499, "en")).toBe("€39.50");
  });

  it("rejects non-finite amounts", () => {
    expect(() => formatPrice(Number.NaN, "fi")).toThrow(RangeError);
  });
});
