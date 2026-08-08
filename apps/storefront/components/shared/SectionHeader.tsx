import Link from "next/link";

import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    href: string;
  };
}

export default function SectionHeader({
  title,
  subtitle,
  action,
}: Props) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 max-w-2xl text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-2 font-medium text-primary transition hover:gap-3"
        >
          {action.label}

          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}