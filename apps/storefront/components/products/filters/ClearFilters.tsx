"use client";

import { Button } from "@/components/ui/button";
import { useProductStore } from "@/store/productStore";

export default function ClearFilters() {
  const clearFilters = useProductStore(
    (state) => state.clearFilters
  );

  return (
    <Button
      variant="outline"
      className="w-full"
      onClick={clearFilters}
    >
      Limpiar filtros
    </Button>
  );
}