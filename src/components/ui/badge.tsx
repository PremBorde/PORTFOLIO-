import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean;
}

function Badge({ className, active, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "cursor-pointer rounded-full border px-4 py-2 text-sm transition-all",
        active
          ? "border-white bg-white text-black"
          : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/20 hover:text-white",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
