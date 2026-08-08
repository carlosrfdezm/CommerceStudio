import { products } from "@/data/products";
import type { Product } from "@/types/product";

export class ProductService {
  static getAll(): Product[] {
    return products;
  }

  static getBySlug(
    slug: string
  ): Product | undefined {
    return products.find(
      (product) => product.slug === slug
    );
  }

  static getFeatured(): Product[] {
    return products.filter(
      (product) => product.featured
    );
  }

  static getNewest(
    limit = 8
  ): Product[] {
    return [...products]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  }

  static getBestSellers(
    limit = 8
  ): Product[] {
    // Temporal.
    // Cuando exista la tabla de ventas,
    // este método utilizará salesCount.
    return [...products]
      .sort((a, b) => b.stock - a.stock)
      .slice(0, limit);
  }

  static getByCategory(
    categorySlug: string
  ): Product[] {
    return products.filter(
      (product) =>
        product.category.slug === categorySlug
    );
  }

  static getRelated(
    productId: string,
    categoryId: string,
    limit = 4
  ): Product[] {
    return products
      .filter(
        (product) =>
          product.id !== productId &&
          product.category.id === categoryId &&
          product.active
      )
      .slice(0, limit);
  }
}