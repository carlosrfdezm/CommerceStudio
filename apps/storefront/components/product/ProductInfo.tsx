"use client";

import { useState } from "react";

import ProductPrice from "./ProductPrice";
import ProductStock from "./ProductStock";
import ProductQuantity from "./ProductQuantity";
import ProductActions from "./ProductActions";

import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductInfo({
  product,
}: Props) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          {product.category.name}
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          {product.name}
        </h1>

        <p className="mt-3 text-muted-foreground">
          {product.shortDescription}
        </p>
      </div>

      <ProductPrice product={product} />

      <ProductStock product={product} />

      <ProductQuantity
        quantity={quantity}
        setQuantity={setQuantity}
        max={product.stock}
      />

      <ProductActions
        product={product}
        quantity={quantity}
      />
    </div>
  );
}