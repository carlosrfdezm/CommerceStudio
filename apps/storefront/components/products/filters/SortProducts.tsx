"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useProductStore } from "@/store/productStore";

export default function SortProducts() {
  const sortBy = useProductStore(
    (state) => state.sortBy
  );

  const setSortBy = useProductStore(
    (state) => state.setSortBy
  );

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">
        Ordenar por
      </h3>

      <Select
        value={sortBy}
        onValueChange={setSortBy}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="featured">
            Destacados
          </SelectItem>

          <SelectItem value="price-asc">
            Precio: menor a mayor
          </SelectItem>

          <SelectItem value="price-desc">
            Precio: mayor a menor
          </SelectItem>

          <SelectItem value="name">
            Nombre (A-Z)
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}