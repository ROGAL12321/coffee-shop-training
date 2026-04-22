import type { NextApiRequest, NextApiResponse } from "next";
import { getDb } from "@/lib/db";
import type { CheckoutInput, CheckoutResult, Product } from "@/lib/types";
import { clearCart, listCartItems } from "@/lib/cartStore";

function isValidEmail(email: string) {
  return /\S+@\S+\.\S+/.test(email);
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end();
  }

  const input = req.body as Partial<CheckoutInput>;
  const cartId = typeof input?.cartId === "string" ? input.cartId.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim() : "";

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: "email is required" });
  }
  if (!cartId) {
    return res.status(400).json({ error: "cartId is required" });
  }

  const items = listCartItems(cartId);
  if (items.length === 0) {
    return res.status(400).json({ error: "cart is empty" });
  }

  // Fake checkout: just calculate total against DB prices and create an order record.
  const db = getDb();
  const ids = items.map((i) => Number((i as any)?.productId)).filter(Number.isFinite);
  if (ids.length === 0) return res.status(400).json({ error: "invalid items" });

  const placeholders = ids.map(() => "?").join(",");
  const products = db
    .prepare(
      `SELECT id, name, description_html, price_cents, currency, image_url, created_at FROM products WHERE id IN (${placeholders})`
    )
    .all(...ids) as Product[];

  const priceById = new Map<number, number>();
  for (const p of products) priceById.set(p.id, p.price_cents);

  let total = 0;
  for (const it of items) {
    const productId = Number((it as any)?.productId);
    const qty = Number((it as any)?.qty);
    const price = priceById.get(productId);
    if (!Number.isFinite(productId) || !Number.isFinite(qty) || qty <= 0 || !price) {
      return res.status(400).json({ error: "invalid items" });
    }
    total += price * qty;
  }

  const orderId = `ord_${Math.random().toString(16).slice(2)}_${Date.now()}`;
  db.prepare("INSERT INTO orders (id, email, total_cents, currency, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(orderId, email, total, "PLN", new Date().toISOString());
  clearCart(cartId);

  const result: CheckoutResult = { orderId, total_cents: total, currency: "PLN" };
  return res.status(200).json({ ok: true, result });
}

