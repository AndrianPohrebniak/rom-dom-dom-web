"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Car,
  CarFront,
  Menu,
  MessageCircle,
  Phone,
  Route,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems } from "@/constants/nav";
import { links } from "@/constants/links";
import { openLeadDialog } from "@/constants/lead-actions";
import { useScreen } from "@/hooks/useScreen";
import { cn } from "@/lib/utils";

const navIcons: Record<(typeof navItems)[number]["href"], LucideIcon> = {
  "#theory": BookOpen,
  "#practice": Car,
  "#how": Route,
  "#app": Smartphone,
  "#instructors": Users,
  "#fleet": CarFront,
  "#contacts": MessageCircle,
};

const navTones = [
  "bg-brand/20 text-brand-ink",
  "bg-[#ffe0ea] text-[#be123c]",
  "bg-[#fff0e0] text-[#c2410c]",
  "bg-ink/10 text-ink",
  "bg-brand/15 text-brand-ink",
  "bg-[#ffe8d6] text-[#9a3412]",
  "bg-[#e8f6fc] text-[#0284c7]",
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDesktop } = useScreen();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  function handleLeadClick() {
    setMenuOpen(false);
    openLeadDialog();
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-border/80 bg-background/90 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-background/80 backdrop-blur-md"
      )}
    >
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6">
        <Link
          href="/"
          className="relative h-8 w-[158px] shrink-0 cursor-pointer sm:h-9 sm:w-[172px]"
        >
          <BrandLogo priority />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cursor-pointer rounded-full px-3 py-2 text-[15px] font-semibold text-ink/80 transition-all duration-200 hover:scale-[1.04] hover:bg-brand/25 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${links.phone}`}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-brand/20 px-3.5 py-2 text-sm font-bold text-ink transition-all hover:scale-[1.03] hover:bg-brand/35 md:inline-flex"
          >
            <Phone className="size-4 text-brand-ink" />
            {links.phoneDisplay}
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "border-brand/30 bg-brand/10 hover:bg-brand/20 lg:hidden"
              )}
            >
              <Menu className="size-5" />
              <span className="sr-only">Меню</span>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,21rem)] gap-0 overflow-hidden border-l-brand/20 bg-[#fffdf8] p-0"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="absolute -top-16 -right-10 size-40 rounded-full bg-brand/25 blur-3xl" />
                <div className="absolute bottom-24 -left-12 size-36 rounded-full bg-[#ff7a45]/12 blur-3xl" />
                <div className="absolute top-36 right-6 size-16 rounded-full border border-dashed border-brand/25" />
              </div>

              <SheetHeader className="relative border-b border-ink/8 px-5 pt-5 pb-4">
                <div className="relative mb-3 h-8 w-[148px]">
                  <BrandLogo />
                </div>
                <SheetTitle className="text-left text-xl font-extrabold tracking-tight text-ink">
                  Куди поїдемо?
                </SheetTitle>
                <p className="text-base font-medium text-ink/75">
                  Обери розділ — або одразу залиш заявку
                </p>
              </SheetHeader>

              <nav className="relative mt-3 flex flex-col gap-2 px-4">
                {navItems.map((item, index) => {
                  const Icon = navIcons[item.href];
                  const tone = navTones[index % navTones.length];

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "group flex cursor-pointer items-center gap-3 rounded-2xl border border-transparent bg-white/80 px-3 py-3",
                        "shadow-[0_8px_22px_color-mix(in_srgb,var(--ink)_4%,transparent)]",
                        "transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white hover:shadow-[0_12px_28px_color-mix(in_srgb,var(--ink)_8%,transparent)]"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-110 group-hover:rotate-3",
                          tone
                        )}
                      >
                        <Icon className="size-5" strokeWidth={2.25} />
                      </span>
                      <span className="text-[15px] font-extrabold tracking-tight text-ink">
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="relative mt-auto space-y-3 border-t border-ink/8 bg-white/70 px-4 py-5 backdrop-blur-sm">
                <a
                  href={`tel:${links.phone}`}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-brand/25 bg-brand/15 px-3.5 py-3 transition-transform hover:scale-[1.02]"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-brand-foreground">
                    <Phone className="size-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold tracking-wide text-brand-ink uppercase">
                      Подзвони
                    </span>
                    <span className="block text-sm font-extrabold text-ink">
                      {links.phoneDisplay}
                    </span>
                  </span>
                </a>
                <Button
                  type="button"
                  variant="brand"
                  size="lg"
                  onClick={handleLeadClick}
                  className="w-full"
                >
                  Залишити заявку
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
