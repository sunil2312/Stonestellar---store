import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CollectionGrid } from "@/components/collection-grid";
import { getCollection, getCollections } from "@/lib/catalog";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCollection(slug);
  return c ? { title: c.name, description: c.description ?? undefined } : {};
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();

  return (
    <>
      <section className="relative h-[42vh] min-h-[320px] overflow-hidden bg-charcoal">
        {collection.heroImage && (
          <Image src={collection.heroImage} alt="" fill priority sizes="100vw" className="object-cover opacity-75" unoptimized={collection.heroImage.endsWith(".svg")} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-12 text-stone-50">
          <h1 className="font-display text-5xl sm:text-6xl">{collection.name}</h1>
          {collection.description && <p className="mt-4 max-w-2xl text-stone-200">{collection.description}</p>}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pt-10">
        <CollectionGrid products={collection.products} />
      </section>
    </>
  );
}
