"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/reveal";
import { LeadFormFields } from "@/components/lead/lead-form-fields";
import { Button } from "@/components/ui/button";
import { links } from "@/constants/links";
import { LEAD_DIALOG } from "@/constants/dialogs";
import { openDialog } from "@/actions/dialog";

function LeadBackdrop() {
  const sparkles = [
    { top: "12%", left: "8%", size: 10, delay: 0 },
    { top: "22%", left: "78%", size: 14, delay: 0.4 },
    { top: "68%", left: "12%", size: 12, delay: 0.8 },
    { top: "78%", left: "88%", size: 9, delay: 1.1 },
    { top: "40%", left: "92%", size: 11, delay: 0.2 },
    { top: "86%", left: "48%", size: 8, delay: 1.4 },
  ] as const;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Warm cheerful washes — different motion than fleet */}
      <motion.div
        className="absolute -top-20 right-[-6%] size-64 rounded-full bg-brand/25 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[#ffe08a]/40 blur-3xl"
        animate={{ y: [0, -20, 0], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating bubbles (vertical float — opposite of fleet road dashes) */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={`bubble-${i}`}
          className="absolute rounded-full border-2 border-brand/25 bg-white/40"
          style={{
            width: 18 + i * 6,
            height: 18 + i * 6,
            left: `${10 + i * 18}%`,
            bottom: "-8%",
          }}
          animate={{ y: [0, -520 - i * 40], opacity: [0, 0.7, 0] }}
          transition={{
            duration: 8 + i * 1.2,
            delay: i * 1.1,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Twinkling stars / sparkles */}
      {sparkles.map((s, i) => (
        <motion.span
          key={`spark-${i}`}
          className="absolute text-brand-ink/50"
          style={{ top: s.top, left: s.left, fontSize: s.size }}
          animate={{
            scale: [0.6, 1.35, 0.6],
            opacity: [0.2, 1, 0.2],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 2.8,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✦
        </motion.span>
      ))}

      {/* Soft bouncing confetti squares */}
      {[
        { left: "18%", color: "bg-brand", delay: 0 },
        { left: "55%", color: "bg-[#ff7a45]", delay: 0.6 },
        { left: "72%", color: "bg-ink/40", delay: 1.2 },
      ].map((c, i) => (
        <motion.span
          key={`confetti-${i}`}
          className={`absolute top-[15%] size-2.5 rotate-12 rounded-sm ${c.color}`}
          style={{ left: c.left }}
          animate={{ y: [0, 28, 0], rotate: [12, -20, 12], opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 3.2 + i * 0.4,
            delay: c.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export function LeadForm() {
  return (
    <section
      id="apply"
      className="relative scroll-mt-24 overflow-hidden border-b border-ink/6 bg-[#fdfbf8]"
    >
      <LeadBackdrop />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-20">
        <Reveal x={-20}>
          <motion.p
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand/20 px-3 py-1 text-sm font-bold tracking-wide text-brand-ink uppercase"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            Заявка
            <motion.span
              aria-hidden
              animate={{ rotate: [0, 18, -12, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              ✦
            </motion.span>
          </motion.p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Залишай заявку — ми з тобою звʼяжемось
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
            Пиши сміливо — відповімо швидко. Або одразу в Telegram / Viber чи
            дзвінок.
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a
              href={`tel:${links.phone}`}
              className="block font-semibold text-ink hover:text-brand-ink"
            >
              {links.phoneDisplay}
            </a>
            <a
              href={links.telegram}
              target="_blank"
              rel="noreferrer"
              className="block text-muted-foreground hover:text-foreground"
            >
              Telegram
            </a>
            <a
              href={links.viber}
              className="block text-muted-foreground hover:text-foreground"
            >
              Viber
            </a>
            <p className="pt-2 text-muted-foreground">{links.address}</p>
          </div>
          <Button
            type="button"
            variant="brand"
            size="lg"
            onClick={() => openDialog(LEAD_DIALOG)}
            className="mt-6 lg:hidden"
          >
            Відкрити форму
          </Button>
        </Reveal>

        <Reveal delay={0.08} x={20}>
          <motion.div
            className="rounded-[1.75rem] border border-brand/25 bg-white/90 p-6 shadow-[0_22px_55px_color-mix(in_srgb,var(--ink)_8%,transparent)] backdrop-blur-sm sm:p-8"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <LeadFormFields idPrefix="section-lead" />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
