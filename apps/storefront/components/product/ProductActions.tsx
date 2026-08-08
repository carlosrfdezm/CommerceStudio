"use client";

import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import type { Product } from "@/types/product";

interface Props {
  product: Product;
  quantity: number;
}

export default function ProductActions({
  product,
  quantity,
}: Props) {
  const { addItem } = useCart();

  function handleAddToCart() {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }

    toast.success(`${quantity} producto(s) agregados al carrito`);
  }

  return (
    <Button
      className="w-full"
      size="lg"
      onClick={handleAddToCart}
      disabled={product.stock === 0}
    >
      <ShoppingCart className="mr-2 h-5 w-5" />
      Agregar al carrito
    </Button>
  );
}