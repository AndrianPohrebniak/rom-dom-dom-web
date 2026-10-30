"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { links } from "@/constants/links";
import { cn } from "@/lib/utils";

const features = [
  "Бронювання занять і вибір інструктора",
  "Відео, аудіо та текст лекцій",
  "Офіційні тести ПДР + перша лекція безкоштовно",
  "Весь шлях навчання в одному місці",
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M16.7 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9-.7 0-1.9-.8-3.1-.8-1.6 0-3.1 1-3.9 2.4-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.5 3 2.4 1.2-.1 1.6-.7 3.1-.7s1.8.7 3.1.7c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.7-3.7zM14.4 5.9c.6-.8 1.1-1.9.9-3-.9 0-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.3z"
      />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M3.6 2.4c-.4.2-.6.6-.6 1.1v17c0 .5.2.9.6 1.1l.1.1 9.5-9.5v-.4L3.7 2.3l-.1.1zm11.2 6.4L12 11.6l2.8 2.8 3.4-1.9c.8-.5.8-1.2 0-1.7l-3.4-2zM12 12.4 3.8 20.6c.2.1.4.2.6.2.2 0 .5-.1.7-.3l10.1-5.8L12 12.4zM14.8 5.2 4.7 1.1C4.4.9 4.1.9 3.8 1l9.6 9.6 1.4-1.4z"
      />
    </svg>
  );
}

function StoreButton({
  href,
  label,
  icon,
  delay,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  delay: number;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.45, delay, ease }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-2xl",
        "bg-secondary px-5 text-base font-bold text-ink",
        "shadow-[0_10px_28px_color-mix(in_srgb,var(--ink)_8%,transparent)]",
        "ring-1 ring-ink/12 transition-shadow hover:bg-white hover:shadow-[0_14px_34px_color-mix(in_srgb,var(--ink)_12%,transparent)]"
      )}
    >
      {icon}
      <span>{label}</span>
    </motion.a>
  );
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[300px]">
      <motion.div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-full border-2 border-brand/30"
        animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -top-8 -left-8 -z-10 size-28 rounded-full bg-brand/25"
        animate={{ y: [0, 14, 0], x: [0, 8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-10 top-16 -z-10 size-24 rounded-full border-[3px] border-[#ff7a45]/40"
        animate={{ scale: [1, 1.16, 1], rotate: [0, 18, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-6 -left-4 -z-10 size-20 rounded-full bg-[#ff7a45]/25"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute right-2 -bottom-8 -z-10 size-16 rounded-full border-2 border-brand/40"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative overflow-hidden rounded-[2.2rem] border-[3px] border-ink bg-ink shadow-[0_28px_60px_color-mix(in_srgb,var(--ink)_28%,transparent)]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute top-2.5 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" />
        <div className="relative m-1.5 overflow-hidden rounded-[1.85rem] bg-[#F7F7F4]">
          <div className="flex items-center justify-between px-4 pt-7 pb-2 text-[10px] font-semibold text-ink/50">
            <span>9:41</span>
            <span>ROMDOMDOM</span>
          </div>

          <div className="px-3 pb-3">
            <motion.div
              className="rounded-2xl bg-brand p-3.5 text-brand-foreground shadow-[0_12px_28px_color-mix(in_srgb,var(--brand)_35%,transparent)]"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[10px] font-bold tracking-wide uppercase opacity-70">
                Сьогодні
              </p>
              <p className="mt-1 text-sm font-extrabold leading-tight">
                Практика о 16:30
              </p>
              <p className="mt-0.5 text-[11px] font-medium opacity-75">
                Інструктор Ігор · Сихів
              </p>
            </motion.div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { t: "Теорія", s: "12 / 40", d: 0 },
                { t: "Тести ПДР", s: "86%", d: 0.15 },
                { t: "Години", s: "18 / 40", d: 0.3 },
                { t: "Іспит", s: "скоро", d: 0.45 },
              ].map((card) => (
                <motion.div
                  key={card.t}
                  className="rounded-xl bg-white p-2.5 ring-1 ring-ink/8"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ delay: 0.2 + card.d, duration: 0.4, ease }}
                >
                  <p className="text-[10px] font-semibold text-ink/45">{card.t}</p>
                  <p className="mt-1 text-sm font-extrabold text-ink">{card.s}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              {["Лекція: знаки пріоритету", "Бронювання авто"].map((row, i) => (
                <motion.div
                  key={row}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-2.5 py-2 ring-1 ring-ink/8"
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 3.4,
                    delay: i * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <span className="size-7 shrink-0 rounded-lg bg-brand/30" />
                  <span className="text-[11px] font-semibold text-ink">{row}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-1 flex justify-around border-t border-ink/6 bg-white px-2 py-2.5">
            {["Дім", "Теорія", "Практика", "Профіль"].map((tab, i) => (
              <span
                key={tab}
                className={cn(
                  "text-[9px] font-bold",
                  i === 0 ? "text-brand-ink" : "text-ink/35"
                )}
              >
                {tab}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function AppSection() {
  return (
    <section id="app" className="relative scroll-mt-24 overflow-hidden bg-background">
      {/* задні круги */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-8 size-52 rounded-full bg-brand/25 blur-2xl"
        animate={{ x: [0, 28, 0], y: [0, 16, 0], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[18%] right-[6%] size-44 rounded-full border-[3px] border-brand/40"
        animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[28%] right-[22%] size-24 rounded-full bg-brand/35"
        animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[12%] bottom-20 size-36 rounded-full border-2 border-[#ff7a45]/45"
        animate={{ scale: [1, 1.2, 1], rotate: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[30%] bottom-28 size-20 rounded-full bg-[#ff7a45]/30"
        animate={{ y: [0, 16, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[48%] left-[38%] size-28 rounded-full border-2 border-ink/15"
        animate={{ scale: [1, 1.22, 1], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-16 left-[8%] size-32 rounded-full border-[3px] border-brand/30"
        animate={{ x: [0, 20, 0], y: [0, -12, 0], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 7.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-[62%] left-[18%] size-14 rounded-full bg-brand/40"
        animate={{ y: [0, -20, 0], scale: [1, 1.25, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-24 left-[48%] size-16 rounded-full border-2 border-brand/35"
        animate={{ rotate: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <Reveal x={-20}>
            <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
              Додаток
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              ROMDOMDOM у кишені: Web, iOS, Android
            </h2>
            <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
              Власний застосунок автошколи — рідкість у Львові. Теорія, тести,
              бронювання авто й інструктора — без дзвінків «чи є вільне вікно».
            </p>
          </Reveal>

          <ul className="mt-6 space-y-3">
            {features.map((item, i) => (
              <motion.li
                key={item}
                className="flex gap-3 text-[15px] font-medium leading-snug text-ink sm:text-base"
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 0.4, delay: 0.08 + i * 0.08, ease }}
              >
                <motion.span
                  className="mt-1.5 size-2 shrink-0 rounded-full bg-brand"
                  animate={{ scale: [1, 1.35, 1] }}
                  transition={{
                    duration: 2,
                    delay: i * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                {item}
              </motion.li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StoreButton
              href={links.appStore}
              label="App Store"
              delay={0.15}
              icon={<AppleIcon className="size-5" />}
            />
            <StoreButton
              href={links.googlePlay}
              label="Google Play"
              delay={0.22}
              icon={<PlayIcon className="size-5" />}
            />
            <StoreButton
              href={links.webApp}
              label="Відкрити Web"
              delay={0.29}
              icon={
                <span className="text-base leading-none font-black text-brand-ink">
                  ↗
                </span>
              }
            />
          </div>
        </div>

        <Reveal delay={0.1} x={24} className="relative flex flex-col items-center">
          <PhoneMockup />
          <motion.p
            className="mt-6 max-w-xs text-center text-base font-semibold text-ink/80"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.35, duration: 0.45, ease }}
          >
            Завантаж додаток і пройди першу лекцію безкоштовно
          </motion.p>
        </Reveal>
      </div>
    </section>
  );
}
