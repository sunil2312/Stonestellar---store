"use client";

import { useState } from "react";
import { formatPrice, UNIT_LABEL, type ProductDetail } from "@/lib/format";

function label(v: ProductDetail["variants"][number]) {
  return [v.size, v.thickness].filter(Boolean).join(" · ") || v.sku;
}

// Size / thickness choice, live price and stock for the chosen variant.
export function VariantPicker({ product }: { product: ProductDetail }) {
  const [sku, setSku] = useState(product.variants.at(0)?.sku ?? "");
  const v = product.variants.find((x) => x.sku === sku);
  if (!v) return null;

  return (
    <div>
      <p className="text-3xl">
        {formatPrice(v.price)} <span className="text-base text-stone-600">{UNIT_LABEL[product.unit]}</span>
      </p>

      {product.variants.length > 1 && (
        <fieldset className="mt-8">
          <legend className="text-[11px] tracking-[0.2em] uppercase text-stone-600">
            {product.kind === "SLAB" ? "Slab" : "Size"}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.variants.map((x) => (
              <button
                key={x.sku}
                type="button"
                onClick={() => setSku(x.sku)}
                aria-pressed={x.sku === sku}
                className={`border px-4 py-2 text-sm ${x.sku === sku ? "border-charcoal bg-charcoal text-stone-50" : "border-stone-400 hover:border-charcoal"} ${x.onHand <= 0 ? "line-through opacity-50" : ""}`}
              >
                {label(x)}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {v.slab && (
        <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-stone-200 py-5 text-sm">
          <div>
            <dt className="text-[11px] tracking-[0.2em] uppercase text-stone-600">Size</dt>
            <dd className="mt-1">{v.slab.lengthIn}″ × {v.slab.widthIn}″</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.2em] uppercase text-stone-600">Thickness</dt>
            <dd className="mt-1">{v.slab.thicknessCm} cm</dd>
          </div>
          <div>
            <dt className="text-[11px] tracking-[0.2em] uppercase text-stone-600">Lot</dt>
            <dd className="mt-1">{v.slab.lotNumber ?? "—"}</dd>
          </div>
        </dl>
      )}

      <p className={`mt-6 text-sm ${v.onHand > 0 ? "text-stone-600" : "text-red-700"}`}>
        {v.onHand > 0 ? (product.kind === "SLAB" ? "In stock, one of a kind" : "In stock") : "Sold out"} · SKU {v.sku}
      </p>

      <button
        type="button"
        disabled
        title="Cart and checkout arrive in week 4"
        className="mt-8 w-full bg-charcoal py-4 text-xs tracking-[0.25em] text-stone-50 uppercase disabled:opacity-60"
      >
        Add to cart
      </button>
      <p className="mt-2 text-center text-xs text-stone-600">Preview build: cart and checkout arrive in week 4.</p>
    </div>
  );
}
