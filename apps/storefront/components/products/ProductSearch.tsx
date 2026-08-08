"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { useProductStore } from "@/store/productStore";

export default function ProductSearch() {
  const search = useProductStore(
    (state) => state.search
  );

  const setSearch = useProductStore(
    (state) => state.setSearch
  );

  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

      <Input
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
        placeholder="Buscar productos..."
        className="pl-10"
      />
    </div>
  );
}