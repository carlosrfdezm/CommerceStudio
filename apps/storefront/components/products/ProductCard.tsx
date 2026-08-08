"use client";

import { useCart } from "@/hooks/useCart";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({product}: ProductCardProps) {
  const { addItem } = useCart();
  const hasDiscount =
    product.compareAtPrice &&
    product.compareAtPrice > product.price;

  return (
    <article className="group overflow-hidden rounded-xl border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3 flex gap-2">
            {product.featured && (
              <Badge>NUEVO</Badge>
            )}

            {hasDiscount && (
              <Badge variant="destructive">
                OFERTA
              </Badge>
            )}
          </div>
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {product.category.name}
          </p>

          <h3 className="line-clamp-2 text-lg font-semibold">
            {product.name}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            {product.shortDescription}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">
            ${product.price.toLocaleString("es-CL")}
          </span>

          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.compareAtPrice!.toLocaleString("es-CL")}
            </span>
          )}
        </div>

        <Button className="w-full" onClick={() => addItem(product)}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Agregar al carrito
        </Button>
      </div>
    </article>
  );
}