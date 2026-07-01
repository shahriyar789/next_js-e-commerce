"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { Product, formatPrice } from "@/data/products";
import { useCartStore, useWishlistStore } from "@/store/cart";
import { Badge } from "@/components/ui/badge";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const router = useRouter();
  const wished = has(product.id);
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "group relative flex flex-col bg-charcoal rounded-xl border border-border-subtle overflow-hidden",
        className
      )}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {discount && <Badge>-{discount}%</Badge>}
        {product.isNew && <Badge variant="dark">New</Badge>}
        {product.isFlashSale && <Badge className="bg-orange-500">Flash</Badge>}
        {product.isBestSeller && <Badge className="bg-emerald-600">Best Seller</Badge>}
      </div>

      {/* Wishlist */}
      <button
        onClick={() => toggle(product.id)}
        className="absolute top-3 right-3 z-10 h-8 w-8 rounded-full bg-background/60 backdrop-blur flex items-center justify-center transition hover:bg-accent-red"
        aria-label="Toggle wishlist"
      >
        <Heart
          size={15}
          className={wished ? "fill-accent-red text-accent-red" : "text-foreground"}
        />
      </button>

      {/* Image — single <a> tag only */}
      <div
        className="relative block aspect-[4/3] overflow-hidden bg-charcoal-light cursor-pointer"
        onClick={() => router.push(`/product/${product.slug}`)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Quick Actions overlay — buttons only, no nested links */}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => { e.stopPropagation(); router.push(`/product/${product.slug}`); }}
            className="flex items-center gap-2 bg-white text-black text-xs font-semibold px-4 py-2 rounded-full hover:bg-accent-red hover:text-white transition"
          >
            <Eye size={13} /> View
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); addItem(product); }}
            className="flex items-center gap-2 bg-accent-red text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-accent-red-dark transition"
          >
            <ShoppingCart size={13} /> Add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1.5 p-4">
        <span className="text-[11px] uppercase tracking-widest text-accent-red font-semibold">
          {product.brand}
        </span>
        <Link
          href={`/product/${product.slug}`}
          className="text-sm font-medium leading-snug text-foreground hover:text-accent-red transition-colors line-clamp-2"
        >
          {product.name}
        </Link>
        <StarRating rating={product.rating} count={product.reviewCount} />
        <div className="flex items-center gap-2 mt-1">
          <span className="font-bold text-foreground">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs text-muted line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </div>
        <button
          onClick={() => addItem(product)}
          className="mt-2 w-full flex items-center justify-center gap-2 rounded-lg bg-charcoal-light border border-border-subtle text-sm font-medium py-2 hover:bg-accent-red hover:border-accent-red hover:text-white transition-all duration-200"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
