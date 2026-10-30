"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { fleet } from "@/constants/fleet";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const cardTone = {
  brand: {
    badge: "bg-brand text-brand-foreground",
    glow: "bg-brand/30",
    ring: "ring-brand/40",
  },
  coral: {
    badge: "bg-[#ffe0ea] text-[#be123c]",
    glow: "bg-[#ff7a45]/25",
    ring: "ring-[#ff7a45]/35",
  },
  ink: {
    badge: "bg-ink text-white",
    glow: "bg-ink/15",
    ring: "ring-ink/20",
  },
} as const;

function FleetBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft color washes */}
      <motion.div
        className="absolute -top-16 left-[8%] size-44 rounded-full bg-brand/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 16, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[4%] bottom-8 size-52 rounded-full bg-[#ff7a45]/22 blur-3xl"
        animate={{ y: [0, -24, 0], opacity: [0.28, 0.55, 0.28] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Road dashes — driving feel */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.span
          key={`dash-${i}`}
          className="absolute h-1.5 w-10 rounded-full bg-ink/10"
          style={{ top: `${22 + i * 12}%`, left: "-12%" }}
          animate={{ x: ["0vw", "120vw"] }}
          transition={{
            duration: 7.5 + i * 0.7,
            delay: i * 0.55,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Wheel rings */}
      <motion.div
        className="absolute top-[18%] right-[12%] size-24 rounded-full border-[3px] border-dashed border-brand/35"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[22%] left-[6%] size-16 rounded-full border-2 border-dashed border-[#ff7a45]/40"
        animate={{ rotate: -360 }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
      />

      {/* Mini bouncing “cars” (simple shapes) */}
      <motion.div
        className="absolute top-[42%] left-[18%] h-3 w-7 rounded-sm bg-brand/50"
        animate={{ x: [0, 28, 0], y: [0, -6, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[58%] right-[22%] h-3 w-8 rounded-sm bg-[#ff7a45]/45"
        animate={{ x: [0, -32, 0], y: [0, -5, 0] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Pulsing traffic-light dots */}
      <div className="absolute top-10 right-[28%] flex flex-col gap-1.5">
        {["#ef4444", "#eab308", "#22c55e"].map((color, i) => (
          <motion.span
            key={color}
            className="size-2.5 rounded-full"
            style={{ backgroundColor: color }}
            animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1.15, 0.85] }}
            transition={{
              duration: 2.4,
              delay: i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function Fleet() {
  return (
    <section
      id="fleet"
      className="relative scroll-mt-24 overflow-hidden border-b bg-[#fff9ef]"
    >
      <FleetBackdrop />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Автопарк
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Машини, на яких навчаєшся
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
            МКП або АКП — обираєш у додатку. Навчальне авто прибуває на вказану
            адресу.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {fleet.map((car, index) => {
            const tone = cardTone[car.accent];
            const tilt = index % 2 === 0 ? -1.5 : 1.5;

            return (
              <motion.article
                key={car.id}
                className={cn(
                  "group relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_16px_40px_color-mix(in_srgb,var(--ink)_8%,transparent)] ring-1",
                  tone.ring,
                  index === 0 && "rounded-tr-[2.75rem]",
                  index === 1 && "rounded-bl-[2.75rem]",
                  index === 2 && "rounded-br-[2.5rem]",
                  index === 3 && "rounded-tl-[2.5rem]"
                )}
                initial={{ opacity: 0, y: 36, rotate: tilt * 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease }}
                whileHover={{
                  rotate: 0,
                  y: -8,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 280, damping: 18 },
                }}
              >
                <motion.span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-8 -right-8 size-28 rounded-full blur-2xl",
                    tone.glow
                  )}
                  animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 3.2,
                    delay: index * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={car.photo}
                    alt={car.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                  <motion.span
                    className={cn(
                      "absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-extrabold",
                      tone.badge
                    )}
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      duration: 2.4,
                      delay: index * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    {car.transmission}
                  </motion.span>
                  <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-ink backdrop-blur-sm">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative p-5">
                  <h3 className="text-lg font-extrabold tracking-tight text-ink">
                    {car.name}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-ink/75">
                    {car.note}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
