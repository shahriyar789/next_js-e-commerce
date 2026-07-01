"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Heart, ShoppingCart, Zap, Share2, Package,
  CheckCircle, ChevronRight, Star,
} from "lucide-react";
import { Product, formatPrice } from "@/data/products";
import { useCartStore, useWishlistStore } from "@/store/cart";
import { StarRating } from "@/components/ui/star-rating";
import { Badge } from "@/components/ui/badge";

const tabs = ["Description", "Specifications", "Features", "Reviews"];

export function ProductDetailClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [activeTab, setActiveTab] = useState("Description");
  const [added, setAdded] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const wished = has(product.id);

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  function handleAddToCart() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function handleBuyNow() {
    addItem(product, qty);
    window.location.href = "/checkout";
  }

  const images = Array.from(new Set([product.image, ...product.gallery]));

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-foreground transition">Home</Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="hover:text-foreground transition">Shop</Link>
        <ChevronRight size={12} />
        <Link href={`/shop?category=${product.category}`} className="hover:text-foreground transition capitalize">
          {product.category.replace(/-/g, " ")}
        </Link>
        <ChevronRight size={12} />
        <span className="text-foreground line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="aspect-square rounded-2xl overflow-hidden bg-charcoal border border-border-subtle"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`shrink-0 h-20 w-20 rounded-xl overflow-hidden border-2 transition ${
                  activeImage === img ? "border-accent-red" : "border-border-subtle hover:border-muted"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          {/* Brand + Badges */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs uppercase tracking-widest text-accent-red font-bold">{product.brand}</span>
            {discount && <Badge>-{discount}%</Badge>}
            {product.isNew && <Badge variant="dark">New</Badge>}
            {product.isFlashSale && <Badge className="bg-orange-500">Flash Sale</Badge>}
          </div>

          <h1 className="text-2xl md:text-3xl font-black leading-tight">{product.name}</h1>

          <StarRating rating={product.rating} count={product.reviewCount} size={16} />

          {/* Price */}
          <div className="flex items-end gap-3">
            <span className="text-3xl font-black text-foreground">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-muted line-through mb-0.5">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            {product.stock > 0 ? (
              <>
                <CheckCircle size={14} className="text-emerald-500" />
                <span className="text-sm text-emerald-500 font-medium">In Stock</span>
                <span className="text-xs text-muted">({product.stock} available)</span>
              </>
            ) : (
              <span className="text-sm text-accent-red font-medium">Out of Stock</span>
            )}
          </div>

          <p className="text-muted text-sm leading-relaxed">{product.description}</p>

          {/* Qty + Add */}
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center border border-border-subtle rounded-xl overflow-hidden">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-4 py-3 hover:bg-charcoal-light transition text-lg"
              >
                −
              </button>
              <span className="px-5 font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="px-4 py-3 hover:bg-charcoal-light transition text-lg"
              >
                +
              </button>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-all duration-200 ${
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-accent-red hover:bg-accent-red-dark text-white"
              }`}
            >
              <ShoppingCart size={16} />
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </motion.button>

            <button
              onClick={() => toggle(product.id)}
              className={`h-12 w-12 rounded-xl border transition flex items-center justify-center ${
                wished
                  ? "bg-accent-red/10 border-accent-red text-accent-red"
                  : "border-border-subtle hover:border-accent-red text-muted hover:text-accent-red"
              }`}
            >
              <Heart size={18} className={wished ? "fill-accent-red" : ""} />
            </button>
          </div>

          {/* Buy Now */}
          <button
            onClick={handleBuyNow}
            className="w-full flex items-center justify-center gap-2 bg-foreground text-background font-bold py-3 rounded-xl hover:bg-white transition"
          >
            <Zap size={16} fill="currentColor" /> Buy Now
          </button>

          {/* Delivery */}
          <div className="bg-charcoal border border-border-subtle rounded-xl p-4 flex items-start gap-3">
            <Package size={18} className="text-accent-red mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold">Estimated Delivery</p>
              <p className="text-xs text-muted mt-0.5">3–5 business days · Free shipping on orders $99+</p>
            </div>
          </div>

          {/* Share */}
          <button className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition">
            <Share2 size={13} /> Share this product
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-14">
        <div className="flex gap-1 border-b border-border-subtle">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-3 text-sm font-semibold transition ${
                activeTab === tab ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-red"
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pt-8"
          >
            {activeTab === "Description" && (
              <p className="text-muted leading-relaxed max-w-2xl">{product.description}</p>
            )}
            {activeTab === "Specifications" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                {product.specs.map(({ label, value }) => (
                  <div key={label} className="flex justify-between bg-charcoal border border-border-subtle rounded-xl px-4 py-3">
                    <span className="text-sm text-muted">{label}</span>
                    <span className="text-sm font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === "Features" && (
              <ul className="space-y-2 max-w-xl">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            )}
            {activeTab === "Reviews" && (
              <div className="max-w-2xl space-y-4">
                <div className="flex items-center gap-4 bg-charcoal border border-border-subtle rounded-xl p-5">
                  <div className="text-center">
                    <p className="text-5xl font-black">{product.rating}</p>
                    <StarRating rating={product.rating} size={14} />
                    <p className="text-xs text-muted mt-1">{product.reviewCount} reviews</p>
                  </div>
                </div>
                <div className="bg-charcoal border border-border-subtle rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-full bg-accent-red/20 flex items-center justify-center text-xs font-bold text-accent-red">V</div>
                    <div>
                      <p className="text-sm font-semibold">Verified Buyer</p>
                      <div className="flex gap-0.5">
                        {Array.from({length: 5}).map((_, i) => <Star key={i} size={11} className="fill-yellow-400 text-yellow-400" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted">Excellent product — exactly as described. Fast shipping, great packaging.</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
