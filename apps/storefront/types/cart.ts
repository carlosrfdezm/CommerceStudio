import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;

  // Preparado para futuras versiones
  variantId?: string;
  variantName?: string;

  notes?: string;

  addedAt: string;
}