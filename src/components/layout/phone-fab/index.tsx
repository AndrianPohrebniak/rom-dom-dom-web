"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import { links } from "@/constants/links";
import { cn } from "@/lib/utils";

export function PhoneFab() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="group/fab fixed right-4 bottom-4 z-40 flex items-center gap-2.5 sm:right-6 sm:bottom-6"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={cn(
          "flex items-center gap-2 transition-all duration-300 ease-out",
          open
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none translate-x-3 opacity-0"
        )}
      >
        <a
          href={`tel:${links.phone}`}
          aria-label={`Передзвонити ${links.phoneDisplay}`}
          title={links.phoneDisplay}
          className={cn(
            "inline-flex h-11 cursor-pointer items-center rounded-full bg-ink px-3.5 text-sm font-bold tracking-tight text-white tabular-nums",
            "shadow-[0_10px_24px_color-mix(in_srgb,var(--ink)_18%,transparent)] transition-all duration-200 ease-out hover:scale-[1.03] active:scale-95"
          )}
          style={{ transitionDelay: open ? "0ms" : "0ms" }}
        >
          {links.phoneDisplay}
        </a>

        <a
          href={links.telegram}
          target="_blank"
          rel="noreferrer"
          aria-label="Telegram"
          title="Telegram"
          className={cn(
            "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-telegram text-white",
            "shadow-[0_10px_24px_color-mix(in_srgb,var(--ink)_18%,transparent)] transition-all duration-200 ease-out hover:scale-[1.06] active:scale-95"
          )}
          style={{ transitionDelay: open ? "45ms" : "0ms" }}
        >
          <Image
            src="/icons/telegram.svg"
            alt=""
            width={22}
            height={22}
            className="size-[22px]"
          />
        </a>

        <a
          href={links.viber}
          aria-label="Viber"
          title="Viber"
          className={cn(
            "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-viber text-white",
            "shadow-[0_10px_24px_color-mix(in_srgb,var(--ink)_18%,transparent)] transition-all duration-200 ease-out hover:scale-[1.06] active:scale-95"
          )}
          style={{ transitionDelay: open ? "90ms" : "0ms" }}
        >
          <Image
            src="/icons/viber.svg"
            alt=""
            width={22}
            height={22}
            className="size-[22px] rounded-[6px]"
          />
        </a>
      </div>

      <button
        type="button"
        aria-label="Контакти"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex size-14 cursor-pointer items-center justify-center rounded-full",
          "bg-brand text-brand-foreground shadow-[0_12px_30px_color-mix(in_srgb,var(--brand)_45%,transparent)]",
          "transition-transform duration-200 hover:scale-[1.06] active:scale-95"
        )}
      >
        <Phone className="size-6" />
      </button>
    </div>
  );
}
