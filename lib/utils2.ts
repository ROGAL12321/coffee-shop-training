// Celowo myląca nazwa — duplikuje fragment logiki z `lib/products.ts` (ćwiczenie: duplikacja).

import type { Product } from "./types";

export function pickId(p: Product) {
  return p.id;
}

export function roughPriceOrder(products: Product[]): Product[] {
  // duplikuje sortowanie z `sortProductListForDisplay`
  return [...products].sort((a, b) => a.price_cents - b.price_cents);
}
