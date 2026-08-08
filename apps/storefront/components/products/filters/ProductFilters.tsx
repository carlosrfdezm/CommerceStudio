"use client";

import CategoryFilter from "./CategoryFilter";
import BrandFilter from "./BrandFilter";
import PriceFilter from "./PriceFilter";
import SortProducts from "./SortProducts";
import ClearFilters from "./ClearFilters";

export default function ProductFilters() {
  return (
    <aside className="sticky top-24 space-y-6 rounded-xl border bg-background p-5">
      <CategoryFilter />

      <BrandFilter />

      <PriceFilter />

      <SortProducts />

      <ClearFilters />
    </aside>
  );
}