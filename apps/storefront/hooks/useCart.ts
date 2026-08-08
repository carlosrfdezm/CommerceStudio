"use client";

import { useCartStore } from "@/store/cartStore";
import type { Product } from "@/types/product";

export function useCart() {
  const items = useCartStore((state) => state.items);

  const addItem = useCartStore((state) => state.addItem);

  const removeItem = useCartStore((state) => state.removeItem);

  const increase = useCartStore((state) => state.increase);

  const decrease = useCartStore((state) => state.decrease);

  const clear = useCartStore((state) => state.clear);

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = items.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  return {
    items,

    addItem,

    removeItem,

    increase,

    decrease,

    clear,

    totalItems,

    subtotal,
  };
}