"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import ProductCard from "@/components/products/ProductCard";

import type { Product } from "@/types/product";
import SectionHeader from "../shared/SectionHeader";

interface Props {
  title: string;
  products: Product[];
  autoplay?: boolean;
}

export default function ProductCarousel({
  title,
  products,
  autoplay = false,
}: Props) {
  const plugin = useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: true,
      stopOnMouseEnter: true,
    })
  );

  return (
    <section className="py-12">
      <div className="container mx-auto">
        <SectionHeader
          title={title}
          action={{
            label: "Ver todos",
            href: "/products",
          }}
    />

        <Carousel
          plugins={autoplay ? [plugin.current] : []}
          opts={{
            align: "start",
            loop: true,
            dragFree: true,
          }}
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem
                key={product.id}
                className="basis-full sm:basis-1/2 lg:basis-1/4"
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />

          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}