import { getDb } from "./db";
import type { CartItem } from "./types";

export function ensureCart(cartId: string) {
  const db = getDb();
  db.prepare("INSERT OR IGNORE INTO carts (id, created_at) VALUES (?, ?)")
    .run(cartId, new Date().toISOString());
}

export function listCartItems(cartId: string): CartItem[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT product_id as productId, qty FROM cart_items WHERE cart_id = ? ORDER BY product_id")
    .all(cartId);
  return rows as CartItem[];
}

export function upsertCartItem(cartId: string, productId: number, qty: number) {
  const db = getDb();
  ensureCart(cartId);
  if (qty <= 0) {
    db.prepare("DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?").run(cartId, productId);
    return;
  }
  db.prepare(
    `INSERT INTO cart_items (cart_id, product_id, qty)
     VALUES (?, ?, ?)
     ON CONFLICT(cart_id, product_id) DO UPDATE SET qty = excluded.qty`
  ).run(cartId, productId, qty);
}

export function clearCart(cartId: string) {
  const db = getDb();
  db.prepare("DELETE FROM cart_items WHERE cart_id = ?").run(cartId);
}

