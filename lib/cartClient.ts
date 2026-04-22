import { useCallback, useEffect, useMemo, useState } from "react";
import type { CartItem, Product } from "./types";

const CART_ID_KEY = "cursor_demo_cart_id_v1";

function makeCartId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `cart_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

export function getOrCreateCartId() {
  if (typeof window === "undefined") return "";
  const existing = window.localStorage.getItem(CART_ID_KEY);
  if (existing) return existing;
  const next = makeCartId();
  window.localStorage.setItem(CART_ID_KEY, next);
  return next;
}

export function useCart() {
  const [cartId, setCartId] = useState("");
  const [items, setItems] = useState<CartItem[]>([]);

  const refresh = useCallback(async (id: string) => {
    const res = await fetch(`/api/cart?cartId=${encodeURIComponent(id)}`);
    if (!res.ok) return;
    const data = await res.json();
    setItems((data.items || []) as CartItem[]);
  }, []);

  useEffect(() => {
    const id = getOrCreateCartId();
    setCartId(id);
    void refresh(id);
  }, [refresh]);

  const write = useCallback(
    async (payload: { productId: number; qty: number }) => {
      if (!cartId) return;
      const res = await fetch(`/api/cart?cartId=${encodeURIComponent(cartId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return;
      const data = await res.json();
      setItems((data.items || []) as CartItem[]);
    },
    [cartId]
  );

  const add = useCallback((productId: number, qty = 1) => {
    const existing = items.find((x) => x.productId === productId);
    const nextQty = (existing?.qty || 0) + qty;
    void write({ productId, qty: nextQty });
  }, [items, write]);

  const setQty = useCallback((productId: number, qty: number) => {
    void write({ productId, qty });
  }, [write]);

  const clear = useCallback(async () => {
    if (!cartId) return;
    const res = await fetch(`/api/cart?cartId=${encodeURIComponent(cartId)}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    if (!res.ok) return;
    const data = await res.json();
    setItems((data.items || []) as CartItem[]);
  }, [cartId]);

  const count = useMemo(() => items.reduce((acc, x) => acc + x.qty, 0), [items]);

  return { cartId, items, add, setQty, clear, count, refresh };
}

export function formatMoney(cents: number, currency: string) {
  const value = (cents / 100).toFixed(2);
  return `${value} ${currency}`;
}

export function calcCartTotal(items: CartItem[], products: Product[]) {
  const priceById = new Map<number, number>();
  for (const p of products) priceById.set(p.id, p.price_cents);
  let total = 0;
  for (const it of items) total += (priceById.get(it.productId) || 0) * it.qty;
  return total;
}

