"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/constants/links";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

const view = { once: false, amount: 0.35 } as const;
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(255,196,0,0.22),transparent),linear-gradient(180deg,#fffef8_0%,#ffffff_55%,#f7f7f5_100%)]">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-20">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.45, ease }}
            className="mb-4 inline-flex rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-ink uppercase"
          >
            Автошкола · категорія B · Львів
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.55, delay: 0.05, ease }}
            className="max-w-xl text-4xl leading-[1.05] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            Права через додаток.
            <span className="block text-brand-ink">Авто приїде до тебе.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.1, ease }}
            className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Теорія онлайн у вебдодатку або офлайн на Сихівській, 20. Практика —
            40 годин. Старт без очікування групи.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.16, ease }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {["1 місяць", "6 000 грн", "40 годин практики"].map((item) => (
              <li
                key={item}
                className="rounded-full border bg-background px-3.5 py-1.5 text-sm font-medium text-ink shadow-sm"
              >
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.22, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={openLeadDialog}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 rounded-full bg-brand px-6 text-base font-semibold text-brand-foreground shadow-[0_10px_30px_rgba(255,196,0,0.35)] hover:bg-brand/90"
              )}
            >
              Залишити заявку
            </button>
            <a
              href={links.video}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 rounded-full border-ink/15 bg-background/80 px-6 text-base"
              )}
            >
              Дивитись відео
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ duration: 0.5, delay: 0.28, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href={links.appStore} target="_blank" rel="noreferrer">
              <Image
                src="/app/app-store.svg"
                alt="Завантажити в App Store"
                width={130}
                height={40}
              />
            </a>
            <a href={links.googlePlay} target="_blank" rel="noreferrer">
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
              className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Відкрити Web
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.65, delay: 0.12, ease }}
          className="relative mx-auto aspect-square w-full max-w-[520px]"
        >
          <div className="absolute inset-6 rounded-[2rem] bg-brand/15 blur-2xl" />
          <Image
            src="/hero/hero.png"
            alt="ROMDOMDOM — навчання водінню"
            fill
            priority
            className="relative object-contain drop-shadow-xl"
            sizes="(max-width: 768px) 90vw, 520px"
          />
        </motion.div>
      </div>
    </section>
  );
}
