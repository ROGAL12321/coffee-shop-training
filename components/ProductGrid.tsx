import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid(props: { products: Product[]; onAdd: (id: number) => void }) {
  const { products, onAdd } = props;
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}

