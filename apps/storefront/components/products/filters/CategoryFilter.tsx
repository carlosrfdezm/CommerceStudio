"use client";

import { categories } from "@/data/categories";
import { useProductStore } from "@/store/productStore";

export default function CategoryFilter() {
  const category = useProductStore(
    (state) => state.category
  );

  const setCategory = useProductStore(
    (state) => state.setCategory
  );

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">
        Categorías
      </h3>

      <div className="space-y-2">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="radio"
            name="category"
            checked={category === "all"}
            onChange={() => setCategory("all")}
          />

          <span>Todas</span>
        </label>

        {categories.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-center gap-2"
          >
            <input
              type="radio"
              name="category"
              checked={category === item.slug}
              onChange={() =>
                setCategory(item.slug)
              }
            />

            <span>{item.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}