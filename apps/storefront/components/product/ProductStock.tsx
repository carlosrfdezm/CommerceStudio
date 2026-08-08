import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductStock({
  product,
}: Props) {
  const available = product.stock > 0;

  return (
    <div>
      {available ? (
        <span className="text-green-600 font-medium">
          ✓ En stock ({product.stock} disponibles)
        </span>
      ) : (
        <span className="text-red-600 font-medium">
          Sin stock
        </span>
      )}
    </div>
  );
}
