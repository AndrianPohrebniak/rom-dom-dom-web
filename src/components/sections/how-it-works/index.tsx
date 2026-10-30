"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { howItWorks } from "@/constants/how-it-works";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how" className="scroll-mt-24 border-b bg-surface">
      <div className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 lg:pt-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Як навчаємось
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Чотири етапи до посвідчення
          </h2>
          <p className="mt-4 text-muted-foreground">
            Скроль вниз — кожен етап з’являється наступною сходинкою.
          </p>
        </Reveal>
      </div>

      <div ref={trackRef} className="relative mx-auto max-w-4xl px-4 pb-12 sm:px-6">
        {/* Лінія + точка, що скролиться */}
        <div className="absolute top-2 bottom-12 left-1/2 hidden w-px -translate-x-1/2 bg-border md:block">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full origin-top bg-brand"
          />
          <motion.div
            style={{ top: dotTop }}
            className="absolute left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-brand shadow-[0_0_0_4px_rgba(255,196,0,0.25)]"
          />
        </div>

        <ol className="relative mt-4 space-y-3 md:space-y-4">
          {howItWorks.map((step, index) => {
            const isLeft = index % 2 === 0;

            return (
              <li
                key={step.step}
                className={cn(
                  "flex min-h-[36vh] items-center md:min-h-[38vh]",
                  isLeft ? "justify-start" : "justify-end"
                )}
              >
                <motion.article
                  initial={{
                    opacity: 0,
                    y: 40,
                    x: isLeft ? -28 : 28,
                  }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: false, amount: 0.35 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative w-full max-w-md rounded-3xl border border-brand/25 bg-background p-5 shadow-[0_14px_36px_rgba(20,20,20,0.07)] sm:p-6 md:w-[48%]"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-brand text-sm font-bold text-brand-foreground shadow-[0_8px_20px_rgba(255,196,0,0.35)]">
                      {step.step}
                    </span>
                    <h3 className="text-lg font-semibold text-ink sm:text-xl">
                      {step.title}
                    </h3>
                  </div>

                  <ul className="space-y-2">
                    {step.items.map((item, itemIndex) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: isLeft ? -8 : 8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.4 }}
                        transition={{
                          delay: 0.08 + itemIndex * 0.05,
                          duration: 0.28,
                        }}
                        className="border-l-2 border-brand/50 pl-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  {index < howItWorks.length - 1 ? (
                    <p className="mt-4 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      далі · етап {howItWorks[index + 1].step}
                    </p>
                  ) : (
                    <p className="mt-4 text-xs font-medium tracking-wide text-brand-ink uppercase">
                      готово · посвідчення водія
                    </p>
                  )}
                </motion.article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
