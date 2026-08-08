import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { hero } from "@/data/home";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-2">
        <div className="space-y-8">
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            {hero.badge}
          </span>

          <div className="space-y-5">
            <h1 className="text-5xl font-bold leading-tight lg:text-6xl">
              {hero.title}

              <span className="block text-primary">
                {hero.highlight}
              </span>
            </h1>

            <p className="max-w-xl text-lg text-muted-foreground">
              {hero.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href={hero.primaryButton.href}>
              <Button size="lg">
                {hero.primaryButton.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>

            <Link href={hero.secondaryButton.href}>
              <Button variant="outline" size="lg">
                {hero.secondaryButton.text}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-6">
            {hero.stats.map((item) => (
              <div key={item.label}>
                <h3 className="text-3xl font-bold">
                  {item.value}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[550px]">
          <Image
            src={hero.image}
            alt={hero.title}
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}