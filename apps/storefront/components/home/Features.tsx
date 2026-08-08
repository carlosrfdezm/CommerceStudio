import {
  CreditCard,
  Headphones,
  ShieldCheck,
  Truck,
} from "lucide-react";

import SectionHeader from "@/components/shared/SectionHeader";

const features = [
  {
    icon: Truck,
    title: "Envío rápido",
    description:
      "Entrega segura y rápida a todo el país.",
  },
  {
    icon: CreditCard,
    title: "Pago seguro",
    description:
      "Protegemos todas tus transacciones.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía de calidad",
    description:
      "Productos originales y garantizados.",
  },
  {
    icon: Headphones,
    title: "Soporte 24/7",
    description:
      "Estamos disponibles cuando nos necesites.",
  },
];

export default function Features() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="container mx-auto">

        <SectionHeader
          
          title="¿Por qué comprar con nosotros?"
          subtitle="Trabajamos para ofrecerte una experiencia de compra segura, rápida y confiable."
        />
        
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border bg-background p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-8 w-8" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}