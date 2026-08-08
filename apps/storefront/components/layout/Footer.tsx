import Link from "next/link";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">

      <div className="container mx-auto grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">

        <div className="space-y-4">
          <h3 className="text-2xl font-bold">
            CommerceStudio
          </h3>

          <p className="text-sm leading-6 text-muted-foreground">
            Tu tienda online con productos de calidad,
            compras seguras y una experiencia simple.
          </p>

          <div className="flex gap-3">

            <Link
              href="#"
              className="rounded-full border p-2 transition hover:bg-primary hover:text-primary-foreground"
            >
              <FaFacebook className="h-4 w-4" />
            </Link>

            <Link
              href="#"
              className="rounded-full border p-2 transition hover:bg-primary hover:text-primary-foreground"
            >
              <FaInstagram className="h-4 w-4" />
            </Link>

            <Link
              href="#"
              className="rounded-full border p-2 transition hover:bg-primary hover:text-primary-foreground"
            >
              <FaLinkedin className="h-4 w-4" />
            </Link>

          </div>
        </div>


        <div>
          <h4 className="mb-4 font-semibold">
            Tienda
          </h4>

          <ul className="space-y-3 text-sm text-muted-foreground">

            <li>
              <Link href="/products">
                Productos
              </Link>
            </li>

            <li>
              <Link href="/products">
                Categorías
              </Link>
            </li>

            <li>
              <Link href="/products">
                Ofertas
              </Link>
            </li>

          </ul>
        </div>


        <div>
          <h4 className="mb-4 font-semibold">
            Ayuda
          </h4>

          <ul className="space-y-3 text-sm text-muted-foreground">

            <li>
              <Link href="#">
                Contacto
              </Link>
            </li>

            <li>
              <Link href="#">
                Preguntas frecuentes
              </Link>
            </li>

            <li>
              <Link href="#">
                Envíos y devoluciones
              </Link>
            </li>

          </ul>
        </div>


        <div>
          <h4 className="mb-4 font-semibold">
            Legal
          </h4>

          <ul className="space-y-3 text-sm text-muted-foreground">

            <li>
              <Link href="#">
                Privacidad
              </Link>
            </li>

            <li>
              <Link href="#">
                Términos y condiciones
              </Link>
            </li>

          </ul>
        </div>

      </div>


      <div className="border-t">
        <div className="container mx-auto flex flex-col gap-3 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} CommerceStudio.
            Todos los derechos reservados.
          </p>

          <p>
            Diseñado con Next.js
          </p>

        </div>
      </div>

    </footer>
  );
}