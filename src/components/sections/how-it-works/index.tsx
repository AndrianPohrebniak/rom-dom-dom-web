"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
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
    <section id="how" className="scroll-mt-24 overflow-hidden border-b bg-[#faf4ee]">
      <div className="mx-auto max-w-5xl px-4 pt-14 min-[420px]:pt-16 sm:px-6 lg:pt-20">
        <Reveal className="max-w-2xl" y={20}>
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Як навчаємось
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Чотири етапи до посвідчення
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
            Скроль вниз — кожен етап з’являється наступною сходинкою.
          </p>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        className="relative mx-auto max-w-5xl px-4 pb-12 min-[420px]:pl-10 sm:px-6 md:pl-6"
      >
        {/* Мобільна лінія зліва — від 420px */}
        <div className="absolute top-2 bottom-12 left-4 hidden w-px bg-border min-[420px]:block md:hidden">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full origin-top bg-brand"
          />
          <motion.div
            style={{ top: dotTop }}
            className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-brand shadow-[0_0_0_3px_color-mix(in_srgb,var(--brand)_25%,transparent)]"
          />
        </div>

        {/* Desktop лінія по центру */}
        <div className="absolute top-2 bottom-12 left-1/2 hidden w-px -translate-x-1/2 bg-border md:block">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full origin-top bg-brand"
          />
          <motion.div
            style={{ top: dotTop }}
            className="absolute left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-brand shadow-[0_0_0_4px_color-mix(in_srgb,var(--brand)_25%,transparent)]"
          />
        </div>

        <ol className="relative mt-4 space-y-8 md:space-y-10">
          {howItWorks.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isDark = index % 2 === 1;
            const next = howItWorks[index + 1];

            return (
              <li
                key={step.step}
                className="grid min-h-[auto] items-center gap-5 min-[420px]:min-h-[38vh] md:min-h-[46vh] md:grid-cols-2 md:gap-10"
              >
                <motion.article
                  initial={{
                    opacity: 0,
                    y: 36,
                    x: 0,
                    rotate: isLeft ? -1.2 : 1.2,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    x: 0,
                    rotate: isLeft ? -0.6 : 0.6,
                  }}
                  viewport={{ once: false, amount: 0.22 }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "relative isolate overflow-hidden p-5 min-[420px]:p-6 sm:p-7",
                    "rounded-[1.75rem] rounded-tr-[2.75rem]",
                    isDark
                      ? "bg-ink text-white shadow-[0_24px_50px_color-mix(in_srgb,var(--ink)_28%,transparent)]"
                      : "bg-background text-ink shadow-[0_24px_50px_color-mix(in_srgb,var(--brand)_18%,transparent)] ring-1 ring-brand/40",
                    isLeft
                      ? "md:col-start-1 md:row-start-1"
                      : "md:col-start-2 md:row-start-1"
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-8 -top-8 size-28 rotate-12",
                      isDark ? "bg-brand/90" : "bg-brand"
                    )}
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                    }}
                  />

                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -bottom-6 -right-2 select-none text-[6.5rem] leading-none font-extrabold tracking-tighter min-[420px]:text-[7.5rem] sm:text-[9rem]",
                      isDark ? "text-white/5" : "text-brand/20"
                    )}
                  >
                    {step.step}
                  </span>

                  <div className="relative">
                    <div className="mb-5 flex items-end justify-between gap-3">
                      <div>
                        <p
                          className={cn(
                            "mb-2 text-[11px] font-bold tracking-[0.2em] uppercase",
                            isDark ? "text-brand" : "text-brand-ink"
                          )}
                        >
                          Етап {step.step}
                        </p>
                        <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                          {step.title}
                        </h3>
                        <div
                          className={cn(
                            "mt-3 h-1.5 w-16 rounded-full",
                            isDark ? "bg-brand" : "bg-ink"
                          )}
                        />
                      </div>
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 2 + index * 0.15,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className={cn(
                          "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black",
                          isDark
                            ? "bg-brand text-brand-foreground"
                            : "bg-ink text-white"
                        )}
                      >
                        {step.step}
                      </motion.span>
                    </div>

                    <ul className="space-y-2.5">
                      {step.items.map((item, itemIndex) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.35 }}
                          transition={{
                            delay: 0.08 + itemIndex * 0.05,
                            duration: 0.28,
                          }}
                          className={cn(
                            "flex gap-3 rounded-2xl px-3 py-2.5 text-[15px] font-medium leading-snug sm:text-base",
                            isDark
                              ? "bg-white/5 text-white"
                              : "bg-surface text-ink"
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                              "bg-brand text-brand-foreground"
                            )}
                          >
                            {itemIndex + 1}
                          </span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-6 flex items-center gap-2">
                      {next ? (
                        <span
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase",
                            isDark
                              ? "bg-white/10 text-brand"
                              : "bg-ink text-white"
                          )}
                        >
                          далі · {next.step}
                          <ArrowDownRight className="size-3.5" />
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold tracking-wide text-brand-foreground uppercase">
                          готово · права
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "relative mx-auto aspect-square w-full max-w-[220px] min-[420px]:max-w-[260px] sm:max-w-[320px] md:max-w-[380px]",
                    isLeft
                      ? "md:col-start-2 md:row-start-1"
                      : "md:col-start-1 md:row-start-1"
                  )}
                >
                  <motion.div
                    className="relative size-full"
                    animate={{
                      y: [0, -10, 0],
                      rotate: [0, index % 2 === 0 ? 3 : -3, 0],
                      scale: [1, 1.04, 1],
                    }}
                    transition={{
                      duration: 2.4 + index * 0.2,
                      repeat: Infinity,
                      ease: [0.45, 0, 0.55, 1],
                      delay: index * 0.12,
                    }}
                  >
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      unoptimized
                      className="object-contain"
                      sizes="(max-width: 420px) 220px, (max-width: 768px) 260px, 380px"
                    />
                  </motion.div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
