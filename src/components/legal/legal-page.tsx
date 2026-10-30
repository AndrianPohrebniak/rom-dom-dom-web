import Link from "next/link";
import { BrandLogo } from "@/components/brand/logo";
import { legalDocuments, type LegalDocument } from "@/constants/legal";
import { cn } from "@/lib/utils";

function LegalBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 -left-16 size-64 rounded-full bg-brand/15 blur-3xl" />
      <div className="absolute top-[22%] -right-16 size-56 rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute top-24 right-[14%] size-28 rounded-full border border-brand/15" />
      <div className="absolute top-32 right-[17%] size-16 rounded-full border border-dashed border-ink/12" />
      <div className="absolute bottom-[36%] left-[6%] size-20 rounded-full border-2 border-brand/12" />
      <span className="absolute top-[18%] left-[12%] size-2.5 rounded-full bg-brand/40" />
      <span className="absolute top-[42%] left-[8%] size-2 rounded-full bg-ink/15" />
      <span className="absolute top-[36%] right-[10%] size-2 rounded-full bg-brand/30" />
    </div>
  );
}

function BlockContent({
  block,
}: {
  block: LegalDocument["sections"][number]["blocks"][number];
}) {
  if (block.type === "clause") {
    return (
      <div className="space-y-2">
        <p className="text-base leading-relaxed font-medium text-ink/85">
          <span className="mr-1.5 font-extrabold text-brand-ink">{block.id}.</span>
          {block.text}
        </p>
        {block.bullets && block.bullets.length > 0 ? (
          <ul className="space-y-1.5 pl-5">
            {block.bullets.map((item) => (
              <li
                key={item}
                className="relative pl-3 text-base leading-relaxed font-medium text-ink/80 before:absolute before:top-[0.55em] before:left-0 before:size-1.5 before:rounded-full before:bg-brand"
              >
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  }

  if (block.type === "bullets") {
    return (
      <ul className="space-y-1.5 pl-1">
        {block.items.map((item) => (
          <li
            key={item}
            className="relative pl-4 text-base leading-relaxed font-medium text-ink/80 before:absolute before:top-[0.55em] before:left-0 before:size-1.5 before:rounded-full before:bg-brand"
          >
            {item}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p className="text-base leading-relaxed font-medium text-ink/85">{block.text}</p>
  );
}

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <div className="relative flex min-h-full flex-1 flex-col overflow-hidden bg-[#fffdf8]">
      <LegalBackdrop />

      <header className="relative border-b border-ink/8 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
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

      <main className="relative mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:py-16">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 inline-flex rounded-full bg-brand/20 px-3 py-1 text-sm font-bold tracking-wide text-brand-ink uppercase">
            {document.eyebrow}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {document.title}
          </h1>
          <p className="mt-4 text-lg font-medium text-ink/75">{document.summary}</p>
        </div>

        <div className="mb-8 space-y-4 rounded-[1.75rem] border border-brand/20 bg-white/80 p-5 shadow-[0_18px_44px_color-mix(in_srgb,var(--ink)_6%,transparent)] sm:p-7">
          {document.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="text-base leading-relaxed font-medium text-ink/85"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-5">
          {document.sections.map((section, index) => (
            <section
              key={section.num}
              className={cn(
                "rounded-[1.5rem] border bg-white/90 p-5 sm:p-6",
                index % 2 === 0
                  ? "border-brand/18 shadow-[0_12px_30px_color-mix(in_srgb,var(--brand)_10%,transparent)]"
                  : "border-ink/8"
              )}
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-black text-brand-foreground">
                  {section.num}
                </span>
                <h2 className="pt-1.5 text-lg font-extrabold tracking-tight text-ink">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-3 pl-0 sm:pl-12">
                {section.blocks.map((block, blockIndex) => (
                  <BlockContent
                    key={`${section.num}-${blockIndex}`}
                    block={block}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {document.contact.length > 0 ? (
          <div className="mt-8 rounded-[1.5rem] border border-ink/10 bg-white px-5 py-6 sm:px-7">
            <p className="mb-3 text-sm font-bold tracking-wide text-brand-ink uppercase">
              Звʼяжіться з нами
            </p>
            <ul className="space-y-1.5 text-base font-medium text-ink/75">
              {document.contact.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/10 pt-6 text-sm">
          {legalDocuments.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className={cn(
                "font-semibold transition-colors hover:text-brand-ink",
                item.slug === document.slug
                  ? "text-brand-ink"
                  : "text-muted-foreground"
              )}
            >
              {item.eyebrow}
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
