"use client";

import { useMemo } from "react";

import { ProductService } from "@/services/product/ProductService";
import { useProductStore } from "@/store/productStore";

export function useProducts() {
  const {
    search,
    category,
    brand,
    sortBy,
    minPrice,
    maxPrice,
  } = useProductStore();

  const products = ProductService.getAll();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 🔍 Búsqueda
    if (search.trim() !== "") {
      const term = search.toLowerCase();

      result = result.filter((product) =>
        product.name.toLowerCase().includes(term)
      );
    }

    // 🏷 Categoría
    if (category !== "all") {
      result = result.filter(
        (product) =>
          product.category.slug === category
      );
    }

    // 🏢 Marca
    if (brand !== "all") {
      result = result.filter(
        (product) =>
          product.brand.slug === brand
      );
    }

    // 💰 Precio mínimo
    if (minPrice !== null) {
      result = result.filter(
        (product) =>
          product.price >= minPrice
      );
    }

    // 💰 Precio máximo
    if (maxPrice !== null) {
      result = result.filter(
        (product) =>
          product.price <= maxPrice
      );
    }

    // Ordenamiento
    switch (sortBy) {
      case "price-asc":
        result.sort(
          (a, b) => a.price - b.price
        );
        break;

      case "price-desc":
        result.sort(
          (a, b) => b.price - a.price
        );
        break;

      case "name":
        result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "featured":
      default:
        result.sort(
          (a, b) =>
            Number(b.featured) -
            Number(a.featured)
        );
    }

    return result;
  }, [
    products,
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  return {
    products: filteredProducts,
    total: filteredProducts.length,
  };
}