import { cn } from "@/lib/utils";

type PriceProps = {
  amount: number;
  oldAmount?: number;
  currency?: string;
  period?: string;
  className?: string;
  inverted?: boolean;
};

function formatAmount(value: number) {
  return value.toLocaleString("uk-UA");
}

export function Price({
  amount,
  oldAmount,
  currency = "грн",
  period,
  className,
  inverted = false,
}: PriceProps) {
  const hasDiscount =
    typeof oldAmount === "number" && oldAmount > amount;

  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      {hasDiscount && (
        <span
          className={cn(
            "text-base line-through decoration-brand/60",
            inverted ? "text-white/50" : "text-muted-foreground"
          )}
        >
          {formatAmount(oldAmount)} {currency}
        </span>
      )}
      <span
        className={cn(
          "text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        {formatAmount(amount)}{" "}
        <span className="text-xl font-medium">{currency}</span>
      </span>
      {period ? (
        <span
          className={cn(
            "text-sm",
            inverted ? "text-white/60" : "text-muted-foreground"
          )}
        >
          / {period}
        </span>
      ) : null}
    </div>
  );
}
