"use client";

import Image from "next/image";
import Link from "next/link";

import { brands } from "@/data/brands";
import SectionHeader from "../shared/SectionHeader";

export default function Brands() {
  return (
    <section className="py-20">
      <div className="container mx-auto">

        <div className="mb-12 text-center">
          <SectionHeader
            title="Marcas destacadas"
            subtitle="Trabajamos con fabricantes reconocidos mundialmente."
          />

          <p className="mt-3 text-muted-foreground">
            Descubre productos de las mejores marcas.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/products?brand=${brand.slug}`}
              className="group flex h-32 items-center justify-center rounded-2xl border bg-background p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Image
                src={brand.image}
                alt={brand.name}
                width={140}
                height={70}
                className="max-h-14 w-auto object-contain grayscale transition duration-300 group-hover:grayscale-0"
              />
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}