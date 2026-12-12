import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getBanners, getCollections, getFeaturedProducts } from "@/lib/catalog";

export default async function HomePage() {
  const [banners, collections, featured] = await Promise.all([
    getBanners(),
    getCollections(),
    getFeaturedProducts(8),
  ]);
  const hero = banners.hero;

  return (
    <>
      {hero && (
        <section className="relative h-[78vh] min-h-[520px] overflow-hidden bg-charcoal">
          {hero.imageUrl && (
            <Image src={hero.imageUrl} alt="" fill priority sizes="100vw" className="object-cover opacity-80" unoptimized={hero.imageUrl.endsWith(".svg")} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 text-stone-50">
            <h1 className="max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">{hero.title}</h1>
            {hero.subtitle && <p className="mt-6 max-w-xl text-lg text-stone-200">{hero.subtitle}</p>}
            {hero.linkUrl && (
              <Link href={hero.linkUrl} className="mt-10 inline-block w-fit border border-stone-50 px-8 py-3 text-xs tracking-[0.25em] uppercase transition hover:bg-stone-50 hover:text-charcoal">
                Explore slabs
              </Link>
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 pt-24">
        <h2 className="font-display text-4xl">Shop by material</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-stone-200">
              {c.heroImage && (
                <Image src={c.heroImage} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" unoptimized={c.heroImage.endsWith(".svg")} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 p-6 text-stone-50">
                <h3 className="font-display text-3xl">{c.name}</h3>
                <p className="mt-1 text-xs tracking-[0.2em] uppercase opacity-80">Shop now</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pt-24">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-4xl">Featured stone</h2>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* Sponsored vendor slot: filled from the admin in week 7. */}
      <section className="mx-auto max-w-7xl px-6 pt-24" aria-label="Sponsored">
        <div className="flex h-40 items-center justify-center border border-dashed border-stone-400 text-xs tracking-[0.2em] uppercase text-stone-600">
          Sponsored vendor placement
        </div>
      </section>
    </>
  );
}
