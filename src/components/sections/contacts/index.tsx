"use client";

import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { LeadFormFields } from "@/components/lead/lead-form-fields";
import { links } from "@/constants/links";
import { cn } from "@/lib/utils";

const channels = [
  {
    id: "phone",
    label: "Телефон",
    value: links.phoneDisplay,
    href: `tel:${links.phone}`,
    hint: "Дзвінок або SMS",
    tone: "border-brand/30 bg-brand/15",
    iconTone: "bg-brand text-brand-foreground",
    icon: <Phone className="size-5" strokeWidth={2.25} />,
  },
  {
    id: "telegram",
    label: "Telegram",
    value: links.phoneDisplay,
    href: links.telegram,
    hint: "Написати в Telegram",
    tone: "border-[#229ed9]/25 bg-[#e8f6fc]",
    iconTone: "bg-telegram text-white",
    icon: (
      <Image
        src="/icons/telegram.svg"
        alt=""
        width={22}
        height={22}
        className="size-[22px]"
      />
    ),
    external: true,
  },
  {
    id: "viber",
    label: "Viber",
    value: links.phoneDisplay,
    href: links.viber,
    hint: "Написати у Viber",
    tone: "border-[#7360f2]/25 bg-[#f1edff]",
    iconTone: "bg-viber text-white",
    icon: (
      <Image
        src="/icons/viber.svg"
        alt=""
        width={22}
        height={22}
        className="size-[22px] rounded-[5px]"
      />
    ),
  },
] as const;

export function Contacts() {
  return (
    <section
      id="contacts"
      className="relative scroll-mt-24 overflow-hidden border-b border-ink/6 bg-[#fdfbf8]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-20 right-[-6%] size-64 rounded-full bg-brand/20 blur-3xl" />
        <div className="absolute bottom-10 left-[-8%] size-56 rounded-full bg-[#229ed9]/10 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 size-40 -translate-x-1/2 rounded-full bg-[#7360f2]/8 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
            Контакти
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Пиши, дзвони — ми на звʼязку
          </h2>
          <p className="mt-4 text-base leading-relaxed font-medium text-ink/75 sm:text-lg">
            Телефон, Telegram, Viber, карта офісу на Сихові та форма заявки — усе
            в одному місці.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              {...("external" in channel && channel.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className={cn(
                "group flex items-center gap-3 rounded-[1.35rem] border px-4 py-4",
                "shadow-[0_10px_28px_color-mix(in_srgb,var(--ink)_5%,transparent)]",
                "transition-transform hover:-translate-y-1 hover:scale-[1.02]",
                channel.tone
              )}
            >
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:rotate-3 group-hover:scale-110",
                  channel.iconTone
                )}
              >
                {channel.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold tracking-wide text-ink/70 uppercase">
                  {channel.label}
                </span>
                <span className="block truncate text-base font-extrabold text-ink">
                  {channel.value}
                </span>
                <span className="block text-sm font-medium text-ink/75">
                  {channel.hint}
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <Reveal y={20} className="h-full">
            <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_16px_40px_color-mix(in_srgb,var(--ink)_7%,transparent)]">
              <div className="flex items-start justify-between gap-3 border-b border-ink/8 px-5 py-4">
                <div className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-brand-ink">
                    <MapPin className="size-5" strokeWidth={2.25} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] text-brand-ink uppercase">
                      Офіс · Сихів
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">
                      {links.address}
                    </p>
                  </div>
                </div>
                <a
                  href={links.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-xs font-bold text-brand-ink underline-offset-2 hover:underline"
                >
                  Maps
                </a>
              </div>
              <iframe
                title="Локація автошколи Romdomdom — Сихівська, 20"
                src={links.mapsEmbed}
                className="min-h-[280px] w-full flex-1 border-0 sm:min-h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} y={20} className="h-full">
            <div className="flex h-full flex-col rounded-[1.75rem] border border-brand/25 bg-white p-5 shadow-[0_16px_40px_color-mix(in_srgb,var(--ink)_7%,transparent)] sm:p-7">
              <p className="mb-1 text-sm font-bold tracking-wide text-brand-ink uppercase">
                Заявка
              </p>
              <h3 className="mb-5 text-xl font-extrabold tracking-tight text-ink">
                Залишай заявку — ми з тобою звʼяжемось
              </h3>
              <LeadFormFields idPrefix="contacts-lead" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-ink/8 bg-white/80 px-5 py-4 text-base font-medium text-ink/75">
            <a
              href={links.website}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-ink hover:text-brand-ink"
            >
              www.romdomdom.in.ua
            </a>
            <a
              href={`mailto:${links.email}`}
              className="font-semibold text-ink hover:text-brand-ink"
            >
              {links.email}
            </a>
            <span>{links.address}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
