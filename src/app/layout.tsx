import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SaleScroller } from "@/components/sale-scroller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getBanners, getCollections } from "@/lib/catalog";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: { default: "Stone Stellar | Natural stone, slabs and landscape materials", template: "%s | Stone Stellar" },
  description: "Granite, marble and quartzite slabs, flagstone, landscape rock and backyard materials in Arizona.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [collections, banners] = await Promise.all([getCollections(), getBanners()]);
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SaleScroller items={banners.scroller} />
        <SiteHeader collections={collections} />
        <main className="flex-1">{children}</main>
        <SiteFooter collections={collections} />
      </body>
    </html>
  );
}
