import type { CartItem, Product } from "@/lib/types";
import { calcCartTotal, formatMoney } from "@/lib/cartClient";

export function CartTable(props: {
  items: CartItem[];
  products: Product[];
  onQty: (productId: number, qty: number) => void;
}) {
  const { items, products, onQty } = props;
  const byId = new Map(products.map((p) => [p.id, p] as const));
  const currency = products[0]?.currency ?? "PLN";
  const total = calcCartTotal(items, products);

  return (
    <div className="card" style={{ padding: 14 }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "10px 8px", borderBottom: "1px solid rgba(15,23,42,0.08)" }}>
              Produkt
            </th>
            <th style={{ textAlign: "right", padding: "10px 8px", borderBottom: "1px solid rgba(15,23,42,0.08)" }}>
              Cena
            </th>
            <th style={{ textAlign: "center", padding: "10px 8px", borderBottom: "1px solid rgba(15,23,42,0.08)" }}>
              Ilość
            </th>
            <th style={{ textAlign: "right", padding: "10px 8px", borderBottom: "1px solid rgba(15,23,42,0.08)" }}>
              Suma
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => {
            const p = byId.get(it.productId);
            if (!p) return null;
            const line = p.price_cents * it.qty;
            return (
              <tr key={it.productId}>
                <td style={{ padding: "10px 8px" }}>{p.name}</td>
                <td style={{ padding: "10px 8px", textAlign: "right" }}>
                  {formatMoney(p.price_cents, p.currency)}
                </td>
                <td style={{ padding: "10px 8px", textAlign: "center" }}>
                  <input
                    inputMode="numeric"
                    style={{ width: 90, textAlign: "center" }}
                    value={String(it.qty)}
                    onChange={(e) => onQty(it.productId, Number(e.target.value))}
                  />
                </td>
                <td style={{ padding: "10px 8px", textAlign: "right" }}>{formatMoney(line, p.currency)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={3} style={{ padding: "12px 8px", textAlign: "right", fontWeight: 700 }}>
              Razem
            </td>
            <td style={{ padding: "12px 8px", textAlign: "right", fontWeight: 700 }}>
              {formatMoney(total, currency)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

