"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { links } from "@/constants/links";
import { openCallbackDialog } from "@/constants/lead-actions";
import { cn } from "@/lib/utils";

export function PhoneFab() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={links.telegram}
        target="_blank"
        rel="noreferrer"
        aria-label="Чат у Telegram"
        title="Чат у Telegram"
        className={cn(
          "inline-flex size-14 cursor-pointer items-center justify-center rounded-full",
          "bg-telegram text-white",
          "shadow-[0_12px_28px_color-mix(in_srgb,var(--telegram)_40%,transparent)]",
          "transition-transform duration-200 hover:scale-[1.06] active:scale-95"
        )}
      >
        <Image
          src="/icons/telegram.svg"
          alt=""
          width={28}
          height={28}
          className="size-7"
        />
      </a>

      <button
        type="button"
        aria-label="Зателефонувати мені"
        onClick={openCallbackDialog}
        className={cn(
          "inline-flex h-14 cursor-pointer items-center gap-2.5 rounded-full",
          "bg-brand px-5 text-sm font-extrabold tracking-tight text-brand-foreground",
          "shadow-[0_12px_30px_color-mix(in_srgb,var(--brand)_45%,transparent)]",
          "transition-transform duration-200 hover:scale-[1.04] active:scale-95"
        )}
      >
        <Phone className="size-5 shrink-0" strokeWidth={2.4} />
        Зателефонувати мені
      </button>
    </div>
  );
}
