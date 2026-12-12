"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { ProductCard as Card } from "@/lib/format";

type Sort = "featured" | "price-asc" | "price-desc";

function unique(values: (string | null)[]) {
  return [...new Set(values.filter((v): v is string => Boolean(v)))].sort();
}

// Filters by material, finish, color and size; sorts by price. Runs in the
// browser because a collection holds at most a few hundred products.
export function CollectionGrid({ products }: { products: Card[] }) {
  const [material, setMaterial] = useState("");
  const [finish, setFinish] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const options = useMemo(
    () => ({
      material: unique(products.map((p) => p.material)),
      finish: unique(products.map((p) => p.finish)),
      color: unique(products.map((p) => p.color)),
      size: unique(products.flatMap((p) => p.sizes)),
    }),
    [products],
  );

  const shown = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!material || p.material === material) &&
        (!finish || p.finish === finish) &&
        (!color || p.color === color) &&
        (!size || p.sizes.includes(size)),
    );
    if (sort === "price-asc") list.sort((a, b) => a.fromPrice - b.fromPrice);
    if (sort === "price-desc") list.sort((a, b) => b.fromPrice - a.fromPrice);
    return list;
  }, [products, material, finish, color, size, sort]);

  const filters: { label: string; value: string; set: (v: string) => void; options: string[] }[] = [
    { label: "Material", value: material, set: setMaterial, options: options.material },
    { label: "Size", value: size, set: setSize, options: options.size },
    { label: "Color", value: color, set: setColor, options: options.color },
    { label: "Finish", value: finish, set: setFinish, options: options.finish },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4 border-y border-stone-200 py-5">
        {filters
          .filter((f) => f.options.length > 1)
          .map((f) => (
            <label key={f.label} className="flex flex-col gap-1 text-[11px] tracking-[0.2em] uppercase text-stone-600">
              {f.label}
              <select
                value={f.value}
                onChange={(e) => f.set(e.target.value)}
                className="min-w-40 border border-stone-200 bg-stone-50 px-3 py-2 text-sm tracking-normal normal-case text-charcoal"
              >
                <option value="">All</option>
                {f.options.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>
          ))}
        <label className="ml-auto flex flex-col gap-1 text-[11px] tracking-[0.2em] uppercase text-stone-600">
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="border border-stone-200 bg-stone-50 px-3 py-2 text-sm tracking-normal normal-case text-charcoal"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price, low to high</option>
            <option value="price-desc">Price, high to low</option>
          </select>
        </label>
      </div>
      <p className="mt-6 text-sm text-stone-600" aria-live="polite">
        {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>
      <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  );
}
