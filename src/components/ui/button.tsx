import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-otlob-ember text-white shadow-brand hover:brightness-95 active:scale-[0.98]",
        secondary:
          "bg-white/80 text-otlob-ink border border-white/60 shadow-floating hover:bg-white active:scale-[0.98]",
        ghost: "bg-transparent text-otlob-ink/70 hover:text-otlob-ink hover:bg-white/40"
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-5 py-3 text-sm md:text-base",
        lg: "px-6 py-3.5 text-base md:text-lg"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonStyles> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return <Component className={clsx(buttonStyles({ variant, size }), className)} {...props} />;
}
