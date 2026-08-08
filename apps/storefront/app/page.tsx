import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import ProductCarousel from "@/components/home/ProductCarousel";

import { ProductService } from "@/services/product/ProductService";
import Features from "@/components/home/Features";
import Brands from "@/components/home/Brands";
import PromoBanner from "@/components/home/PromoBanner";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Categories />

      <ProductCarousel
        title="Productos destacados"
        products={ProductService.getFeatured()}
        autoplay
      />
      <PromoBanner />

      <ProductCarousel
        title="Más vendidos"
        products={ProductService.getBestSellers()}
        autoplay
      />

      <ProductCarousel
        title="Novedades"
        products={ProductService.getNewest()}
        autoplay
      />
      <Features />

      <Brands />

      <Newsletter />
    </>
  );
}