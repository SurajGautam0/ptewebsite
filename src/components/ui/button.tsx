import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[background-color,color,box-shadow,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-fg hover:bg-primary-2",
        ink: "bg-ink text-on-ink hover:bg-ink-2",
        paper: "bg-paper text-fg shadow-[var(--shadow-border)] hover:bg-paper-2",
        outline: "border border-line-strong bg-paper text-fg hover:bg-paper-2",
        ghost: "text-fg-muted hover:bg-paper hover:text-fg",
        exam: "bg-primary text-primary-fg hover:bg-primary-2",
        record: "bg-record text-on-ink hover:bg-record/90",
        steel: "bg-primary text-primary-fg hover:bg-primary-2",
      },
      size: {
        default: "h-10 rounded-xs px-4 text-sm",
        sm: "h-9 rounded-xs px-3.5 text-sm",
        lg: "h-11 rounded-xs px-7 text-base",
        icon: "size-10 rounded-xs",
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
