"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "cyan" | "purple" | "ghost";
  size?: "default" | "sm" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "cyan", size = "default", children, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center font-medium tracking-widest uppercase transition-all duration-300 rounded-md overflow-hidden focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      cyan: "text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/10 hover:neon-border-cyan",
      purple: "text-neon-purple border border-neon-purple/50 hover:bg-neon-purple/10 hover:neon-border-purple",
      ghost: "text-gray-300 hover:text-white hover:bg-white/5",
    };

    const sizes = {
      default: "px-6 py-2.5 text-sm",
      sm: "px-3 py-1.5 text-xs",
      lg: "px-8 py-3 text-base",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10">{children as React.ReactNode}</span>
        {variant !== "ghost" && (
          <span className={cn(
            "absolute inset-0 z-0 opacity-0 transition-opacity duration-300 hover:opacity-100",
            variant === "cyan" ? "bg-neon-cyan/5" : "bg-neon-purple/5"
          )} />
        )}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
