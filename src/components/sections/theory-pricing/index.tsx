"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { Price } from "@/components/price";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/constants/links";
import { prices } from "@/constants/prices";
import { theoryIncludes, theoryBgDecor } from "@/constants/theory";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

function TheoryBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {theoryBgDecor.map((item, index) => (
        <motion.div
          key={`${item.src}-${index}`}
          className={cn("absolute", item.className)}
          animate={{
            y: [0, item.y, 0],
            x: [0, index % 2 === 0 ? 12 : -12, 0],
            rotate: [0, item.rotate, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1],
            delay: index * 0.12,
          }}
        >
          <Image
            src={item.src}
            alt=""
            width={220}
            height={220}
            unoptimized
            className="h-auto w-full object-contain"
          />
        </motion.div>
      ))}
    </div>
  );
}

export function TheoryPricing() {
  return (
    <section
      id="theory"
      className="relative scroll-mt-24 overflow-hidden border-b bg-surface"
    >
      <TheoryBackground />

      <div className="relative z-[1] mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div>
            <Reveal x={-24}>
              <div className="flex items-start gap-4">
                <div className="min-w-0 flex-1">
                  <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
                    Теорія
                  </p>
                  <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Курс теорії — лише за{" "}
                    {prices.theory.amount.toLocaleString("uk-UA")} грн
                  </h2>
                  <p className="mt-4 max-w-md text-muted-foreground">
                    Якщо хочеш скласти теоретичний іспит з першого разу — це
                    для тебе. Формат обираєш сам: додаток або клас на Сихові.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-full bg-ink px-3.5 py-1.5 text-xs font-bold text-white">
                      Online · вебдодаток
                    </span>
                    <span className="rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-brand-foreground">
                      Offline · Сихівська, 20
                    </span>
                  </div>
                </div>

                <motion.div
                  aria-hidden
                  className="relative mt-1 hidden w-28 shrink-0 sm:block md:w-36"
                  animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
                  transition={{
                    duration: 2.1,
                    repeat: Infinity,
                    ease: [0.45, 0, 0.55, 1],
                  }}
                >
                  <Image
                    src="/theory/flexibility.svg"
                    alt=""
                    width={144}
                    height={144}
                    unoptimized
                    className="h-auto w-full drop-shadow-sm"
                  />
                </motion.div>
              </div>
            </Reveal>

            <Reveal delay={0.1} y={20} className="mt-8">
              <div className="overflow-hidden rounded-[1.5rem] bg-background shadow-[0_16px_40px_rgba(20,20,20,0.08)] ring-1 ring-border">
                <div className="flex items-start justify-between gap-3 border-b px-4 py-3 sm:px-5">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-brand-ink uppercase">
                      Offline · локація
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink">
                      {links.address}
                    </p>
                  </div>
                  <a
                    href={links.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-xs font-bold text-brand-ink underline-offset-2 hover:underline"
                  >
                    Відкрити в Maps
                  </a>
                </div>
                <iframe
                  title="Локація автошколи Romdomdom — Сихівська, 20"
                  src={links.mapsEmbed}
                  className="h-52 w-full border-0 sm:h-60"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} x={24}>
            <div className="relative overflow-hidden rounded-[1.75rem] rounded-tr-[2.75rem] bg-ink p-6 text-white shadow-[0_24px_60px_rgba(20,20,20,0.22)] sm:p-8">
              <div
                className="pointer-events-none absolute -right-6 -top-6 size-32 bg-brand"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
              />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute right-2 top-2 z-[1] w-12 sm:right-3 sm:top-3 sm:w-14"
                animate={{ y: [0, -5, 0], rotate: [0, 6, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: [0.45, 0, 0.55, 1],
                }}
              >
                <Image
                  src="/theory/innovation.svg"
                  alt=""
                  width={56}
                  height={56}
                  unoptimized
                  className="h-auto w-full drop-shadow-sm"
                />
              </motion.div>
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-8 -left-2 text-[8rem] font-extrabold leading-none text-white/5"
              >
                3k
              </span>

              <p className="relative text-[11px] font-bold tracking-[0.18em] text-brand uppercase">
                {prices.theory.title}
              </p>
              <Price
                className="relative mt-3"
                amount={prices.theory.amount}
                oldAmount={prices.theory.oldAmount}
                period={prices.theory.period}
                inverted
              />

              <ul className="relative mt-6 space-y-2">
                {theoryIncludes.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white/85"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 flex flex-wrap gap-3">
                <a
                  href={links.buyCourse}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-full bg-brand px-5 font-semibold text-brand-foreground hover:bg-brand/90"
                  )}
                >
                  Придбати курс
                </a>
                <button
                  type="button"
                  onClick={openLeadDialog}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 rounded-full border border-white/35 bg-transparent font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                  )}
                >
                  Залишити заявку
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
