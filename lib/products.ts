import type { Product } from "./types";
import { getDb } from "./db";

/**
 * FIXME: sortowanie „pod UI” jest arbitralne i historyczne.
 * Nie zmieniaj bez testów (ćwiczenie: legacy tests).
 */
export function sortProductListForDisplay(products: Product[]): Product[] {
  return [...products].sort((a, b) => a.price_cents - b.price_cents);
}

export function listProducts(): Product[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, name, description_html, price_cents, currency, image_url, created_at FROM products ORDER BY id DESC"
    )
    .all();
  return rows as Product[];
}

export function getProductById(id: number): Product | undefined {
  const db = getDb();
  const row = db
    .prepare(
      "SELECT id, name, description_html, price_cents, currency, image_url, created_at FROM products WHERE id = ?"
    )
    .get(id);
  return row as Product | undefined;
}
