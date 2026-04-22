import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { CartTable } from "@/components/CartTable";
import { calcCartTotal, formatMoney, useCart } from "@/lib/cartClient";
import type { Product } from "@/lib/types";

export default function CartPage() {
  const cart = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Legacy: ponownie pobieramy produkty zamiast mieć cache / wspólny store.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (cancelled) return;
        setProducts((data.products || []) as Product[]);
      } catch {
        if (!cancelled) setError("Nie udało się pobrać produktów");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const currency = products[0]?.currency ?? "PLN";
  const total = useMemo(() => calcCartTotal(cart.items, products), [cart.items, products]);

  return (
    <AppShell userName="Demo" accentColor="#2563eb" cartCount={cart.count}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
        <h2 style={{ marginTop: 0 }}>Koszyk</h2>
        <div style={{ fontSize: 13, color: "#64748b" }}>
          Razem: <strong>{formatMoney(total, currency)}</strong>
        </div>
      </div>

      {loading ? <p>Ładowanie…</p> : null}
      {!loading && error ? <p style={{ color: "#b91c1c" }}>{error}</p> : null}

      {!loading && !error && cart.items.length === 0 ? (
        <div className="card" style={{ padding: 14 }}>
          <p>Twój koszyk jest pusty.</p>
          <Link href="/" style={{ textDecoration: "none" }}>
            ← Wróć do produktów
          </Link>
        </div>
      ) : null}

      {!loading && !error && cart.items.length > 0 ? (
        <>
          <CartTable items={cart.items} products={products} onQty={cart.setQty} />
          <div style={{ marginTop: 12, display: "flex", gap: 10, justifyContent: "space-between" }}>
            <button type="button" className="btn-secondary" onClick={cart.clear}>
              Wyczyść koszyk
            </button>
            <Link href="/checkout" style={{ textDecoration: "none" }}>
              Przejdź do checkoutu →
            </Link>
          </div>
        </>
      ) : null}
    </AppShell>
  );
}

