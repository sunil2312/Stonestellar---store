import Link from "next/link";
import type { CollectionCard } from "@/lib/format";

export function SiteFooter({ collections }: { collections: CollectionCard[] }) {
  return (
    <footer className="mt-24 bg-charcoal text-stone-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[0.25em] uppercase">Stone Stellar</p>
          <p className="mt-3 text-sm text-stone-400">Natural stone, slabs and landscape materials. Arizona.</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-stone-400">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="hover:text-brass">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-stone-400">Delivery</p>
          <p className="mt-4 text-sm">Flat $399 delivery on every delivered order. Free pickup at the yard.</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-stone-400">Trade</p>
          <p className="mt-4 text-sm">Contractors, builders and designers get wholesale pricing with a trade account.</p>
          <Link href="/trade" className="mt-3 inline-block text-sm underline underline-offset-4 hover:text-brass">Apply for a trade account</Link>
        </div>
      </div>
    </footer>
  );
}
