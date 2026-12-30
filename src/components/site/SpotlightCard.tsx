import type { PointerEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card with a soft purple light that follows the pointer. */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={onPointerMove}
      className={cn(
        "spotlight rounded-3xl border border-border bg-card/70 transition-colors duration-500 hover:border-primary/40",
        className,
      )}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
