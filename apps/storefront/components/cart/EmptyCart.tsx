"use client";

import { ShoppingCart } from "lucide-react";

export default function EmptyCart() {
  return (
    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
      <ShoppingCart className="mb-4 h-14 w-14 text-gray-300" />

      <h3 className="text-lg font-semibold">
        Tu carrito está vacío
      </h3>

      <p className="mt-2 text-sm text-muted-foreground">
        Agrega algunos productos para comenzar tu compra.
      </p>
    </div>
  );
}