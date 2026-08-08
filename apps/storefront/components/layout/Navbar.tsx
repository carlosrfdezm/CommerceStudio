import Link from "next/link";

import Container from "./Container";

import { Logo } from "@/components/ui/logo";
import { navigation } from "@/config/navigation";
import CartDrawer from "@/components/cart/CartDrawer";

export default function Navbar() {
  return (
    <header className="border-b bg-white">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <nav className="flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <CartDrawer />
        </div>
      </Container>
    </header>
  );
}