"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { stats, type StatTone } from "@/constants/stats";
import { cn } from "@/lib/utils";

const toneStyles: Record<
  StatTone,
  { card: string; value: string; label: string; blob: string }
> = {
  brand: {
    card: "bg-brand text-brand-foreground shadow-[0_18px_40px_color-mix(in_srgb,var(--brand)_35%,transparent)]",
    value: "text-brand-foreground",
    label: "text-brand-foreground/75",
    blob: "bg-ink/10",
  },
  ink: {
    card: "bg-ink text-white shadow-[0_18px_40px_color-mix(in_srgb,var(--ink)_28%,transparent)]",
    value: "text-white",
    label: "text-white/65",
    blob: "bg-brand/30",
  },
  cream: {
    card: "bg-accent text-ink ring-1 ring-brand/30 shadow-[0_16px_36px_color-mix(in_srgb,var(--brand)_16%,transparent)]",
    value: "text-ink",
    label: "text-brand-ink",
    blob: "bg-brand/40",
  },
  coral: {
    card: "bg-coral-soft text-ink ring-1 ring-coral/30 shadow-[0_16px_36px_color-mix(in_srgb,var(--coral)_18%,transparent)]",
    value: "text-coral-ink",
    label: "text-coral-ink-muted/80",
    blob: "bg-coral/25",
  },
};

export function Stats() {
  return (
    <section className="relative overflow-hidden border-b bg-background">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-4 size-28 rounded-full bg-brand/20 blur-2xl"
        animate={{ x: [0, 18, 0], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 bottom-0 size-32 rounded-full bg-coral/15 blur-2xl"
        animate={{ y: [0, -14, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-8 min-[420px]:gap-4 sm:px-6 md:grid-cols-4 md:gap-5">
        {stats.map((item, index) => {
          const tone = toneStyles[item.tone];
          const odd = index % 2 === 1;

          return (
            <Reveal key={item.id} delay={index * 0.07} y={28}>
              <motion.article
                className={cn(
                  "relative isolate overflow-hidden p-3 min-[420px]:p-4 sm:p-5",
                  "rounded-[1.4rem]",
                  index === 0 && "rounded-tr-[2.4rem]",
                  index === 1 && "rounded-bl-[2.4rem]",
                  index === 2 && "rounded-br-[2.4rem]",
                  index === 3 && "rounded-tl-[2.4rem]",
                  tone.card,
                  odd ? "md:translate-y-3" : "md:-translate-y-1"
                )}
                style={{ rotate: `${item.rotate}deg` }}
                whileHover={{
                  scale: 1.04,
                  rotate: 0,
                  y: -4,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <motion.span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -right-4 -top-4 size-16 rounded-full",
                    tone.blob
                  )}
                  animate={{ scale: [1, 1.2, 1], x: [0, 6, 0] }}
                  transition={{
                    duration: 2.4 + index * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -bottom-5 -left-3 size-12 rounded-full",
                    tone.blob
                  )}
                  animate={{ y: [0, -8, 0], opacity: [0.5, 0.9, 0.5] }}
                  transition={{
                    duration: 2.8 + index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                />

                <motion.p
                  className={cn(
                    "relative text-3xl font-extrabold tracking-tight sm:text-4xl",
                    tone.value
                  )}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2.2 + index * 0.15,
                    repeat: Infinity,
                    ease: [0.45, 0, 0.55, 1],
                    delay: index * 0.12,
                  }}
                >
                  {item.value}
                </motion.p>
                <p
                  className={cn(
                    "relative mt-1.5 text-xs font-medium leading-snug min-[420px]:text-sm",
                    tone.label
                  )}
                >
                  {item.label}
                </p>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
