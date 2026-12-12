import Link from "next/link";
import type { CollectionCard } from "@/lib/format";

// Short top menu: one link per material collection, plus trade sign-in.
export function SiteHeader({ collections }: { collections: CollectionCard[] }) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        {/* Text wordmark until the logo file is supplied. */}
        <Link href="/" className="shrink-0 whitespace-nowrap font-display text-2xl tracking-[0.15em] uppercase">
          Stone Stellar<span className="align-super text-[0.5em]">™</span>
        </Link>
        <nav aria-label="Collections" className="hidden min-[1360px]:block">
          <ul className="flex gap-5 whitespace-nowrap text-[13px] tracking-wide text-stone-600">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="hover:text-charcoal">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-5 whitespace-nowrap text-[13px]">
          <Link href="/trade" className="hidden text-stone-600 hover:text-charcoal 2xl:inline">Trade accounts</Link>
          <span className="rounded-full border border-stone-400 px-4 py-1.5 text-stone-600" title="Cart arrives in week 4">
            Cart (0)
          </span>
        </div>
      </div>
      <nav aria-label="Collections" className="border-t border-stone-200 min-[1360px]:hidden">
        <ul className="flex gap-5 overflow-x-auto px-6 py-3 text-[13px] whitespace-nowrap text-stone-600">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link href={`/collections/${c.slug}`}>{c.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
