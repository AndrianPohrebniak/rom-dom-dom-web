"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { Price } from "@/components/price";
import { buttonVariants } from "@/components/ui/button";
import { prices } from "@/constants/prices";
import {
  practiceIncludes,
  fullIncludes,
  extraLessonIncludes,
  practiceSideIcons,
} from "@/constants/practice";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

function SideIcons() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      {practiceSideIcons.map((icon, index) => (
        <motion.div
          key={`${icon.src}-${index}`}
          className={cn(
            "absolute opacity-30",
            icon.side === "left" ? "left-4 xl:left-8" : "right-4 xl:right-8"
          )}
          style={{ top: icon.top, width: icon.size, height: icon.size }}
          animate={{
            rotate: icon.side === "left" ? [0, 360] : [0, -360],
            y: [0, index % 2 === 0 ? -12 : 12, 0],
          }}
          transition={{
            rotate: {
              duration: icon.duration,
              repeat: Infinity,
              ease: "linear",
            },
            y: {
              duration: 3.2 + index * 0.25,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Image
            src={icon.src}
            alt=""
            width={icon.size}
            height={icon.size}
            unoptimized
            className="size-full"
          />
        </motion.div>
      ))}
    </div>
  );
}

export function PracticePricing() {
  return (
    <section
      id="practice"
      className="relative scroll-mt-24 overflow-hidden border-b bg-background"
    >
      <SideIcons />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Практика
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            40 годин за кермом — і можна здавати
          </h2>
          <p className="mt-4 text-muted-foreground">
            Бронюй заняття в додатку. Авто приїздить до тебе. Додаткові уроки —
            якщо треба ще прокататись.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {/* Практичний курс */}
          <Reveal x={-20}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-bl-[2.5rem] bg-surface p-6 ring-1 ring-ink/8 sm:p-7">
              <div className="absolute -left-6 top-8 h-24 w-3 -rotate-12 rounded-full bg-brand" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-brand-ink uppercase">
                Курс
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                {prices.practice.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Лише практика після теорії
              </p>
              <Price
                className="mt-5"
                amount={prices.practice.amount}
                period={prices.practice.period}
              />
              <ul className="mt-6 flex-1 space-y-2">
                {practiceIncludes.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl bg-background/80 px-3 py-2 text-sm text-ink/80"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openLeadDialog}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "mt-7 h-11 rounded-full border-ink/20"
                )}
              >
                Записатися на практику
              </button>
            </article>
          </Reveal>

          {/* Повний шлях — dark unusual */}
          <Reveal delay={0.06}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-tr-[2.75rem] bg-ink p-6 text-white shadow-[0_24px_50px_rgba(20,20,20,0.25)] sm:p-7 lg:-translate-y-3">
              <div
                className="pointer-events-none absolute -right-4 -top-4 size-28 bg-brand"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-4 -left-1 text-[6.5rem] font-extrabold leading-none text-white/5"
              >
                40
              </span>
              <p className="relative text-[11px] font-bold tracking-[0.18em] text-brand uppercase">
                Топ вибір
              </p>
              <h3 className="relative mt-2 text-2xl font-extrabold tracking-tight">
                {prices.full.title}
              </h3>
              <p className="relative mt-1 text-sm text-white/65">
                Теорія + 40 годин практики
              </p>
              <Price
                className="relative mt-5"
                amount={prices.full.amount}
                oldAmount={prices.full.oldAmount}
                period={prices.full.period}
                inverted
              />
              <ul className="relative mt-6 flex-1 space-y-2">
                {fullIncludes.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl bg-white/5 px-3 py-2 text-sm text-white/85"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openLeadDialog}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "relative mt-7 h-11 rounded-full bg-brand font-semibold text-brand-foreground hover:bg-brand/90"
                )}
              >
                Залишити заявку
              </button>
            </article>
          </Reveal>

          {/* Додатковий урок 800 / 2 год */}
          <Reveal delay={0.1} x={20}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-br-[2.5rem] border-2 border-dashed border-brand/60 bg-[linear-gradient(160deg,#fffef5_0%,#ffffff_55%,#fff8d6_100%)] p-6 sm:p-7">
              <div className="absolute right-4 top-4 size-10 rounded-full border-2 border-brand/40" />
              <div className="absolute right-7 top-7 size-4 rounded-full bg-brand" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-brand-ink uppercase">
                Extra
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                {prices.extraLesson.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Якщо брати уроки додатково
              </p>
              <div className="mt-5">
                <Price
                  amount={prices.extraLesson.amount}
                  period={prices.extraLesson.period}
                />
                <p className="mt-2 text-sm font-medium text-brand-ink">
                  {prices.extraLesson.amount} грн за{" "}
                  {prices.extraLesson.hours} години
                </p>
              </div>
              <ul className="mt-6 flex-1 space-y-2">
                {extraLessonIncludes.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-xl bg-white/80 px-3 py-2 text-sm text-ink/80 ring-1 ring-brand/15"
                  >
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openLeadDialog}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-7 h-11 rounded-full bg-ink font-semibold text-white hover:bg-ink/90"
                )}
              >
                Забронювати урок
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
