"use client";

import { Reveal } from "@/components/motion/reveal";

const stats = [
  { value: "B", label: "тільки категорія" },
  { value: "40", label: "годин практики" },
  { value: "~1 міс", label: "до іспиту в темпі" },
  { value: "98%", label: "теорія з 1-го разу" },
] as const;

export function Stats() {
  return (
    <section className="border-b bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 md:gap-8 md:py-12">
        {stats.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.06}>
            <div className="text-center md:text-left">
              <p className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
