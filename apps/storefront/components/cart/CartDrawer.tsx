"use client";

import { useState } from "react";
import { ShoppingCart } from "lucide-react";

import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import CartSummary from "./CartSummary";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";

export default function CartDrawer() {
  const [open, setOpen] = useState(false);

  const { items, totalItems } = useCart();

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="relative"
        onClick={() => setOpen(true)}
      >
        <ShoppingCart className="h-5 w-5" />

        {totalItems > 0 && (
          <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
            {totalItems}
          </span>
        )}
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Mi carrito</SheetTitle>
          </SheetHeader>

          <div className="mt-6 flex-1 overflow-y-auto">
            {items.length === 0 ? (
              <EmptyCart />
            ) : (
              <div className="flex h-full flex-col">
                <div className="flex-1 space-y-2 overflow-y-auto">
                  {items.map((item) => (
                    <CartItem
                      key={item.product.id}
                      item={item}
                    />
                  ))}
                </div>

                <CartSummary />
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}