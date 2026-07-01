"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useWishlistStore } from "@/store/cart";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { ids } = useWishlistStore();
  const wishlist = products.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-black mb-8 flex items-center gap-3">
        <Heart size={28} className="text-accent-red" fill="currentColor" />
        Wishlist
        <span className="text-muted font-normal text-xl">({wishlist.length} items)</span>
      </h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-24 text-muted">
          <Heart size={60} className="mx-auto opacity-20 mb-4" />
          <h2 className="text-xl font-semibold text-foreground">Your wishlist is empty</h2>
          <p className="text-sm mt-2">Save your favourite products here</p>
          <Link href="/shop" className="mt-6 inline-flex items-center gap-2 bg-accent-red text-white font-bold px-6 py-3 rounded-xl hover:bg-accent-red-dark transition">
            Browse Products <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {wishlist.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
