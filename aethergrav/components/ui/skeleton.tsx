import { cn } from "@/lib/utils";
import React from "react";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-white/5 border border-white/10 relative overflow-hidden",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/5 to-transparent w-full h-full -translate-x-full animate-[shimmer_2s_infinite]" />
    </div>
  );
}
