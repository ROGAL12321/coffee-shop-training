import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatMoney } from "@/lib/cartClient";

export function ProductCard(props: { product: Product; onAdd: (id: number) => void }) {
  const { product, onAdd } = props;
  return (
    <div className="card" style={{ padding: 14 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        {product.image_url ? (
          <Image
            className="product-thumb"
            src={product.image_url}
            alt={product.name}
            width={64}
            height={64}
            loading="lazy"
          />
        ) : (
          <div className="thumb" aria-hidden="true" />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
            <Link href={`/${product.id}`} style={{ fontWeight: 800 }}>
              {product.name}
            </Link>
            <span className="badge">{formatMoney(product.price_cents, product.currency)}</span>
          </div>
          <p style={{ margin: "8px 0 0" }}>
            Mini opis. Szczegóły mają HTML pod ćwiczenia bezpieczeństwa (TRAINING).
          </p>
          <div style={{ marginTop: 12, display: "flex", gap: 10, justifyContent: "space-between" }}>
            <Link href={`/${product.id}`} className="nav-link">
              Zobacz
            </Link>
            <button type="button" onClick={() => onAdd(product.id)}>
              Dodaj do koszyka
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

