import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductPrice({
  product,
}: Props) {
  const hasDiscount =
    product.compareAtPrice &&
    product.compareAtPrice > product.price;

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-3">
        <span className="text-3xl font-bold">
          ${product.price.toLocaleString()}
        </span>

        {hasDiscount && (
          <span className="text-lg text-muted-foreground line-through">
            ${product.compareAtPrice?.toLocaleString()}
          </span>
        )}
      </div>
    </div>
  );
}