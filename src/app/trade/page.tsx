import type { Metadata } from "next";

export const metadata: Metadata = { title: "Trade accounts" };

export default function TradePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="font-display text-5xl">Trade accounts</h1>
      <p className="mt-6 text-lg text-stone-600">
        Contractors, builders, landscapers and designers get wholesale pricing, tax-exempt purchasing and dedicated
        support. Online sign-up for trade accounts opens soon.
      </p>
    </section>
  );
}
