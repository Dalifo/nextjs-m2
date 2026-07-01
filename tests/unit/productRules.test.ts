import { describe, expect, it } from "vitest";
import { isProductAvailable } from "@/features/catalog/productRules";

describe("isProductAvailable", () => {
  it("returns true when stock is positive", () => {
    expect(isProductAvailable(1)).toBe(true);
  });

  it("returns false when stock is zero or negative", () => {
    expect(isProductAvailable(0)).toBe(false);
    expect(isProductAvailable(-2)).toBe(false);
  });
});
