"use client";

import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Price } from "@/components/price";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { links } from "@/constants/links";
import { prices } from "@/constants/prices";
import { openLeadDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

const includes = [
  "Навчання в додатку (Web, iOS, Android)",
  "Онлайн або офлайн на Сихівській, 20",
  "30 лекцій до 40 хв кожна",
  "Проміжні тести після кожної теми",
  "Підсумковий тест — аналог іспиту ТСЦ",
  "Підтримка експерта з ПДР 24/7",
] as const;

export function TheoryPricing() {
  return (
    <section id="theory" className="scroll-mt-24 border-b bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
        <Reveal x={-24}>
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Теорія
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Курс теорії — лише за {prices.theory.amount.toLocaleString("uk-UA")}{" "}
            грн
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Якщо хочеш скласти теоретичний іспит з першого разу — це для тебе.
            Формат обираєш сам: додаток або клас на Сихові.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              Online · вебдодаток
            </Badge>
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              Offline · Сихівська, 20
            </Badge>
          </div>
        </Reveal>

        <Reveal delay={0.08} x={24}>
          <div className="rounded-3xl border bg-background p-6 shadow-[0_20px_60px_rgba(20,20,20,0.06)] sm:p-8">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              {prices.theory.title}
            </div>
            <Price
              amount={prices.theory.amount}
              oldAmount={prices.theory.oldAmount}
              period={prices.theory.period}
            />
            <ul className="mt-6 space-y-3">
              {includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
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
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-full"
                )}
              >
                Залишити заявку
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
