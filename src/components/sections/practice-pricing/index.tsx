"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { Price } from "@/components/price";
import { Button } from "@/components/ui/button";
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
      className="pointer-events-none absolute inset-0 overflow-hidden min-[420px]:block"
    >
      {practiceSideIcons.map((icon, index) => (
        <motion.div
          key={`${icon.src}-${index}`}
          className={cn(
            "absolute opacity-25 lg:opacity-30",
            icon.side === "left"
              ? "left-1 min-[420px]:left-2 lg:left-4 xl:left-8"
              : "right-1 min-[420px]:right-2 lg:right-4 xl:right-8",
            !icon.mobile && "hidden lg:block"
          )}
          style={{ top: icon.top }}
          animate={{
            rotate: icon.side === "left" ? [0, 360] : [0, -360],
            y: [0, index % 2 === 0 ? -10 : 10, 0],
          }}
          transition={{
            rotate: {
              duration: icon.duration,
              repeat: Infinity,
              ease: "linear",
            },
            y: {
              duration: 2.4 + index * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <div
            className="lg:hidden"
            style={{ width: icon.size, height: icon.size }}
          >
            <Image
              src={icon.src}
              alt=""
              width={icon.size}
              height={icon.size}
              unoptimized
              className="size-full"
            />
          </div>
          <div
            className="hidden lg:block"
            style={{ width: icon.sizeLg, height: icon.sizeLg }}
          >
            <Image
              src={icon.src}
              alt=""
              width={icon.sizeLg}
              height={icon.sizeLg}
              unoptimized
              className="size-full"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

const carToneClass = {
  brand: "",
  white: "brightness-0 invert",
  ink: "brightness-0",
  rose: "hue-rotate-[310deg] saturate-150",
  sky: "hue-rotate-[180deg] saturate-125 brightness-110",
  lime: "hue-rotate-[70deg] saturate-140",
} as const;

/** Анімована машинка всередині картки */
function CardCar({
  src,
  className,
  spin = "cw",
  tone = "brand",
  delay = 0,
  duration = 9,
}: {
  src: string;
  className?: string;
  spin?: "cw" | "ccw";
  tone?: keyof typeof carToneClass;
  delay?: number;
  duration?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute z-0", className)}
      animate={{
        y: [0, -10, 0],
        x: [0, spin === "cw" ? 8 : -8, 0],
        rotate: spin === "cw" ? [0, 360] : [0, -360],
        scale: [1, 1.1, 1],
      }}
      transition={{
        y: {
          duration: 2.1,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
          delay,
        },
        x: {
          duration: 2.5,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
          delay,
        },
        rotate: {
          duration,
          repeat: Infinity,
          ease: "linear",
          delay,
        },
        scale: {
          duration: 2.1,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        },
      }}
    >
      <Image
        src={src}
        alt=""
        width={72}
        height={72}
        unoptimized
        className={cn("h-auto w-full drop-shadow-md", carToneClass[tone])}
      />
    </motion.div>
  );
}

export function PracticePricing() {
  return (
    <section
      id="practice"
      className="relative scroll-mt-24 overflow-hidden border-b bg-background"
    >
      <SideIcons />

      <div className="relative z-[1] mx-auto max-w-6xl px-4 py-14 min-[420px]:py-16 sm:px-6 lg:py-20">
        <Reveal className="mx-auto max-w-2xl text-center" y={20}>
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Практика
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            40 годин за кермом — і можна здавати
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
            Бронюй заняття в додатку. Авто приїздить до тебе. Додаткові уроки —
            якщо треба ще прокататись.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 min-[420px]:mt-12 lg:grid-cols-3">
          <Reveal y={24}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-bl-[2.5rem] bg-surface p-5 ring-1 ring-ink/8 min-[420px]:p-6 sm:p-7">
              <div className="absolute -left-6 top-8 h-24 w-3 -rotate-12 rounded-full bg-brand" />
              <CardCar
                src="/icons/cars/car-1.svg"
                tone="brand"
                className="right-2 top-6 w-11 opacity-55 min-[420px]:w-12 sm:w-14"
              />
              <CardCar
                src="/icons/cars/car-2.svg"
                spin="ccw"
                tone="ink"
                delay={0.35}
                duration={11}
                className="bottom-20 left-4 w-10 opacity-35 min-[420px]:w-12"
              />
              <CardCar
                src="/icons/cars/car-7.svg"
                tone="rose"
                delay={0.55}
                duration={10}
                className="right-4 bottom-28 w-9 opacity-50 min-[420px]:w-11"
              />
              <div className="relative z-[1]">
                <p className="text-[11px] font-bold tracking-[0.18em] text-brand-ink uppercase">
                  Курс
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                  {prices.practice.title}
                </h3>
                <p className="mt-1 text-base font-medium text-ink/75">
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
                      className="flex gap-3 rounded-xl bg-background/80 px-3 py-2.5 text-[15px] font-medium leading-snug text-ink sm:text-base"
                    >
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={openLeadDialog}
                  className="mt-7"
                >
                  Записатися на практику
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.06} y={24}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-tr-[2.75rem] bg-ink p-5 text-white shadow-[0_24px_50px_color-mix(in_srgb,var(--ink)_25%,transparent)] min-[420px]:p-6 sm:p-7 lg:-translate-y-3">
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
              <CardCar
                src="/icons/cars/car-5.svg"
                spin="ccw"
                tone="white"
                className="right-3 top-16 w-11 opacity-45 min-[420px]:w-14"
              />
              <CardCar
                src="/icons/cars/car-4.svg"
                tone="brand"
                delay={0.2}
                duration={8}
                className="left-3 top-[46%] w-10 opacity-50 min-[420px]:w-12"
              />
              <CardCar
                src="/icons/cars/car-6.svg"
                spin="ccw"
                tone="white"
                delay={0.45}
                duration={12}
                className="right-6 bottom-16 w-9 opacity-35 min-[420px]:w-11"
              />
              <div className="relative z-[1]">
                <p className="text-[11px] font-bold tracking-[0.18em] text-brand uppercase">
                  Топ вибір
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight">
                  {prices.full.title}
                </h3>
                <p className="mt-1 text-base font-medium text-white/85">
                  Теорія + 40 годин практики
                </p>
                <Price
                  className="mt-5"
                  amount={prices.full.amount}
                  oldAmount={prices.full.oldAmount}
                  period={prices.full.period}
                  inverted
                />
                <ul className="mt-6 flex-1 space-y-2">
                  {fullIncludes.map((item, i) => (
                    <li
                      key={item}
                      className="flex gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-[15px] font-medium leading-snug text-white sm:text-base"
                    >
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-brand-foreground">
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="brand"
                  size="lg"
                  onClick={openLeadDialog}
                  className="mt-7"
                >
                  Залишити заявку
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} y={24}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] rounded-br-[2.5rem] border-2 border-dashed border-brand/60 bg-[linear-gradient(160deg,var(--accent-cream)_0%,var(--background)_55%,var(--accent-warm)_100%)] p-5 min-[420px]:p-6 sm:p-7">
              <motion.div
                aria-hidden
                className="absolute right-4 top-4 size-10 rounded-full border-2 border-brand/40"
                animate={{ scale: [1, 1.12, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute right-7 top-7 size-4 rounded-full bg-brand" />
              <CardCar
                src="/icons/cars/car-3.svg"
                tone="brand"
                className="left-3 top-14 w-10 opacity-50 min-[420px]:w-12"
              />
              <CardCar
                src="/icons/cars/car-6.svg"
                spin="ccw"
                tone="sky"
                delay={0.25}
                duration={10}
                className="right-3 top-[40%] w-11 opacity-45 min-[420px]:w-12"
              />
              <CardCar
                src="/icons/cars/car-8.svg"
                tone="lime"
                delay={0.5}
                duration={13}
                className="bottom-24 left-[40%] w-9 opacity-40 min-[420px]:w-11"
              />
              <div className="relative z-[1]">
                <p className="text-[11px] font-bold tracking-[0.18em] text-brand-ink uppercase">
                  Extra
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">
                  {prices.extraLesson.title}
                </h3>
                <p className="mt-1 text-base font-medium text-ink/75">
                  Якщо брати уроки додатково
                </p>
                <div className="mt-5">
                  <Price
                    amount={prices.extraLesson.amount}
                    period={prices.extraLesson.period}
                  />
                  <p className="mt-2 text-base font-semibold text-brand-ink">
                    {prices.extraLesson.amount} грн за{" "}
                    {prices.extraLesson.hours} години
                  </p>
                </div>
                <ul className="mt-6 flex-1 space-y-2">
                  {extraLessonIncludes.map((item, i) => (
                    <li
                      key={item}
                      className="flex gap-3 rounded-xl bg-white/80 px-3 py-2.5 text-[15px] font-medium leading-snug text-ink ring-1 ring-brand/15 sm:text-base"
                    >
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  type="button"
                  variant="ink"
                  size="lg"
                  onClick={openLeadDialog}
                  className="mt-7"
                >
                  Забронювати урок
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
