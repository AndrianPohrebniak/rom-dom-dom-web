"use client";

import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Price } from "@/components/price";
import { buttonVariants } from "@/components/ui/button";
import { prices } from "@/constants/prices";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

const practiceIncludes = [
  "40 годин практики",
  "Вибір інструктора й авто в додатку",
  "Навчальне авто приїздить на вашу адресу",
  "Інструктори по всіх районах Львова",
  "Можливість підготуватись за ~1 місяць",
] as const;

const fullIncludes = [
  "Теорія + практика",
  "Додаток на весь шлях навчання",
  "Старт одразу після оплати",
  "Розтермінування: перший платіж від 5 800 грн",
] as const;

export function PracticePricing() {
  return (
    <section id="practice" className="scroll-mt-24 border-b bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Практика
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            40 годин за кермом — і можна здавати
          </h2>
          <p className="mt-4 text-muted-foreground">
            Бронюй заняття в додатку. Авто приїздить до тебе. При нормальному
            темпі — готовність до іспиту приблизно за місяць.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal x={-18}>
            <article className="flex h-full flex-col rounded-3xl border bg-surface p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-ink">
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
              <ul className="mt-6 flex-1 space-y-3">
                {practiceIncludes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openLeadDialog}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "mt-8 h-11 rounded-full"
                )}
              >
                Записатися на практику
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.08} x={18}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand/30 bg-ink p-6 text-white sm:p-8">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/30 blur-2xl" />
              <p className="relative mb-2 text-xs font-semibold tracking-wide text-brand uppercase">
                Найкращий вибір
              </p>
              <h3 className="relative text-xl font-semibold">
                {prices.full.title}
              </h3>
              <p className="relative mt-1 text-sm text-white/70">
                Теорія + 40 годин практики
              </p>
              <Price
                className="relative mt-5"
                amount={prices.full.amount}
                oldAmount={prices.full.oldAmount}
                period={prices.full.period}
                inverted
              />
              <ul className="relative mt-6 flex-1 space-y-3">
                {fullIncludes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-white/90">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={openLeadDialog}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "relative mt-8 h-11 rounded-full bg-brand font-semibold text-brand-foreground hover:bg-brand/90"
                )}
              >
                Залишити заявку
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
