import type { ReactNode } from "react";

import { cn } from "~/lib/utils";

interface SplitLayoutProps {
  children: ReactNode;
  className?: string;
}

interface SplitLayoutSectionProps {
  children: ReactNode;
  className?: string;
  hideOnMobile?: boolean;
}

export function SplitLayout({ children, className }: SplitLayoutProps) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-4 p-4 md:grid-cols-2 md:gap-8 md:p-8",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SplitLayoutSection({
  children,
  className,
  hideOnMobile = false,
}: SplitLayoutSectionProps) {
  return (
    <div
      className={cn("min-w-0", hideOnMobile && "hidden md:block", className)}
    >
      {children}
    </div>
  );
}
