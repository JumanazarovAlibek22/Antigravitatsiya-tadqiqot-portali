import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: "cyan" | "purple" | "none";
}

export function Card({ className, glowColor = "none", children, ...props }: CardProps) {
  const glowStyles = {
    cyan: "hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,243,255,0.2)]",
    purple: "hover:border-neon-purple/50 hover:shadow-[0_0_15px_rgba(188,19,254,0.2)]",
    none: "",
  };

  return (
    <div
      className={cn(
        "relative rounded-xl border border-white/10 bg-black/40 backdrop-blur-md p-6 transition-all duration-300",
        glowStyles[glowColor],
        className
      )}
      {...props}
    >
      {/* Subtle top reflection */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {children}
    </div>
  );
}
