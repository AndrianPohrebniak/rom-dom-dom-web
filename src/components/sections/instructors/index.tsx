"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { InstructorAvatar } from "@/components/avatar/instructor-avatar";
import { instructors } from "@/constants/instructors";

export function Instructors() {
  return (
    <section id="instructors" className="scroll-mt-24 border-b bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Інструктори
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Інструктори з водіння автошколи ROMDOMDOM
          </h2>
          <p className="mt-4 text-muted-foreground">
            Обирай інструктора в додатку. Заняття — у зручному районі Львова,
            авто приїздить до тебе.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {instructors.map((person, index) => (
            <Reveal
              key={person.id}
              delay={index * 0.05}
              y={32}
              x={index % 2 === 0 ? -12 : 12}
            >
              <article className="group overflow-hidden rounded-3xl border bg-background transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_color-mix(in_srgb,var(--ink)_8%,transparent)]">
                <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                  <Image
                    src={person.photo}
                    alt={`Інструктор ${person.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex items-center gap-3 p-5">
                  <InstructorAvatar src={person.photo} name={person.name} />
                  <div>
                    <h3 className="text-lg font-semibold text-ink">
                      Інструктор {person.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{person.note}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
