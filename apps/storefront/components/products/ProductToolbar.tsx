"use client";

import ProductSearch from "./ProductSearch";

import { useProducts } from "@/hooks/useProducts";

export default function ProductToolbar() {
  const { total } = useProducts();

  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-lg font-semibold">
          Productos
        </h2>

        <p className="text-sm text-muted-foreground">
          {total} producto{total !== 1 ? "s" : ""} encontrado
          {total !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="w-full md:w-80">
        <ProductSearch />
      </div>
    </div>
  );
}