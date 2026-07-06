"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/products";
import {
  CircleDot, Square, Cog, Gauge, Shield,
  Zap, ArrowUpDown, Filter, Lightbulb, Car,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  CircleDot, Square, Cog, Gauge, Shield,
  Zap, ArrowUpDown, Filter, Lightbulb, Car,
};

const catImages = [
  "https://picsum.photos/seed/brakedisc/400/400",
  "https://picsum.photos/seed/brakepad/400/400",
  "https://picsum.photos/seed/clutchplate/400/400",
  "https://picsum.photos/seed/pressureplate/400/400",
  "https://picsum.photos/seed/rubberpart/400/400",
  "https://picsum.photos/seed/enginepart/400/400",
  "https://picsum.photos/seed/suspension/400/400",
  "https://picsum.photos/seed/oilfilter/400/400",
  "https://picsum.photos/seed/headlight/400/400",
  "https://picsum.photos/seed/caraccessory/400/400",
];

export function CategoriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest text-accent-red font-bold">Browse</span>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight mt-0.5">Shop By Category</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon] || Cog;
          return (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group relative flex flex-col items-center justify-end overflow-hidden rounded-xl aspect-square border border-border-subtle"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={catImages[i]}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="relative z-10 p-3 text-center w-full">
                  <Icon size={18} className="text-accent-red mx-auto mb-1" />
                  <p className="text-white text-xs font-bold leading-tight">{cat.name}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
