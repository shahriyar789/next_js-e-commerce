"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/data/products";
import {
  Sparkles, Armchair, Car, SprayCan, Lightbulb,
  Cpu, Wrench, Cog, ShieldCheck, CircleDot,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Sparkles, Armchair, Car, SprayCan, Lightbulb,
  Cpu, Wrench, Cog, ShieldCheck, CircleDot,
};

const catImages = [
  "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400&q=80",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=400&q=80",
  "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&q=80",
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&q=80",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&q=80",
  "https://images.unsplash.com/photo-1518306727298-4c17e1bf6942?w=400&q=80",
  "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80", // Tools - fixed
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80",
  "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&q=80",
  "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&q=80",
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
               
               <img
  src={catImages[i]}
  alt={cat.name}
  onError={(e) => {
    (e.target as HTMLImageElement).src =
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&q=80";
  }}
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
