import { AppShell } from "@/components/AppShell";
import { ProductGrid } from "@/components/ProductGrid";
import { useCart } from "@/lib/cartClient";
import type { Product } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const cart = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Legacy smell: fetch + state in page component; brak caching layer.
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

  // Celowa duplikacja: drugi „fetch do statystyk” przerobiony na liczenie po stronie UI.
  const statsLine = useMemo(() => {
    return `${products.length} produktów · ${cart.count} w koszyku`;
  }, [products.length, cart.count]);

  return (
    <AppShell userName="Demo" accentColor="#2563eb" cartCount={cart.count}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
        <h2 style={{ marginTop: 0 }}>Produkty</h2>
        <div style={{ fontSize: 13, color: "#64748b" }}>{statsLine}</div>
      </div>
      {loading ? <p>Ładowanie…</p> : null}
      {!loading && error ? <p style={{ color: "#b91c1c" }}>{error}</p> : null}
      {!loading && !error && products.length === 0 ? <p>Brak produktów.</p> : null}
      {!loading && !error && products.length > 0 ? (
        <ProductGrid products={products} onAdd={(id) => cart.add(id, 1)} />
      ) : null}
    </AppShell>
  );
}
