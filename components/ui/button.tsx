import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
};

const styles = {
  primary:
    "bg-gradient-to-r from-accent via-accent-2 to-accent-3 text-slate-950 shadow-glow hover:opacity-95",
  secondary:
    "border border-white/20 bg-white/10 text-text backdrop-blur-xl hover:bg-white/15",
  ghost: "text-text/80 hover:bg-white/10 hover:text-text",
};

export function Button({ className, variant = "primary", children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

