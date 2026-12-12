import Link from "next/link";

type Item = { id: string; title: string; linkUrl: string | null };

// Scrolling sale strip at the top of every page. Items come from promo banners.
export function SaleScroller({ items }: { items: Item[] }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden bg-charcoal text-stone-100" aria-label="Current promotions">
      <div className="flex w-max animate-marquee gap-16 py-2 text-xs tracking-[0.2em] uppercase hover:[animation-play-state:paused]">
        {loop.map((item, i) =>
          item.linkUrl ? (
            <Link key={`${item.id}-${i}`} href={item.linkUrl} className="whitespace-nowrap hover:text-brass" aria-hidden={i >= items.length}>
              {item.title}
            </Link>
          ) : (
            <span key={`${item.id}-${i}`} className="whitespace-nowrap" aria-hidden={i >= items.length}>
              {item.title}
            </span>
          ),
        )}
      </div>
    </div>
  );
}
