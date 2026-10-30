import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Єдина кнопка проєкту.
 * variant — колір / стиль; size — розмір.
 * Ховер: легкий scale + cursor-pointer на всіх варіантах.
 */
const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center gap-1.5",
    "border border-transparent bg-clip-padding font-medium whitespace-nowrap select-none",
    "cursor-pointer outline-none transition-all duration-200",
    "hover:scale-[1.03] active:scale-[0.97]",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50 disabled:hover:scale-100",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        /** Жовтий brand CTA */
        brand:
          "bg-brand text-brand-foreground shadow-[0_10px_28px_color-mix(in_srgb,var(--brand)_35%,transparent)] hover:bg-brand/90",
        /** Темний ink CTA */
        ink: "bg-ink text-white hover:bg-ink/90",
        /** Світлий outline */
        outline:
          "border-ink/15 bg-background text-ink hover:border-ink/25 hover:bg-muted",
        /** Outline на темному фоні */
        outlineDark:
          "border-white/35 bg-transparent text-white hover:border-white hover:bg-white hover:text-ink",
        /** М’який вторинний */
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "bg-transparent text-ink hover:bg-muted",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        link: "border-transparent bg-transparent text-primary underline-offset-4 hover:scale-100 hover:underline",
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
      },
      size: {
        default: "h-9 rounded-full px-4 text-[15px]",
        sm: "h-8 rounded-full px-3 text-xs",
        lg: "h-11 rounded-full px-5 text-base font-semibold",
        xl: "h-12 rounded-full px-6 text-base font-semibold",
        icon: "size-10 rounded-full",
        "icon-sm": "size-8 rounded-full",
        "icon-lg": "size-12 rounded-full",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "lg",
    },
  }
);

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    className?: string;
  };

function Button({
  className,
  variant = "brand",
  size = "lg",
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };
