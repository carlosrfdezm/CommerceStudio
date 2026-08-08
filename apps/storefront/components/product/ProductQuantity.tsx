"use client";

import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface Props {
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  max: number;
}

export default function ProductQuantity({
  quantity,
  setQuantity,
  max,
}: Props) {
  function increase() {
    if (quantity >= max) return;

    setQuantity(quantity + 1);
  }

  function decrease() {
    if (quantity <= 1) return;

    setQuantity(quantity - 1);
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">
        Cantidad
      </p>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={decrease}
          disabled={quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </Button>

        <span className="w-10 text-center text-lg font-semibold">
          {quantity}
        </span>

        <Button
          variant="outline"
          size="icon"
          onClick={increase}
          disabled={quantity >= max}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}