// Plain, serializable shapes for the storefront. Prices are in cents.

export type CollectionCard = {
  slug: string;
  name: string;
  description: string | null;
  heroImage: string | null;
};

export type ProductCard = {
  slug: string;
  name: string;
  material: string;
  color: string | null;
  finish: string | null;
  kind: string;
  unit: string;
  image: { url: string; alt: string } | null;
  fromPrice: number;
  sizes: string[];
  inStock: boolean;
};

export type ProductDetail = ProductCard & {
  description: string | null;
  collection: { slug: string; name: string } | null;
  images: { url: string; alt: string; width: number; height: number }[];
  variants: {
    sku: string;
    size: string | null;
    thickness: string | null;
    price: number;
    onHand: number;
    slab: { lotNumber: string | null; lengthIn: number; widthIn: number; thicknessCm: number } | null;
  }[];
};

export const UNIT_LABEL: Record<string, string> = {
  EACH: "each",
  BOX: "per box",
  BAG: "per bag",
  PALLET: "per pallet",
  TON: "per ton",
  CUBIC_YARD: "per cubic yard",
  SQ_FT: "per sq ft",
  SLAB: "per slab",
};

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

