"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { HeroScene } from "@/components/sections/hero/hero-scene";
import { links } from "@/constants/links";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const view = { once: false, amount: 0.3 } as const;

const headline = [
  "Пройди",
  "БЕЗКОШТОВНО",
  "першу",
  "лекцію",
  "в",
  "автошколі.",
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--background)_0%,var(--background)_55%,var(--surface-warm)_100%)]" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-28 -left-10 size-[37rem] rounded-full bg-brand/20 blur-3xl"
        animate={{ x: [0, 120, 60, -20, 0], y: [0, 80, 140, 60, 0], scale: [1, 1.08, 1.14, 1.05, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.p
        aria-hidden
        className="pointer-events-none absolute top-[8%] left-[-4%] z-0 select-none text-[18vw] leading-none font-black tracking-tighter text-ink/[0.04] uppercase sm:top-[4%] sm:text-[14vw]"
        animate={{ x: ["0%", "2%", "0%"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        ROMDOMDOM
      </motion.p>

      <div className="relative z-[1] mx-auto grid max-w-6xl items-stretch gap-8 px-4 py-12 min-[420px]:py-14 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-0 lg:py-0 lg:min-h-[min(88vh,760px)]">
        <div className="flex flex-col justify-center lg:py-20 lg:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, ease }}
            className="mb-5 flex items-center gap-3"
          >
            <motion.span
              className="inline-block h-2 w-10 bg-brand"
              animate={{ scaleX: [1, 1.35, 1], originX: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <p className="text-sm font-bold tracking-[0.22em] text-brand-ink uppercase">
              Rom Dom Dom · Львів · B
            </p>
          </motion.div>

          <h1 className="max-w-xl text-4xl leading-[0.98] font-extrabold tracking-tight text-ink min-[420px]:text-5xl sm:text-5xl lg:text-[3.4rem]">
            {headline.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                className={
                  word === "БЕЗКОШТОВНО"
                    ? "mr-[0.28em] inline-block text-brand-ink"
                    : "mr-[0.28em] inline-block"
                }
                initial={{ opacity: 0, y: 40, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={view}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.08, ease }}
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              className="mt-2 block text-brand-ink"
              initial={{ opacity: 0, x: -28, clipPath: "inset(0 100% 0 0)" }}
              whileInView={{
                opacity: 1,
                x: 0,
                clipPath: "inset(0 0% 0 0)",
              }}
              viewport={view}
              transition={{ duration: 0.7, delay: 0.55, ease }}
            >
              Авто приїде до тебе.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.48, ease }}
            className="mt-5 max-w-md text-lg leading-relaxed font-medium text-ink/80 sm:text-xl"
          >
            Теорія в додатку або офлайн. Практика — 40 годин. Старт без
            очікування групи.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.56, ease }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Button
                type="button"
                variant="brand"
                onClick={openLeadDialog}
                className="h-14 rounded-[1.35rem] rounded-br-[2.4rem] px-8 text-lg font-extrabold tracking-tight shadow-[0_16px_40px_color-mix(in_srgb,var(--brand)_45%,transparent)] ring-4 ring-brand/25 hover:scale-[1.05] hover:ring-brand/40 sm:h-16 sm:px-10 sm:text-xl"
              >
                Залишити заявку
                <span aria-hidden className="ml-1 inline-block translate-x-0 transition-transform group-hover/button:translate-x-1">
                  →
                </span>
              </Button>
            </motion.div>
            <a
              href={links.video}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants({ variant: "outline", size: "xl" }))}
            >
              Дивитись відео
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.68 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={links.appStore}
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer transition-transform hover:scale-[1.04]"
            >
              <Image
                src="/app/app-store.svg"
                alt="Завантажити в App Store"
                width={130}
                height={40}
              />
            </a>
            <a
              href={links.googlePlay}
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer transition-transform hover:scale-[1.04]"
            >
              <Image
                src="/app/google-play.svg"
                alt="Завантажити в Google Play"
                width={130}
                height={40}
              />
            </a>
            <a
              href={links.webApp}
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer text-sm font-bold tracking-wide text-ink/75 underline-offset-4 transition-all hover:scale-[1.03] hover:text-ink hover:underline"
            >
              Web →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={view}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="relative flex items-center py-6 min-[420px]:py-8 lg:py-12 lg:pl-4"
        >
          <div className="relative w-full">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-transparent sm:rounded-[1.75rem] lg:aspect-auto lg:h-[min(560px,70vh)] lg:rounded-[2rem]">
              <HeroScene />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
