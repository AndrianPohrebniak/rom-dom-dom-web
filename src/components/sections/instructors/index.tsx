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

function InstructorsBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        className="absolute top-20 -left-12 size-48 rounded-full bg-brand/20 blur-3xl"
        animate={{ x: [0, 28, 0], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-4%] bottom-16 size-56 rounded-full bg-[#ff7a45]/14 blur-3xl"
        animate={{ y: [0, -22, 0], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Concentric “team” rings */}
      <motion.div
        className="absolute top-[12%] right-[8%] size-36 rounded-full border border-brand/20"
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[16%] right-[10.5%] size-24 rounded-full border border-dashed border-ink/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[18%] left-[4%] size-28 rounded-full border-2 border-brand/15"
        animate={{ scale: [1, 1.18, 1], opacity: [0.25, 0.55, 0.25] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Soft diagonal path marks */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={`slash-${i}`}
          className="absolute h-16 w-[2px] rounded-full bg-ink/8"
          style={{
            top: `${28 + i * 18}%`,
            left: `${72 + i * 4}%`,
            rotate: "28deg",
          }}
          animate={{ opacity: [0.15, 0.45, 0.15], y: [0, -10, 0] }}
          transition={{
            duration: 4 + i * 0.6,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating avatar dots */}
      {[
        { top: "24%", left: "14%", size: 10, color: "bg-brand/50" },
        { top: "48%", left: "8%", size: 7, color: "bg-ink/25" },
        { top: "70%", left: "18%", size: 9, color: "bg-[#ff7a45]/40" },
        { top: "34%", left: "88%", size: 8, color: "bg-brand/40" },
        { top: "62%", left: "82%", size: 11, color: "bg-ink/20" },
      ].map((dot, i) => (
        <motion.span
          key={`dot-${i}`}
          className={`absolute rounded-full ${dot.color}`}
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ y: [0, -14, 0], opacity: [0.35, 0.85, 0.35] }}
          transition={{
            duration: 3.4 + i * 0.35,
            delay: i * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Soft arc / smile stroke */}
      <motion.div
        className="absolute top-[8%] left-[22%] h-20 w-40 rounded-[50%] border-b-2 border-brand/20"
        animate={{ rotate: [-4, 4, -4], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function Instructors() {
  return (
    <section
      id="instructors"
      className="relative scroll-mt-24 overflow-hidden border-b bg-[#f7f4ef]"
    >
      <InstructorsBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl" y={20}>
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Інструктори
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Команда, яка веде до прав
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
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
                  <p className="mt-2 text-sm font-medium text-white sm:text-base">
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
