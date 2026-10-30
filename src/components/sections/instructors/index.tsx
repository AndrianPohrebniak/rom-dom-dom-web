"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { instructors } from "@/constants/instructors";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const layouts = [
  {
    className: "md:col-span-2 md:row-span-2",
    radius: "rounded-[2rem] rounded-tr-[3.5rem]",
    rotate: -2.5,
  },
  {
    className: "md:col-span-1",
    radius: "rounded-[1.75rem] rounded-bl-[2.75rem]",
    rotate: 2,
  },
  {
    className: "md:col-span-1",
    radius: "rounded-[1.75rem] rounded-br-[2.75rem]",
    rotate: -1.5,
  },
  {
    className: "md:col-span-1",
    radius: "rounded-[1.75rem] rounded-tl-[2.75rem]",
    rotate: 2.5,
  },
  {
    className: "md:col-span-1",
    radius: "rounded-[1.75rem] rounded-tr-[2.5rem]",
    rotate: -2,
  },
] as const;

export function Instructors() {
  return (
    <section
      id="instructors"
      className="relative scroll-mt-24 overflow-hidden border-b bg-[#f7f4ef]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-24 -left-10 size-44 rounded-full bg-brand/20 blur-3xl"
        animate={{ x: [0, 24, 0], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-20 size-52 rounded-full bg-[#ff7a45]/15 blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl" y={20}>
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Інструктори
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Команда, яка веде до прав
          </h2>
          <p className="mt-4 text-muted-foreground">
            Обирай інструктора в додатку. Заняття — у зручному районі Львова,
            авто приїздить до тебе.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2 md:gap-5">
          {instructors.map((person, index) => {
            const layout = layouts[index] ?? layouts[1];
            const featured = index === 0;

            return (
              <motion.article
                key={person.id}
                className={cn(
                  "group relative isolate overflow-hidden bg-secondary",
                  layout.className,
                  layout.radius,
                  featured ? "min-h-[340px] sm:min-h-[380px] md:min-h-0" : "min-h-[260px]"
                )}
                initial={{ opacity: 0, y: 40, rotate: layout.rotate * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: layout.rotate }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease }}
                whileHover={{
                  rotate: 0,
                  scale: 1.03,
                  zIndex: 10,
                  transition: { type: "spring", stiffness: 280, damping: 18 },
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{
                    duration: 5 + index * 0.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2,
                  }}
                >
                  <Image
                    src={person.photo}
                    alt={`Інструктор ${person.name}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes={featured ? "(max-width:768px) 100vw, 50vw" : "(max-width:768px) 100vw, 25vw"}
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent" />

                <motion.span
                  aria-hidden
                  className="absolute top-3 right-3 flex size-10 items-center justify-center rounded-full bg-brand text-sm font-black text-brand-foreground shadow-lg"
                  animate={{ y: [0, -5, 0], rotate: [0, -8, 0] }}
                  transition={{
                    duration: 2.8,
                    delay: index * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.span>

                <motion.div
                  className="absolute right-4 bottom-4 left-4"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.4, ease }}
                >
                  <p
                    className={cn(
                      "inline-block -rotate-1 rounded-xl bg-brand px-3 py-1.5 font-extrabold text-brand-foreground",
                      featured ? "text-base sm:text-lg" : "text-sm"
                    )}
                  >
                    {person.name}
                  </p>
                  <p className="mt-2 text-xs font-medium text-white/80 sm:text-sm">
                    {person.note}
                  </p>
                </motion.div>

                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-6 -left-6 size-24 rounded-full bg-brand/40 blur-2xl"
                  animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.2, 1] }}
                  transition={{
                    duration: 3.4,
                    delay: index * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
