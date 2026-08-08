"use client";

import Image from "next/image";

import type { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductGallery({ product }: Props) {
  const image =
    product.images?.[0] ?? {
      url: "/images/products/product-demo.jpg",
      alt: product.name,
    };

  return (
    <div className="space-y-4">
      <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
        <Image
          src={image.url}
          alt={image.alt}
          fill
          priority
          sizes="(max-width:768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}