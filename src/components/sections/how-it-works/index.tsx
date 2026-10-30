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
    <section id="how" className="scroll-mt-24 border-b bg-surface">
      <div className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 lg:pt-20">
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

      <div ref={trackRef} className="relative mx-auto max-w-5xl px-4 pb-12 sm:px-6">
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

        <ol className="relative mt-4 space-y-8 md:space-y-10">
          {howItWorks.map((step, index) => {
            const isLeft = index % 2 === 0;
            const isDark = index % 2 === 1;
            const next = howItWorks[index + 1];

            return (
              <li
                key={step.step}
                className="grid min-h-[44vh] items-center gap-6 md:min-h-[46vh] md:grid-cols-2 md:gap-10"
              >
                <motion.article
                  initial={{
                    opacity: 0,
                    y: 48,
                    x: isLeft ? -32 : 32,
                    rotate: isLeft ? -1.5 : 1.5,
                  }}
                  whileInView={{ opacity: 1, y: 0, x: 0, rotate: isLeft ? -0.8 : 0.8 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "relative isolate overflow-hidden p-6 sm:p-7",
                    // кут «квитка» + сильний акцент
                    "rounded-[1.75rem] rounded-tr-[2.75rem]",
                    isDark
                      ? "bg-ink text-white shadow-[0_24px_50px_rgba(20,20,20,0.28)]"
                      : "bg-background text-ink shadow-[0_24px_50px_rgba(255,196,0,0.18)] ring-1 ring-brand/40",
                    isLeft
                      ? "md:col-start-1 md:row-start-1"
                      : "md:col-start-2 md:row-start-1"
                  )}
                >
                  {/* жовтий кут */}
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-8 -top-8 size-28 rotate-12",
                      isDark ? "bg-brand/90" : "bg-brand"
                    )}
                    style={{
                      clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                    }}
                  />

                  {/* гігантський watermark номер */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -bottom-6 -right-2 select-none text-[7.5rem] leading-none font-extrabold tracking-tighter sm:text-[9rem]",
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
                      <span
                        className={cn(
                          "inline-flex size-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black",
                          isDark
                            ? "bg-brand text-brand-foreground"
                            : "bg-ink text-white"
                        )}
                      >
                        {step.step}
                      </span>
                    </div>

                    <ul className="space-y-2.5">
                      {step.items.map((item, itemIndex) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: isLeft ? -10 : 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false, amount: 0.4 }}
                          transition={{
                            delay: 0.1 + itemIndex * 0.06,
                            duration: 0.3,
                          }}
                          className={cn(
                            "flex gap-3 rounded-2xl px-3 py-2.5 text-sm leading-relaxed sm:text-[0.95rem]",
                            isDark
                              ? "bg-white/5 text-white/85"
                              : "bg-surface text-ink/80"
                          )}
                        >
                          <span
                            className={cn(
                              "mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                              isDark
                                ? "bg-brand text-brand-foreground"
                                : "bg-brand text-brand-foreground"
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
                  initial={{
                    opacity: 0,
                    scale: 0.94,
                    x: isLeft ? 24 : -24,
                  }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[320px] md:max-w-[380px]",
                    isLeft
                      ? "md:col-start-2 md:row-start-1"
                      : "md:col-start-1 md:row-start-1"
                  )}
                >
                  <motion.div
                    className="relative size-full"
                    animate={{
                      y: [0, -8, 0],
                      scale: [1, 1.03, 1],
                    }}
                    transition={{
                      duration: 3.6 + index * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                  >
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      unoptimized
                      className="object-contain"
                      sizes="(max-width: 768px) 280px, 380px"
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
