import type { ReactNode } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path
        d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16.5H6.5A2.5 2.5 0 0 0 4 22V5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8 7h8M8 10.5h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WheelIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 4.8v4.2M12 15v4.2M4.8 12h4.2M15 12h4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <rect
        x="7"
        y="3"
        width="10"
        height="18"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M10 6.5h4M11 17.5h2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

const quickLinks: {
  href: string;
  label: string;
  hint: string;
  tone: string;
  iconTone: string;
  icon: ReactNode;
}[] = [
  {
    href: "/#theory",
    label: "Теорія",
    hint: "лекції й тести",
    tone: "border-brand/35 bg-[#fff8d6] -rotate-1",
    iconTone: "bg-brand text-brand-foreground",
    icon: <BookIcon />,
  },
  {
    href: "/#practice",
    label: "Практика",
    hint: "авто до тебе",
    tone: "border-[#ffb4a2]/70 bg-[#fff0ea] rotate-1",
    iconTone: "bg-[#ff7a45] text-white",
    icon: <WheelIcon />,
  },
  {
    href: "/#app",
    label: "Додаток",
    hint: "усе в телефоні",
    tone: "border-ink/15 bg-white -rotate-1",
    iconTone: "bg-ink text-white",
    icon: <PhoneIcon />,
  },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[#fffdf8]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 -left-20 size-80 rounded-full bg-brand/25 blur-3xl" />
        <div className="absolute top-[35%] -right-24 size-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 size-72 rounded-full bg-[#ff7a45]/12 blur-3xl" />
        <div className="absolute top-[18%] right-[16%] size-36 rounded-full border-2 border-dashed border-brand/30" />
        <div className="absolute bottom-[22%] left-[10%] size-24 rounded-full border border-ink/10" />
        <span className="absolute top-[28%] left-[14%] size-3 rounded-full bg-brand/55" />
        <span className="absolute top-[48%] right-[22%] size-2.5 rounded-full bg-ink/20" />
        <span className="absolute bottom-[32%] right-[12%] size-2 rounded-full bg-brand/40" />
      </div>

      <header className="relative z-10 border-b border-ink/8 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="relative block h-8 w-[150px]" aria-label="На головну">
            <BrandLogo />
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-muted-foreground transition-colors hover:text-ink"
          >
            На головну
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <p className="mb-5 inline-flex rounded-full bg-brand/20 px-3 py-1 text-sm font-bold tracking-wide text-brand-ink uppercase">
          Помилка 404
        </p>

        <p
          aria-hidden
          className="select-none text-[7.5rem] leading-none font-black tracking-tighter text-ink/[0.07] sm:text-[10rem]"
        >
          404
        </p>

        <h1 className="-mt-10 text-3xl font-extrabold tracking-tight text-ink sm:-mt-14 sm:text-5xl">
          Ой, тут порожня смуга
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
          Такої сторінки немає. Можливо, посилання застаріле — або GPS трохи
          збився. Давай повернемось на головну.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "brand", size: "lg" }))}>
            На головну
          </Link>
          <Link
            href="/#contacts"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Залишити заявку
          </Link>
        </div>

        <div className="mt-12 grid w-full max-w-xl gap-3 sm:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-[1.35rem] border px-3.5 py-3.5 text-left",
                "shadow-[0_10px_28px_color-mix(in_srgb,var(--ink)_5%,transparent)]",
                "transition-transform hover:-translate-y-1 hover:scale-[1.03]",
                item.tone
              )}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-2xl",
                  item.iconTone
                )}
              >
                {item.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-extrabold text-ink">
                  {item.label}
                </span>
                <span className="block text-[11px] font-medium text-muted-foreground">
                  {item.hint}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
