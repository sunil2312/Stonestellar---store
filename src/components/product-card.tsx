import Image from "next/image";
import Link from "next/link";
import { formatPrice, UNIT_LABEL, type ProductCard as Card } from "@/lib/format";

export function ProductCard({ product }: { product: Card }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
        {product.image && (
          <Image
            src={product.image.url}
            alt={product.image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
            unoptimized={product.image.url.endsWith(".svg")}
          />
        )}
        {!product.inStock && (
          <span className="absolute top-3 left-3 bg-stone-50 px-2 py-1 text-[11px] tracking-widest uppercase">Sold out</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-stone-600">{product.material}</p>
          <h3 className="mt-1 font-display text-xl leading-tight">{product.name}</h3>
        </div>
        <p className="shrink-0 text-sm text-right">
          <span className="text-stone-600">from </span>
          {formatPrice(product.fromPrice)}
          <span className="block text-[11px] text-stone-600">{UNIT_LABEL[product.unit]}</span>
        </p>
      </div>
    </Link>
  );
}
