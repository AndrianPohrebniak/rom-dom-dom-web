"use client";

import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { fleet } from "@/constants/fleet";

export function Fleet() {
  return (
    <section id="fleet" className="scroll-mt-24 border-b bg-background">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-brand-ink uppercase">
            Автопарк
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Машини, на яких навчаєшся
          </h2>
          <p className="mt-4 text-muted-foreground">
            МКП або АКП — обираєш у додатку. Навчальне авто прибуває на вказану
            адресу.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {fleet.map((car, index) => (
            <Reveal
              key={car.id}
              delay={index * 0.05}
              y={32}
              x={index % 2 === 0 ? -14 : 14}
            >
              <article className="overflow-hidden rounded-3xl border bg-surface">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={car.photo}
                    alt={car.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="flex items-start justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-lg font-semibold text-ink">{car.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {car.note}
                    </p>
                  </div>
                  <Badge className="rounded-full bg-brand/15 text-brand-ink hover:bg-brand/20">
                    {car.transmission}
                  </Badge>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
