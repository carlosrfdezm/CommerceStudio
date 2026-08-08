import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Newsletter() {
  return (
    <section className="py-20">
      <div className="container mx-auto">

        <div className="rounded-3xl bg-muted/50 px-6 py-12 md:px-12">

          <SectionHeader
            
            title="Suscríbete a nuestro boletín"
            subtitle="Recibe novedades, promociones exclusivas y recomendaciones directamente en tu correo."
          />

          <form className="mx-auto flex max-w-xl flex-col gap-4 sm:flex-row">
            
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />

              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="h-12 w-full rounded-xl border bg-background pl-12 pr-4 outline-none transition focus:ring-2 focus:ring-primary"
              />
            </div>

            <Button
              size="lg"
              className="h-12 rounded-xl"
            >
              Suscribirme
            </Button>

          </form>

        </div>

      </div>
    </section>
  );
}