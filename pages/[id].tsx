import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { TaskDescriptionHtml } from "@/components/TaskDescriptionHtml";
import { formatMoney, useCart } from "@/lib/cartClient";
import type { Product } from "@/lib/types";

export default function ProductDetailPage() {
  const router = useRouter();
  const rawId = router.query.id;
  const id = Number(Array.isArray(rawId) ? rawId[0] : rawId);

  const cart = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!router.isReady) return;
    if (!Number.isFinite(id)) {
      setLoading(false);
      setError("Niepoprawne ID");
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) {
          setError("Nie znaleziono");
          setProduct(null);
          return;
        }
        const data = await res.json();
        const p = data.product as Product;
        if (cancelled) return;
        setProduct(p);
      } catch {
        setError("Błąd pobierania");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router.isReady, id]);

  return (
    <AppShell userName="Demo" accentColor="#2563eb" cartCount={cart.count}>
      <p style={{ marginTop: 0 }}>
        <Link href="/">← Wróć do listy</Link>
      </p>

      {loading ? <p>Ładowanie…</p> : null}
      {!loading && error ? <p style={{ color: "#b91c1c" }}>{error}</p> : null}

      {!loading && product ? (
        <div>
          {product.image_url ? (
            <Image
              className="product-hero"
              src={product.image_url}
              alt={product.name}
              width={1200}
              height={600}
              loading="lazy"
            />
          ) : (
            <div className="product-hero product-hero-fallback" aria-hidden="true" />
          )}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              alignItems: "baseline",
              marginBottom: 10,
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: 0 }}>{product.name}</h2>
            <span className="badge">{formatMoney(product.price_cents, product.currency)}</span>
          </div>

          <section style={{ marginBottom: 16 }}>
            <h3 style={{ marginBottom: 8 }}>Opis produktu (TRAINING: HTML)</h3>
            <TaskDescriptionHtml html={product.description_html} />
          </section>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button type="button" onClick={() => cart.add(product.id, 1)}>
              Dodaj do koszyka
            </button>
            <Link href="/cart" style={{ textDecoration: "none" }}>
              Przejdź do koszyka →
            </Link>
          </div>
        </div>
      ) : null}
    </AppShell>
  );
}
