"use client";

import ProductCard from "./ProductCard";

import { useProducts } from "@/hooks/useProducts";

export default function ProductGrid() {
  const { products } = useProducts();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}