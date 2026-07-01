"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, ShoppingCart, Tag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const COUPONS: Record<string, number> = {
  AUTOHUB10: 10,
  SAVE20: 20,
  SPEED15: 15,
};

export default function CartPage() {
  const { items, removeItem, updateQty, totalPrice, totalItems } = useCartStore();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; pct: number } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [loading, setLoading] = useState(false);

  const subtotal = totalPrice();
  const discount = appliedCoupon ? Math.round(subtotal * (appliedCoupon.pct / 100)) : 0;
  const shipping = subtotal >= 9900 ? 0 : 999;
  const total = subtotal - discount + shipping;

  function applyCoupon() {
    const pct = COUPONS[coupon.toUpperCase()];
    if (pct) {
      setAppliedCoupon({ code: coupon.toUpperCase(), pct });
      setCouponError("");
    } else {
      setCouponError("Invalid coupon code");
    }
  }

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.url;
    } catch (e) {
      alert(e instanceof Error ? e.message : "Checkout error");
      setLoading(false);
    }
  }

  const recommended = products.filter((p) => !items.find((i) => i.product.id === p.id)).slice(0, 4);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <ShoppingCart size={60} className="mx-auto text-muted opacity-30 mb-4" />
        <h1 className="text-2xl font-black">Your cart is empty</h1>
        <p className="text-muted mt-2">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="mt-6 inline-flex items-center gap-2 bg-accent-red text-white font-bold px-6 py-3 rounded-xl hover:bg-accent-red-dark transition">
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-black mb-8">
        Shopping Cart <span className="text-muted font-normal text-xl">({totalItems()} items)</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map(({ product, quantity }) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40 }}
                className="flex gap-4 bg-charcoal border border-border-subtle rounded-2xl p-4"
              >
                <Link href={`/product/${product.slug}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="h-24 w-24 rounded-xl object-cover bg-charcoal-light" />
                </Link>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-accent-red font-semibold uppercase">{product.brand}</p>
                  <Link href={`/product/${product.slug}`} className="font-semibold leading-snug hover:text-accent-red transition text-sm line-clamp-2">
                    {product.name}
                  </Link>
                  {product.stock <= 5 && (
                    <p className="text-xs text-orange-400 mt-1">Only {product.stock} left!</p>
                  )}
                  <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                    <div className="flex items-center border border-border-subtle rounded-lg overflow-hidden">
                      <button onClick={() => updateQty(product.id, quantity - 1)} className="px-3 py-1.5 hover:bg-accent-red hover:text-white transition text-sm">−</button>
                      <span className="px-4 text-sm font-semibold">{quantity}</span>
                      <button onClick={() => updateQty(product.id, quantity + 1)} className="px-3 py-1.5 hover:bg-accent-red hover:text-white transition text-sm">+</button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-black">{formatPrice(product.price * quantity)}</span>
                      <button onClick={() => removeItem(product.id)} className="text-muted hover:text-accent-red transition">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="bg-charcoal border border-border-subtle rounded-2xl p-6 space-y-4">
            <h2 className="font-black text-lg">Order Summary</h2>

            {/* Coupon */}
            <div>
              <label className="text-xs text-muted font-medium mb-1.5 block">Coupon Code</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    value={coupon}
                    onChange={(e) => { setCoupon(e.target.value); setCouponError(""); }}
                    placeholder="AUTOHUB10"
                    className="w-full bg-background border border-border-subtle rounded-lg pl-8 pr-3 py-2.5 text-sm outline-none focus:border-accent-red transition"
                  />
                </div>
                <button onClick={applyCoupon} className="bg-accent-red text-white text-sm font-bold px-4 rounded-lg hover:bg-accent-red-dark transition">
                  Apply
                </button>
              </div>
              {couponError && <p className="text-xs text-accent-red mt-1">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-xs text-emerald-500 mt-1">✓ {appliedCoupon.pct}% off applied!</p>
              )}
            </div>

            <hr className="border-border-subtle" />

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-500">
                  <span>Discount ({appliedCoupon?.pct}%)</span><span>−{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-emerald-500">Free</span> : formatPrice(shipping)}</span>
              </div>
            </div>

            <hr className="border-border-subtle" />

            <div className="flex justify-between font-black text-lg">
              <span>Total</span>
              <span className="text-accent-red">{formatPrice(total)}</span>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-muted text-center">
                Add {formatPrice(9900 - subtotal)} more for free shipping
              </p>
            )}

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-accent-red hover:bg-accent-red-dark text-white font-black py-3.5 rounded-xl transition disabled:opacity-60 text-sm flex items-center justify-center gap-2"
            >
              {loading ? "Redirecting…" : <>Checkout with Stripe <ArrowRight size={16} /></>}
            </button>
          </div>
        </div>
      </div>

      {/* Recommended */}
      {recommended.length > 0 && (
        <section className="mt-16 border-t border-border-subtle pt-12">
          <h2 className="text-xl font-black mb-6">You Might Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {recommended.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
