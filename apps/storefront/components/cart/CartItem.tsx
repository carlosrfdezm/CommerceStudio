"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cartStore";
import type { CartItem as CartItemType } from "@/types/cart";

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const removeItem = useCartStore((state) => state.removeItem);

  const lineTotal = item.product.price * item.quantity;

  return (
    <div className="flex gap-4 border-b py-4">
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border bg-muted">
        <Image
          src={
            item.product.images?.[0]?.url ??
            "/images/products/product-demo.jpg"
          }
          alt={
            item.product.images?.[0]?.alt ??
            item.product.name
          }
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-semibold">
            {item.product.name}
          </h3>

          <p className="text-sm text-muted-foreground">
            {item.product.brand.name}
          </p>

          <p className="mt-2 text-sm">
            Precio:
            <span className="ml-1 font-medium">
              {item.product.price.toLocaleString("es-CL", {
                style: "currency",
                currency: "CLP",
              })}
            </span>
          </p>

          <p className="text-sm font-semibold text-primary">
            Subtotal:
            <span className="ml-1">
              {lineTotal.toLocaleString("es-CL", {
                style: "currency",
                currency: "CLP",
              })}
            </span>
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <Button
            size="icon-sm"
            variant="outline"
            onClick={() => decrease(item.product.id)}
          >
            <Minus className="h-4 w-4" />
          </Button>

          <span className="w-8 text-center font-medium">
            {item.quantity}
          </span>

          <Button
            size="icon-sm"
            variant="outline"
            onClick={() => increase(item.product.id)}
          >
            <Plus className="h-4 w-4" />
          </Button>

          <Button
            size="icon-sm"
            variant="ghost"
            className="ml-auto text-red-500 hover:text-red-600"
            onClick={() => removeItem(item.product.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}