export const stats = [
  {
    id: "category",
    value: "B",
    label: "тільки категорія",
    tone: "brand",
    rotate: -2,
  },
  {
    id: "hours",
    value: "40",
    label: "годин практики",
    tone: "ink",
    rotate: 1.5,
  },
  {
    id: "month",
    value: "~1 міс",
    label: "до іспиту в темпі",
    tone: "cream",
    rotate: -1,
  },
  {
    id: "theory",
    value: "98%",
    label: "теорія з 1-го разу",
    tone: "coral",
    rotate: 2,
  },
] as const;

export type StatTone = (typeof stats)[number]["tone"];
