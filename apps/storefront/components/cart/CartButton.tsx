"use client";

import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";

interface CartButtonProps {
  onClick?: () => void;
}

export default function CartButton({ onClick }: CartButtonProps) {
  const { totalItems } = useCart();

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative"
      onClick={onClick}
    >
      <ShoppingCart className="h-5 w-5" />

      {totalItems > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
          {totalItems}
        </span>
      )}
    </Button>
  );
}