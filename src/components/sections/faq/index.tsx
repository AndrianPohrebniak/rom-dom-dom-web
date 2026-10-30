"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { faq } from "@/constants/faq";
import { cn } from "@/lib/utils";

function FaqItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/80 bg-background shadow-[0_8px_24px_color-mix(in_srgb,var(--ink)_4%,transparent)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40 sm:px-6 sm:py-5"
      >
        <span className="text-base font-medium text-ink">{question}</span>
        <span
          className={cn(
            "inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-ink transition-transform duration-300",
            open && "rotate-45 bg-brand text-brand-foreground"
          )}
        >
          <Plus className="size-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl px-5 pb-5 text-base leading-relaxed font-medium text-ink/75 sm:px-6 sm:pb-6">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-b bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            FAQ
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Короткі відповіді перед записом
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 sm:gap-4">
          {faq.map((item, index) => (
            <Reveal key={item.q} delay={index * 0.04} y={20}>
              <FaqItem
                question={item.q}
                answer={item.a}
                open={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
