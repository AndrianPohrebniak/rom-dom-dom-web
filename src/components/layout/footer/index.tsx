"use client";

import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { Reveal } from "@/components/motion/reveal";
import { navItems } from "@/constants/nav";
import { links } from "@/constants/links";

const socials = [
  { label: "Telegram", href: links.telegram, icon: "/icons/telegram.svg" },
  { label: "Instagram", href: links.instagram, icon: "/icons/instagram.svg" },
  { label: "Facebook", href: links.facebook, icon: "/icons/facebook.svg" },
  { label: "YouTube", href: links.youtube, icon: "/icons/youtube.svg" },
] as const;

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <Reveal className="space-y-4">
          <div className="relative h-9 w-[172px]">
            <BrandLogo />
          </div>
          <p className="max-w-sm text-base leading-relaxed font-medium text-ink/75">
            Автошкола категорії B у Львові. Теорія онлайн або на офлайн,
            практика з виїздом авто до тебе — увесь шлях у додатку.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border bg-background transition-transform hover:scale-[1.06] hover:border-brand/40"
                aria-label={item.label}
              >
                <Image src={item.icon} alt="" width={18} height={18} />
              </a>
            ))}
            <a
              href={links.tiktok}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 cursor-pointer items-center rounded-full border bg-background px-3 text-xs font-semibold transition-transform hover:scale-[1.03] hover:border-brand/40"
            >
              TikTok
            </a>
            <a
              href={links.viber}
              className="inline-flex h-10 cursor-pointer items-center rounded-full border bg-background px-3 text-xs font-semibold transition-transform hover:scale-[1.03] hover:border-brand/40"
            >
              Viber
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <p className="mb-4 text-sm font-semibold">Навігація</p>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-base font-medium text-ink/75 transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mb-4 text-sm font-semibold">Контакти</p>
          <ul className="space-y-3 text-base font-medium text-ink/75">
            <li>
              <a
                href={`tel:${links.phone}`}
                className="font-medium text-foreground hover:text-brand"
              >
                {links.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={links.maps}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                {links.address}
              </a>
            </li>
            <li>
              <a
                href={links.website}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                www.romdomdom.in.ua
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a href={links.appStore} target="_blank" rel="noreferrer">
              <Image
                src="/app/app-store.svg"
                alt="App Store"
                width={120}
                height={40}
              />
            </a>
            <a href={links.googlePlay} target="_blank" rel="noreferrer">
              <Image
                src="/app/google-play.svg"
                alt="Google Play"
                width={120}
                height={40}
              />
            </a>
          </div>
        </Reveal>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-ink/70 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 ROMDOMDOM</p>
            <p>Автошкола · категорія B · Львів</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/ugoda-koristuvacha" className="hover:text-foreground">
              Угода користувача
            </Link>
            <Link
              href="/politika-konfidenciynosti"
              className="hover:text-foreground"
            >
              Політика конфіденційності
            </Link>
            <Link
              href="/politika-sumlinnogo-vikoristannya"
              className="hover:text-foreground"
            >
              Політика сумлінного використання
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
