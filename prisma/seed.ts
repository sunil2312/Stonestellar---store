// Sample catalog for development and design review.
// Product names, prices and stock are examples only; the real catalog
// (500-600 items) arrives by CSV import in week 3.
import "dotenv/config";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import type { ProductKind, SaleUnit } from "../src/generated/prisma/enums";
import { stonePlaceholderSvg } from "../scripts/placeholder";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

const collections = [
  { slug: "slabs", name: "Slabs & Countertops", description: "Granite, marble and quartzite slabs, each shown as the exact piece you take home.", color: "#d9d4cc", vein: "#6b6258" },
  { slug: "landscape-rock", name: "Landscape Rock & Gravel", description: "Decomposed granite, river rock and crushed rock by the ton or cubic yard.", color: "#a8896b", vein: "#5d4a38" },
  { slug: "flagstone-pavers", name: "Flagstone & Pavers", description: "Arizona flagstone, travertine pavers and patio stone.", color: "#c49a6c", vein: "#7a5636" },
  { slug: "boulders", name: "Boulders & Accent Stone", description: "Statement boulders and accent pieces for desert landscapes.", color: "#8c7a6b", vein: "#3d342c" },
  { slug: "backyard", name: "Backyard Materials", description: "Edging, sand, base material and fire pit stone.", color: "#9a9184", vein: "#4f4a43" },
  { slug: "tile-veneer", name: "Tile & Stone Veneer", description: "Natural stone tile and ledgestone veneer for walls and floors.", color: "#b8afa3", vein: "#55504a" },
];

type SeedVariant = {
  size?: string;
  thickness?: string;
  price: number; // dollars
  stock: number;
  slab?: { lot: string; l: number; w: number; cm: number };
};

type SeedProduct = {
  name: string;
  kind: ProductKind;
  unit: SaleUnit;
  material: string;
  color: string;
  finish?: string;
  collection: string;
  base: string;
  vein: string;
  description: string;
  variants: SeedVariant[];
};

const products: SeedProduct[] = [
  {
    name: "Calacatta Gold Marble Slab", kind: "SLAB", unit: "SLAB", material: "Marble", color: "White", finish: "Polished",
    collection: "slabs", base: "#f1ede6", vein: "#9a8466",
    description: "Bright white marble with warm gold veining.",
    variants: [
      { thickness: "2 cm", price: 2850, stock: 1, slab: { lot: "CG-1042", l: 126, w: 63, cm: 2 } },
      { thickness: "3 cm", price: 3400, stock: 1, slab: { lot: "CG-1043", l: 128, w: 65, cm: 3 } },
    ],
  },
  {
    name: "Black Galaxy Granite Slab", kind: "SLAB", unit: "SLAB", material: "Granite", color: "Black", finish: "Polished",
    collection: "slabs", base: "#1d1c1b", vein: "#c9a96a",
    description: "Deep black granite with gold flecks.",
    variants: [{ thickness: "3 cm", price: 1650, stock: 1, slab: { lot: "BG-2201", l: 118, w: 72, cm: 3 } }],
  },
  {
    name: "Taj Mahal Quartzite Slab", kind: "SLAB", unit: "SLAB", material: "Quartzite", color: "Cream", finish: "Leathered",
    collection: "slabs", base: "#e6dccb", vein: "#a68f6f",
    description: "Soft cream quartzite with gentle movement, harder than marble.",
    variants: [{ thickness: "3 cm", price: 2950, stock: 1, slab: { lot: "TM-0318", l: 130, w: 77, cm: 3 } }],
  },
  {
    name: "Madison Gold Decomposed Granite", kind: "BULK", unit: "TON", material: "Granite", color: "Gold",
    collection: "landscape-rock", base: "#b48a55", vein: "#6e5130",
    description: "Compactable decomposed granite for paths and patios.",
    variants: [
      { size: "1/4 in minus", price: 68, stock: 120 },
      { size: "1/2 in screened", price: 72, stock: 80 },
    ],
  },
  {
    name: "Mexican Beach Pebble", kind: "BULK", unit: "BAG", material: "River rock", color: "Black",
    collection: "landscape-rock", base: "#3a3836", vein: "#8a8580",
    description: "Smooth, dark tumbled pebbles for dry creek beds and accents.",
    variants: [
      { size: "1-2 in, 40 lb bag", price: 24, stock: 300 },
      { size: "3-5 in, 40 lb bag", price: 28, stock: 180 },
    ],
  },
  {
    name: "Apache Brown River Rock", kind: "BULK", unit: "TON", material: "River rock", color: "Brown",
    collection: "landscape-rock", base: "#8b6a4e", vein: "#4a3727",
    description: "Rounded river rock in warm desert tones.",
    variants: [
      { size: "1-3 in", price: 95, stock: 60 },
      { size: "3-6 in", price: 105, stock: 40 },
    ],
  },
  {
    name: "Arizona Buckskin Flagstone", kind: "BULK", unit: "TON", material: "Flagstone", color: "Buckskin", finish: "Natural",
    collection: "flagstone-pavers", base: "#c7a173", vein: "#8a6540",
    description: "Classic Arizona sandstone flagstone for patios and walkways.",
    variants: [
      { size: "Patio, 1-1.5 in", price: 420, stock: 25 },
      { size: "Steppers, 2 in", price: 395, stock: 18 },
    ],
  },
  {
    name: "Ivory Travertine Paver", kind: "STANDARD", unit: "SQ_FT", material: "Travertine", color: "Ivory", finish: "Tumbled",
    collection: "flagstone-pavers", base: "#e8dcc6", vein: "#b39d79",
    description: "Cool-to-the-touch travertine pavers for pool decks.",
    variants: [
      { size: "16 x 24 in", thickness: "1.25 in", price: 6, stock: 4200 },
      { size: "24 x 24 in", thickness: "1.25 in", price: 7, stock: 3100 },
    ],
  },
  {
    name: "Desert Granite Boulder", kind: "STANDARD", unit: "EACH", material: "Granite", color: "Tan",
    collection: "boulders", base: "#a48b72", vein: "#5f4c3b",
    description: "Weathered surface granite boulders, sold by size.",
    variants: [
      { size: "Small, 1-2 ft", price: 85, stock: 40 },
      { size: "Medium, 2-3 ft", price: 190, stock: 22 },
      { size: "Large, 3-4 ft", price: 420, stock: 9 },
    ],
  },
  {
    name: "Steel Landscape Edging", kind: "STANDARD", unit: "EACH", material: "Steel", color: "Rust",
    collection: "backyard", base: "#7a4a2e", vein: "#3b2416",
    description: "Weathering steel edging that rusts to a natural patina.",
    variants: [
      { size: "4 in x 8 ft", price: 32, stock: 150 },
      { size: "6 in x 8 ft", price: 44, stock: 90 },
    ],
  },
  {
    name: "Paver Base Sand", kind: "BULK", unit: "CUBIC_YARD", material: "Sand", color: "Tan",
    collection: "backyard", base: "#c9b48f", vein: "#8e7a58",
    description: "Washed concrete sand for leveling under pavers.",
    variants: [{ size: "Per cubic yard", price: 55, stock: 200 }],
  },
  {
    name: "Carbon Black Ledgestone Veneer", kind: "STANDARD", unit: "BOX", material: "Slate", color: "Black", finish: "Split face",
    collection: "tile-veneer", base: "#2b2a29", vein: "#6f6a64",
    description: "Stacked slate panels for feature walls and fireplaces.",
    variants: [{ size: "6 x 24 in, 6 sq ft box", price: 78, stock: 220 }],
  },
];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function main() {
  const outDir = join(process.cwd(), "public", "placeholders");
  mkdirSync(outDir, { recursive: true });

  // Clear sample data (safe for a fresh dev database only).
  await db.stockMovement.deleteMany();
  await db.inventoryLevel.deleteMany();
  await db.priceListEntry.deleteMany();
  await db.productImage.deleteMany();
  await db.slab.deleteMany();
  await db.variant.deleteMany();
  await db.productCollection.deleteMany();
  await db.product.deleteMany();
  await db.collection.deleteMany();
  await db.priceList.deleteMany();
  await db.location.deleteMany();
  await db.promoBanner.deleteMany();
  await db.vendorAd.deleteMany();

  const yard = await db.location.create({ data: { name: "Main yard" } });
  const warehouse = await db.location.create({ data: { name: "Slab warehouse" } });
  const wholesale = await db.priceList.create({ data: { name: "Wholesale", customerType: "WHOLESALE" } });

  let seed = 1;
  const collectionIds: Record<string, string> = {};
  for (const [i, c] of collections.entries()) {
    const file = `collection-${c.slug}.svg`;
    writeFileSync(join(outDir, file), stonePlaceholderSvg({ label: c.name, base: c.color, vein: c.vein, seed: seed++ }));
    const row = await db.collection.create({
      data: { slug: c.slug, name: c.name, description: c.description, heroImage: `/placeholders/${file}`, sortOrder: i },
    });
    collectionIds[c.slug] = row.id;
  }

  let skuN = 1000;
  for (const p of products) {
    const slug = slugify(p.name);
    const images = [0, 1, 2].map((k) => {
      const file = `${slug}-${k + 1}.svg`;
      writeFileSync(
        join(outDir, file),
        stonePlaceholderSvg({ label: p.name.slice(0, 30), base: p.base, vein: p.vein, seed: seed++ }),
      );
      return { url: `/placeholders/${file}`, alt: `${p.name} placeholder ${k + 1}`, width: 1600, height: 1200, sortOrder: k };
    });

    const product = await db.product.create({
      data: {
        slug, name: p.name, kind: p.kind, unit: p.unit, material: p.material, color: p.color,
        finish: p.finish, description: p.description, published: true,
        collections: { create: { collectionId: collectionIds[p.collection] } },
        images: { create: images },
      },
    });

    for (const v of p.variants) {
      const sku = `SS-${skuN++}`;
      const variant = await db.variant.create({
        data: {
          productId: product.id, sku, barcode: sku, size: v.size, thickness: v.thickness,
          retailPrice: Math.round(v.price * 100),
          slab: v.slab ? { create: { lotNumber: v.slab.lot, lengthIn: v.slab.l, widthIn: v.slab.w, thicknessCm: v.slab.cm } } : undefined,
        },
      });
      const locationId = p.kind === "SLAB" ? warehouse.id : yard.id;
      await db.inventoryLevel.create({ data: { variantId: variant.id, locationId, onHand: v.stock } });
      await db.stockMovement.create({ data: { variantId: variant.id, locationId, change: v.stock, reason: "IMPORT", note: "Sample seed" } });
      await db.priceListEntry.create({ data: { priceListId: wholesale.id, variantId: variant.id, price: Math.round(v.price * 100 * 0.85) } });
    }
  }

  writeFileSync(join(outDir, "hero.svg"), stonePlaceholderSvg({ label: "Hero photo", base: "#2a2724", vein: "#b9a27e", seed: 99, width: 2400, height: 1200 }));
  await db.promoBanner.createMany({
    data: [
      { placement: "HOME_HERO", title: "Natural stone, curated in Arizona", subtitle: "Slabs, flagstone and landscape materials for homes, builders and the trade.", imageUrl: "/placeholders/hero.svg", linkUrl: "/collections/slabs" },
      { placement: "SALE_SCROLLER", title: "Sample promotion: 10% off travertine pavers this month", linkUrl: "/collections/flagstone-pavers", sortOrder: 0 },
      { placement: "SALE_SCROLLER", title: "Free yard pickup on every order", sortOrder: 1 },
      { placement: "SALE_SCROLLER", title: "Flat $399 delivery on every delivered order", sortOrder: 2 },
    ],
  });

  console.log(`Seeded ${collections.length} collections and ${products.length} products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
