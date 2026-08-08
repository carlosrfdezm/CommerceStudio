import ProductGrid from "@/components/products/ProductGrid";
import ProductSearch from "@/components/products/ProductSearch";
import ProductFilters from "@/components/products/filters/ProductFilters";

export default function ProductsPage() {
  return (
    <main className="container mx-auto py-10">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <ProductFilters />

        <div>
          <div className="mb-8">
            <ProductSearch />
          </div>

          <ProductGrid />
        </div>
      </div>
    </main>
  );
}