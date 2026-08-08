import ProductGrid from "./ProductGrid";

import { ProductService } from "@/services/product/ProductService";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function RelatedProducts({
  product,
}: Props) {
  const related = ProductService.getRelated(
    product.id,
    product.category.id
  );

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="mt-16">
      <h2 className="mb-6 text-2xl font-bold">
        Productos relacionados
      </h2>

      <ProductGrid products={related} />
    </section>
  );
}