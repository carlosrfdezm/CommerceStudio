import Link from "next/link";

import {
  Heart,
  ShoppingCart,
  User,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function HeaderActions() {
  return (
    <div className="flex items-center gap-2">

        <Link href="/account">
            <Button
                variant="ghost"
                size="icon"
            >
                <User className="h-5 w-5" />
            </Button>
        </Link>

      <Button
        variant="ghost"
        size="icon"
        className="relative"
      >
        <Heart className="h-5 w-5" />

        <span
          className="
            absolute
            -right-1
            -top-1
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            bg-primary
            text-[10px]
            font-bold
            text-primary-foreground
          "
        >
          0
        </span>
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="relative"
      >
        <ShoppingCart className="h-5 w-5" />

        <span
          className="
            absolute
            -right-1
            -top-1
            flex
            h-5
            w-5
            items-center
            justify-center
            rounded-full
            bg-primary
            text-[10px]
            font-bold
            text-primary-foreground
          "
        >
          0
        </span>
      </Button>

    </div>
  );
}