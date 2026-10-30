"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { links } from "@/constants/links";

const features = [
  "Бронювання занять і вибір інструктора",
  "Відео, аудіо та текст лекцій",
  "Офіційні тести ПДР + перша лекція безкоштовно",
  "Весь шлях навчання в одному місці",
] as const;

export function AppSection() {
  return (
    <section id="app" className="scroll-mt-24 border-b bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-20">
        <Reveal x={-20}>
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Додаток
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            ROMDOMDOM у кишені: Web, iOS, Android
          </h2>
          <p className="mt-4 text-muted-foreground">
            Власний застосунок автошколи — рідкість у Львові. Теорія, тести,
            бронювання авто й інструктора — без дзвінків «чи є вільне вікно».
          </p>
          <ul className="mt-6 space-y-3">
            {features.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-foreground">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={links.appStore} target="_blank" rel="noreferrer">
              <Image
                src="/app/app-store.svg"
                alt="App Store"
                width={140}
                height={42}
              />
            </a>
            <a href={links.googlePlay} target="_blank" rel="noreferrer">
              <Image
                src="/app/google-play.svg"
                alt="Google Play"
                width={140}
                height={42}
              />
            </a>
            <a
              href={links.webApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 cursor-pointer items-center rounded-full border border-ink/15 bg-background px-4 text-sm font-medium transition-all duration-200 hover:scale-[1.03] hover:bg-muted active:scale-[0.97]"
            >
              Відкрити Web
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08} x={20} className="relative">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-lg overflow-hidden rounded-[2rem] border bg-surface">
            <Image
              src="/hero/hero.png"
              alt="Додаток ROMDOMDOM"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 90vw, 480px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-white">
              Завантаж додаток і пройди першу лекцію безкоштовно
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
