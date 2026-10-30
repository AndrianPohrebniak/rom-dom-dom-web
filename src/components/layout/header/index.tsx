"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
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
              className="cursor-pointer rounded-full px-3 py-2 text-sm font-semibold text-ink/70 transition-all duration-200 hover:scale-[1.04] hover:bg-brand/25 hover:text-ink"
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
                    className="cursor-pointer rounded-xl px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-brand/20"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8 space-y-3 border-t pt-6">
                <a
                  href={`tel:${links.phone}`}
                  className="flex cursor-pointer items-center gap-2 rounded-full bg-brand/15 px-3 py-2 text-sm font-bold"
                >
                  <Phone className="size-4 text-brand-ink" />
                  {links.phoneDisplay}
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
