import Link from "next/link";

const navigation = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Productos",
    href: "/products",
  },
  {
    label: "Categorías",
    href: "/products",
  },
  {
    label: "Marcas",
    href: "/products",
  },
];

export default function Navigation() {
  return (
    <nav className="hidden lg:block">
      <ul className="flex items-center gap-8">
        {navigation.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}