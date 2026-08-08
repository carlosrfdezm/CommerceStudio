import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function PromoBanner() {
  return (
    <section className="py-20">
      <div className="container mx-auto">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary/80">
          <div className="grid items-center gap-10 px-10 py-12 lg:grid-cols-2">

            <div className="space-y-6 text-primary-foreground">

              <span className="inline-flex rounded-full bg-white/20 px-4 py-2 text-sm">
                🔥 Oferta especial
              </span>

              <h2 className="text-4xl font-bold lg:text-5xl">
                Hasta 40% de descuento
              </h2>

              <p className="max-w-lg text-lg opacity-90">
                Aprovecha nuestras promociones exclusivas en
                tecnología, moda y mucho más.
              </p>

              <Link href="/products">
                <Button
                  variant="secondary"
                  size="lg"
                >
                  Comprar ahora

                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

            </div>

            <div className="relative h-[320px]">
              <Image
                src="/images/home/promo.png"
                alt="Promoción"
                fill
                className="object-contain"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}