import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { categories } from "@/data/categories";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Categories() {
  return (
    <section className="container mx-auto py-20">

      <div className="mb-10 flex items-end justify-between">
        <div>
          <SectionHeader
            
            title="Explora nuestras categorías"
            subtitle="Encuentra fácilmente lo que estás buscando."
          />

          <p className="mt-2 text-muted-foreground">
            Encuentra fácilmente los productos que estás buscando.
          </p>
        </div>

        <Link
          href="/categories"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Ver todas

          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {categories.map((category) => (

          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            className="group overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-xl"
          >

            <div className="relative h-60 overflow-hidden">

              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

            </div>

            <div className="space-y-3 p-6">

              <h3 className="text-2xl font-semibold">
                {category.name}
              </h3>

              <p className="text-sm text-muted-foreground">
                {category.description}
              </p>

              <span className="inline-flex items-center gap-2 text-primary font-medium">

                Explorar

                <ArrowRight className="h-4 w-4" />

              </span>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}