import { cn } from "@/lib/utils";
import { ChildrenProps } from "@/types/common";

interface SectionProps extends ChildrenProps {
  className?: string;
}

export default function Section({
  children,
  className,
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        className
      )}
    >
      {children}
    </section>
  );
}