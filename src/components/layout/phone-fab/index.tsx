"use client";

import { Phone } from "lucide-react";
import { links } from "@/constants/links";
import { cn } from "@/lib/utils";

export function PhoneFab() {
  return (
    <a
      href={`tel:${links.phone}`}
      aria-label={`Передзвонити ${links.phoneDisplay}`}
      className={cn(
        "fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full",
        "bg-brand text-brand-foreground shadow-[0_12px_30px_rgba(255,196,0,0.45)]",
        "transition-transform hover:scale-105 active:scale-95",
        "sm:right-6 sm:bottom-6"
      )}
    >
      <Phone className="size-6" />
    </a>
  );
}
