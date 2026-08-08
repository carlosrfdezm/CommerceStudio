import { notFound } from "next/navigation";

import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import { ProductService } from "@/services/product/ProductService";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({
  params,
}: Props) {
  const { slug } = await params;

  const product = ProductService.getBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery product={product} />

        <ProductInfo product={product} />
      </div>
    </main>
  );

  <>
  <section className="grid gap-12 lg:grid-cols-2">
    <ProductGallery product={product} />

    <ProductInfo product={product} />
  </section>

  <RelatedProducts product={product} />
</>
}