import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/format";

describe("formatPrice", () => {
  it("formats cents as euros with the French locale", () => {
    expect(formatPrice(28900)).toBe("289,00\u00a0€");
  });
});
