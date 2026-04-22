import { fmtDate, productName } from "./helpers";
import type { Product } from "./types";

describe("helpers (minimalny zestaw startowy)", () => {
  it("fmtDate nie rzuca dla typowego ISO", () => {
    expect(fmtDate("2020-01-01T00:00:00.000Z")).toBeTruthy();
  });

  it("productName zwraca nazwę bez zbędnych spacji", () => {
    const p = {
      id: 1,
      name: "  Hello  ",
      description_html: "",
      price_cents: 100,
      currency: "PLN" as const,
      image_url: null,
      created_at: "",
    };
    expect(productName(p as Product)).toBe("Hello");
  });
});
