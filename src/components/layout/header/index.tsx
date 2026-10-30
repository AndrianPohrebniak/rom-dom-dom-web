"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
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

  // Закриваємо мобільне меню при переході на desktop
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
          : "border-transparent bg-background/70 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6">
        <Link
          href="/"
          className="relative h-9 w-[148px] shrink-0 sm:h-10 sm:w-[160px]"
        >
          <Image
            src="/brand/logo.svg"
            alt="ROMDOMDOM"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${links.phone}`}
            className="hidden items-center gap-2 text-sm font-medium text-foreground transition-opacity hover:opacity-70 md:inline-flex"
          >
            <Phone className="size-4 text-brand" />
            {links.phoneDisplay}
          </a>

          <button
            type="button"
            onClick={handleLeadClick}
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden h-10 rounded-full bg-brand px-5 text-brand-foreground hover:bg-brand/90 sm:inline-flex"
            )}
          >
            Залишити заявку
          </button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "lg:hidden"
              )}
            >
              <Menu className="size-5" />
              <span className="sr-only">Меню</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="text-left">Меню</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8 space-y-3 border-t pt-6">
                <a
                  href={`tel:${links.phone}`}
                  className="flex items-center gap-2 text-sm font-medium"
                >
                  <Phone className="size-4 text-brand" />
                  {links.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleLeadClick}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-11 w-full rounded-full bg-brand text-brand-foreground hover:bg-brand/90"
                  )}
                >
                  Залишити заявку
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
