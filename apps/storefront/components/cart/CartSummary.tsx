"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { ArrowRight } from "lucide-react";

export default function CartSummary() {
  const { subtotal, totalItems } = useCart();

  const shipping = subtotal >= 50000 || subtotal === 0 ? 0 : 4990;

  const discount = 0;

  const total = subtotal + shipping - discount;

  const formatPrice = (value: number) =>
    value.toLocaleString("es-CL", {
      style: "currency",
      currency: "CLP",
    });

  return (
    <div className="border-t bg-background pt-6">
      <h3 className="mb-4 text-lg font-semibold">
        Resumen del pedido
      </h3>

      <div className="space-y-3 text-sm">

        <div className="flex justify-between">
          <span>Productos</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Envío</span>

          {shipping === 0 ? (
            <span className="font-medium text-green-600">
              Gratis
            </span>
          ) : (
            <span>{formatPrice(shipping)}</span>
          )}
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Descuento</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}

        <div className="my-3 border-t" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      <Button
        className="mt-6 w-full"
        size="lg"
        >
        Finalizar compra
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}