import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { calcCartTotal, formatMoney, useCart } from "@/lib/cartClient";
import type { CheckoutResult, Product } from "@/lib/types";

export default function CheckoutPage() {
  const cart = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckoutResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoadingProducts(true);
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (cancelled) return;
        setProducts((data.products || []) as Product[]);
      } finally {
        if (!cancelled) setLoadingProducts(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const currency = products[0]?.currency ?? "PLN";
  const total = useMemo(() => calcCartTotal(cart.items, products), [cart.items, products]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, cartId: cart.cartId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(typeof data?.error === "string" ? data.error : "Błąd checkoutu");
        return;
      }
      setResult(data.result as CheckoutResult);
      cart.clear();
    } catch {
      setError("Błąd sieci");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell userName="Demo" accentColor="#2563eb" cartCount={cart.count}>
      <h2 style={{ marginTop: 0 }}>Checkout (fake)</h2>

      {loadingProducts ? <p>Ładowanie…</p> : null}

      {result ? (
        <div className="card" style={{ padding: 14 }}>
          <h3 style={{ marginTop: 0 }}>Płatność przyjęta</h3>
          <p style={{ marginBottom: 6 }}>
            Order ID: <code>{result.orderId}</code>
          </p>
          <p style={{ marginTop: 0 }}>
            Kwota: <strong>{formatMoney(result.total_cents, result.currency)}</strong>
          </p>
          <Link href="/" className="nav-link">
            ← Wróć do produktów
          </Link>
        </div>
      ) : cart.items.length === 0 ? (
        <div className="card" style={{ padding: 14 }}>
          <p>Koszyk jest pusty.</p>
          <Link href="/" className="nav-link">
            ← Wróć do produktów
          </Link>
        </div>
      ) : (
        <div className="card" style={{ padding: 14, maxWidth: 560 }}>
          <p style={{ marginTop: 0 }}>
            Razem do zapłaty: <strong>{formatMoney(total, currency)}</strong>
          </p>
          <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
            <label style={{ display: "grid", gap: 6 }}>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>
            <button type="submit" disabled={submitting}>
              {submitting ? "Przetwarzanie…" : "Zapłać"}
            </button>
            {error ? <p style={{ color: "#b91c1c" }}>{error}</p> : null}
          </form>
          <div style={{ marginTop: 12 }}>
            <Link href="/cart" className="nav-link">
              ← Wróć do koszyka
            </Link>
          </div>
        </div>
      )}
    </AppShell>
  );
}

