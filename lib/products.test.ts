import { sortProductListForDisplay } from "./products";
import type { Product } from "./types";

describe("products legacy sort (FIXME)", () => {
  it("sortuje rosnąco po price_cents", () => {
    const base: Omit<Product, "id" | "name" | "price_cents"> = {
      description_html: "",
      currency: "PLN",
      image_url: null,
      created_at: "2020-01-01T00:00:00.000Z",
    };
    const a: Product = { id: 1, name: "A", price_cents: 2000, ...base };
    const b: Product = { id: 2, name: "B", price_cents: 1000, ...base };
    const c: Product = { id: 3, name: "C", price_cents: 3000, ...base };
    expect(sortProductListForDisplay([a, b, c]).map((x) => x.id)).toEqual([2, 1, 3]);
  });
});

