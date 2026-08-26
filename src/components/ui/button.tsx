import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,box-shadow,opacity,transform] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.99]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-fg hover:bg-primary-2 shadow-sm",
        primary: "bg-primary text-primary-fg hover:bg-primary-2 shadow-sm",
        vip: "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 shadow-sm",
        ink: "bg-ink text-on-ink hover:bg-ink-2",
        paper: "bg-paper text-fg shadow-[var(--shadow-border)] hover:bg-paper-2 hover:border-primary/40",
        outline: "border border-line-strong bg-paper text-fg hover:bg-paper-2 hover:border-primary hover:text-primary",
        ghost: "text-fg-muted hover:bg-paper-2 hover:text-fg",
        exam: "bg-primary text-primary-fg hover:bg-primary-2",
        record: "bg-record text-on-ink hover:bg-record/90 shadow-sm",
        steel: "bg-primary text-primary-fg hover:bg-primary-2",
        subtle: "bg-primary-light text-primary hover:bg-primary hover:text-white",
      },
      size: {
        default: "h-9.5 rounded-md px-4 text-sm",
        xs: "h-7 rounded-sm px-2.5 text-xs",
        sm: "h-8.5 rounded-md px-3 text-sm",
        lg: "h-11 rounded-lg px-6 text-base font-semibold",
        icon: "size-9 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
