import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  glowColor?: "cyan" | "purple";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, glowColor = "cyan", ...props }, ref) => {
    return (
      <div className="relative group">
        <input
          ref={ref}
          className={cn(
            "flex h-10 w-full rounded-md border border-white/10 bg-black/50 px-3 py-2 text-sm text-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300",
            glowColor === "cyan" 
              ? "focus-visible:ring-neon-cyan/50 focus-visible:border-neon-cyan" 
              : "focus-visible:ring-neon-purple/50 focus-visible:border-neon-purple",
            className
          )}
          {...props}
        />
        {/* Underline glow effect */}
        <div className={cn(
          "absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 transition-all duration-300 group-focus-within:w-full",
          glowColor === "cyan" ? "bg-neon-cyan shadow-[0_0_8px_#00f3ff]" : "bg-neon-purple shadow-[0_0_8px_#bc13fe]"
        )} />
      </div>
    );
  }
);
Input.displayName = "Input";
