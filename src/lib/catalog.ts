import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";

export type { CollectionCard, ProductCard, ProductDetail } from "@/lib/format";
import type { CollectionCard, ProductCard, ProductDetail } from "@/lib/format";

const productCardInclude = {
  images: { orderBy: { sortOrder: "asc" as const }, take: 1 },
  variants: { where: { active: true }, include: { stock: true } },
} as const;

type ProductWithCardData = Awaited<ReturnType<typeof loadCardRows>>[number];

function loadCardRows(where: object) {
  return db.product.findMany({
    where: { published: true, ...where },
    include: productCardInclude,
    orderBy: { name: "asc" },
  });
}

function toCard(p: ProductWithCardData): ProductCard {
  const prices = p.variants.map((v) => v.retailPrice);
  const onHand = p.variants.reduce(
    (sum, v) => sum + v.stock.reduce((s, l) => s + Number(l.onHand), 0),
    0,
  );
  return {
    slug: p.slug,
    name: p.name,
    material: p.material,
    color: p.color,
    finish: p.finish,
    kind: p.kind,
    unit: p.unit,
    image: p.images[0] ? { url: p.images[0].url, alt: p.images[0].alt } : null,
    fromPrice: prices.length ? Math.min(...prices) : 0,
    sizes: p.variants.map((v) => [v.size, v.thickness].filter(Boolean).join(", ")).filter(Boolean),
    inStock: onHand > 0,
  };
}

export async function getCollections(): Promise<CollectionCard[]> {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");
  const rows = await db.collection.findMany({
    where: { tradeOnly: false },
    orderBy: { sortOrder: "asc" },
  });
  return rows.map(({ slug, name, description, heroImage }) => ({ slug, name, description, heroImage }));
}

export async function getCollection(slug: string) {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");
  const c = await db.collection.findUnique({ where: { slug } });
  if (!c || c.tradeOnly) return null;
  const rows = await loadCardRows({ collections: { some: { collectionId: c.id } } });
  return {
    slug: c.slug,
    name: c.name,
    description: c.description,
    heroImage: c.heroImage,
    products: rows.map(toCard),
  };
}

export async function getFeaturedProducts(limit = 8): Promise<ProductCard[]> {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");
  const rows = await loadCardRows({});
  return rows.slice(0, limit).map(toCard);
}

export async function getProduct(slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheTag("catalog");
  cacheLife("hours");
  const p = await db.product.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      variants: { where: { active: true }, include: { stock: true, slab: true }, orderBy: { retailPrice: "asc" } },
      collections: { include: { collection: true }, take: 1 },
    },
  });
  if (!p || !p.published) return null;
  const card = toCard({ ...p, images: p.images.slice(0, 1) });
  const c = p.collections[0]?.collection;
  return {
    ...card,
    description: p.description,
    collection: c ? { slug: c.slug, name: c.name } : null,
    images: p.images.map(({ url, alt, width, height }) => ({ url, alt, width, height })),
    variants: p.variants.map((v) => ({
      sku: v.sku,
      size: v.size,
      thickness: v.thickness,
      price: v.retailPrice,
      onHand: v.stock.reduce((s, l) => s + Number(l.onHand), 0),
      slab: v.slab
        ? {
            lotNumber: v.slab.lotNumber,
            lengthIn: Number(v.slab.lengthIn),
            widthIn: Number(v.slab.widthIn),
            thicknessCm: Number(v.slab.thicknessCm),
          }
        : null,
    })),
  };
}

export async function getAllProductSlugs() {
  "use cache";
  cacheTag("catalog");
  const rows = await db.product.findMany({ where: { published: true }, select: { slug: true } });
  return rows.map((r) => r.slug);
}

export async function getBanners() {
  "use cache";
  cacheTag("promotions");
  cacheLife("minutes");
  const rows = await db.promoBanner.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
  // Start/end dates are applied when the admin banner editor lands (week 5).
  return {
    hero:
      rows
        .filter((b) => b.placement === "HOME_HERO")
        .map((b) => ({ title: b.title, subtitle: b.subtitle, imageUrl: b.imageUrl, linkUrl: b.linkUrl }))[0] ?? null,
    scroller: rows.filter((b) => b.placement === "SALE_SCROLLER").map((b) => ({ id: b.id, title: b.title, linkUrl: b.linkUrl })),
  };
}
