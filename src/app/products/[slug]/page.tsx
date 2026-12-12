import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product-gallery";
import { VariantPicker } from "@/components/variant-picker";
import { getAllProductSlugs, getProduct } from "@/lib/catalog";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  return p ? { title: p.name, description: p.description ?? undefined } : {};
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const specs = [
    ["Material", product.material],
    ["Color", product.color],
    ["Finish", product.finish],
  ].filter((s): s is [string, string] => Boolean(s[1]));

  return (
    <div className="mx-auto max-w-7xl px-6 pt-8">
      <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-stone-600">
        <Link href="/" className="hover:text-charcoal">Home</Link>
        {product.collection && (
          <>
            {" / "}
            <Link href={`/collections/${product.collection.slug}`} className="hover:text-charcoal">{product.collection.name}</Link>
          </>
        )}
      </nav>

      <div className="mt-6 grid gap-12 lg:grid-cols-[3fr_2fr]">
        <ProductGallery images={product.images} />

        <div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-stone-600">{product.material}</p>
          <h1 className="mt-2 font-display text-5xl leading-tight">{product.name}</h1>
          {product.description && <p className="mt-6 text-stone-600">{product.description}</p>}

          <div className="mt-8">
            <VariantPicker product={product} />
          </div>

          <dl className="mt-10 divide-y divide-stone-200 border-y border-stone-200 text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between py-3">
                <dt className="text-stone-600">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="flex justify-between py-3">
              <dt className="text-stone-600">Delivery</dt>
              <dd>Flat $399 per order, or free yard pickup</dd>
            </div>
          </dl>

          <Link href="/trade" className="mt-6 inline-block text-sm underline underline-offset-4">
            Trade pricing for contractors and builders
          </Link>
        </div>
      </div>
    </div>
  );
}
