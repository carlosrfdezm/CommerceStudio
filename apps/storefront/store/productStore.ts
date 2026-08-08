"use client";

import { create } from "zustand";

interface ProductFilterState {
  search: string;

  category: string;

  brand: string;

  sortBy: string;

  minPrice: number | null;

  maxPrice: number | null;

  setSearch: (value: string) => void;

  setCategory: (value: string) => void;

  setBrand: (value: string) => void;

  setSortBy: (value: string) => void;

  setMinPrice: (value: number | null) => void;

  setMaxPrice: (value: number | null) => void;

  clearFilters: () => void;
}

export const useProductStore = create<ProductFilterState>((set) => ({
  search: "",

  category: "all",

  brand: "all",

  sortBy: "featured",

  minPrice: null,

  maxPrice: null,

  setSearch: (search) => set({ search }),

  setCategory: (category) => set({ category }),

  setBrand: (brand) => set({ brand }),

  setSortBy: (sortBy) => set({ sortBy }),

  setMinPrice: (minPrice) => set({ minPrice }),

  setMaxPrice: (maxPrice) => set({ maxPrice }),

  clearFilters: () =>
    set({
      search: "",
      category: "all",
      brand: "all",
      sortBy: "featured",
      minPrice: null,
      maxPrice: null,
    }),
}));