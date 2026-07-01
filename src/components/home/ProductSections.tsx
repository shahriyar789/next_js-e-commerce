"use client";

import { motion } from "framer-motion";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "./SectionHeader";

export function BestSellersSection() {
  const items = products.filter((p) => p.isBestSeller);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader
        tag="Top Picks"
        title="Best Sellers"
        subtitle="Our most loved products — trusted by thousands of drivers."
        href="/shop?filter=bestseller"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function NewArrivalsSection() {
  const items = products.filter((p) => p.isNew);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 border-t border-border-subtle">
      <SectionHeader
        tag="Just In"
        title="New Arrivals"
        subtitle="Fresh stock just landed — be the first to grab them."
        href="/shop?filter=new"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
