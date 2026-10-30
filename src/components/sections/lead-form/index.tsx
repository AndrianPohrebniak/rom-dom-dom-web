"use client";

import { Reveal } from "@/components/motion/reveal";
import { LeadFormFields } from "@/components/lead/lead-form-fields";
import { buttonVariants } from "@/components/ui/button";
import { links } from "@/constants/links";
import { LEAD_DIALOG } from "@/constants/dialogs";
import { openDialog } from "@/actions/dialog";
import { cn } from "@/lib/utils";

export function LeadForm() {
  return (
    <section id="apply" className="scroll-mt-24 bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-20">
        <Reveal x={-20}>
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Заявка
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Залишай заявку — ми з тобою звʼяжемось
          </h2>
          <p className="mt-4 text-muted-foreground">
            Або одразу напиши в Telegram / Viber чи зателефонуй.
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
          <button
            type="button"
            onClick={() => openDialog(LEAD_DIALOG)}
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-6 h-11 rounded-full bg-brand px-5 font-semibold text-brand-foreground hover:bg-brand/90 lg:hidden"
            )}
          >
            Відкрити форму
          </button>
        </Reveal>

        <Reveal delay={0.08} x={20}>
          <div className="rounded-3xl border bg-surface p-6 shadow-[0_20px_50px_rgba(20,20,20,0.06)] sm:p-8">
            <LeadFormFields idPrefix="section-lead" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
